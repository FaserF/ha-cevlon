"""Opt-in Google News / Custom RSS fetcher & Smart Home alert detector for HA Ambient."""

from __future__ import annotations

import asyncio
import html
import logging
import re
import time
from typing import Any
from urllib.parse import quote_plus
from xml.etree import ElementTree as ET

import aiohttp
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .ambient_privacy import is_sensitive_finance_text, is_window_contact_alert
from .ambient_problem_details import resolve_problem_alert

_LOGGER = logging.getLogger(__name__)
_CACHE_TTL_SEC = 900.0
_NEWS_CACHE: dict[str, tuple[float, list[dict[str, str]]]] = {}

_SECURITY_CLASSES = frozenset({"smoke", "gas", "moisture", "tamper", "carbon_monoxide"})
_HAZARD_LABELS_DE = {
    "smoke": "Rauchmelder ausgelöst",
    "gas": "Gasalarm aktiv",
    "moisture": "Wasserleck erkannt",
    "tamper": "Manipulation erkannt",
    "carbon_monoxide": "CO-Warnung aktiv",
}
_HAZARD_LABELS_EN = {
    "smoke": "Smoke alarm triggered",
    "gas": "Gas alert active",
    "moisture": "Water leak detected",
    "tamper": "Tamper detected",
    "carbon_monoxide": "CO warning active",
}
_ALLOWED_ALERT_DOMAINS = frozenset({"lock", "binary_sensor", "sensor"})
_IDLE_ALERT_STATES = frozenset(
    {
        "unavailable",
        "unknown",
        "off",
        "aus",
        "idle",
        "standby",
        "ready",
        "bereit",
        "inaktiv",
        "inactive",
        "none",
        "null",
        "",
    }
)
_NOISY_ALERT_HINTS = (
    "router",
    "wifi",
    "wi-fi",
    "2.4 ghz",
    "5 ghz",
    "rssi",
    "uptime",
    "update",
    "diagnostic",
    "status_led",
    "led indicator",
    "child lock",
    "programm",
    "program",
    "last_done",
    "letzter",
    "remind",
    "assistent",
    "mydealz",
    "_finished",
    "_alert",
    "_reminder",
    "auto_keep_warm",
    "_cancel",
)
_APPLIANCE_HINTS = (
    "washer",
    "washing",
    "dryer",
    "dishwasher",
    "waschmaschine",
    "trockner",
    "spülmaschine",
    "geschirrspüler",
)
_DONE_STATES = frozenset(
    {
        "done",
        "finished",
        "complete",
        "completed",
        "fertig",
        "fertig (ausleeren)",
        "beendet",
    }
)


def _format_active_since(last_changed: Any, german: bool) -> str:
    if not last_changed:
        return ""
    try:
        from homeassistant.util import dt as dt_util

        dt_obj = (
            dt_util.parse_datetime(str(last_changed))
            if isinstance(last_changed, str)
            else last_changed
        )
        if dt_obj is None:
            return ""
        mins = max(
            0, int((dt_util.utcnow() - dt_util.as_utc(dt_obj)).total_seconds() // 60)
        )
    except (TypeError, ValueError):
        return ""
    if mins < 1:
        return "gerade eben" if german else "just now"
    if mins < 60:
        return f"seit {mins} Min" if german else f"for {mins}m"
    hours, rem = divmod(mins, 60)
    if hours < 24:
        return (
            (f"seit {hours} Std {rem} Min" if rem else f"seit {hours} Std")
            if german
            else (f"for {hours}h {rem}m" if rem else f"for {hours}h")
        )
    days = hours // 24
    return (
        f"seit {days} Tag"
        if days == 1 and german
        else (f"seit {days} Tagen" if german else f"for {days}d")
    )


def _locale_params(hass: HomeAssistant) -> tuple[str, str, str]:
    lang = str(getattr(hass.config, "language", "en") or "en").split("-")[0].lower()
    country = str(getattr(hass.config, "country", "") or "").upper()
    if not country:
        country = "DE" if lang == "de" else "US"
    hl = "en-US" if lang == "en" and country == "US" else lang
    return hl, country, f"{country}:{lang}"


def parse_rss_xml(
    xml_text: str, category: str, fallback_source: str = "Google News", limit: int = 4
) -> list[dict[str, str]]:
    """Parse RSS 2.0 or Atom 1.0 XML into ambient news item dicts."""
    if not xml_text or not xml_text.strip():
        return []
    items: list[dict[str, str]] = []
    try:
        root = ET.fromstring(xml_text)
    except ET.ParseError:
        return []

    nodes = root.findall(".//item")
    is_atom = not nodes
    if is_atom:
        nodes = root.findall(".//{http://www.w3.org/2005/Atom}entry") or root.findall(
            ".//entry"
        )

    for node in nodes:
        if is_atom:
            title_el = node.find("{http://www.w3.org/2005/Atom}title")
            if title_el is None:
                title_el = node.find("title")
            link_el = node.find("{http://www.w3.org/2005/Atom}link")
            if link_el is None:
                link_el = node.find("link")
            title = (
                html.unescape((title_el.text or "").strip())
                if title_el is not None
                else ""
            )
            url = (
                (link_el.attrib.get("href") or (link_el.text or "")).strip()
                if link_el is not None
                else ""
            )
            source = fallback_source
        else:
            title_el = node.find("title")
            link_el = node.find("link")
            src_el = node.find("source")
            title = (
                html.unescape((title_el.text or "").strip())
                if title_el is not None
                else ""
            )
            url = (link_el.text or "").strip() if link_el is not None else ""
            source = (
                html.unescape((src_el.text or "").strip())
                if src_el is not None
                else fallback_source
            )
            if title and source and title.endswith(f" - {source}"):
                title = title[: -(len(source) + 3)].strip()
        if not title or not url.startswith(("http://", "https://")):
            continue
        title = re.sub(r"\s+", " ", title)[:110]
        items.append(
            {
                "category": category,
                "title": title,
                "source": source,
                "url": url,
                "qr_url": url,
                "accent": "#38BDF8",
            }
        )
        if len(items) >= limit:
            break
    return items


async def async_fetch_ambient_news(
    hass: HomeAssistant,
    enabled: bool = False,
    topics: list[str] | None = None,
    custom_query: str = "",
    custom_rss_urls: list[str] | None = None,
) -> list[dict[str, str]]:
    """Fetch cached Google News & Custom RSS items. Makes 0 requests when disabled."""
    if not enabled:
        return []
    hl, gl, ceid = _locale_params(hass)
    norm_topics = [
        t.strip().upper() for t in (topics or ["TOP", "TECHNOLOGY"]) if t.strip()
    ]
    norm_rss = [
        u.strip()
        for u in (custom_rss_urls or [])
        if u.strip().startswith(("http://", "https://"))
    ]
    cache_key = f"{hl}:{gl}:{','.join(norm_topics)}:{custom_query}:{','.join(norm_rss)}"
    now = time.monotonic()
    cached = _NEWS_CACHE.get(cache_key)
    if cached and now - cached[0] < _CACHE_TTL_SEC:
        return cached[1]

    urls: list[tuple[str, str, str]] = []
    for topic in norm_topics[:3]:
        if topic == "TOP":
            u = f"https://news.google.com/rss?hl={hl}&gl={gl}&ceid={ceid}"
        else:
            u = f"https://news.google.com/rss/headlines/section/topic/{quote_plus(topic)}?hl={hl}&gl={gl}&ceid={ceid}"
        urls.append((u, f"NEWS • {topic}", "Google News"))
    if custom_query.strip():
        q = quote_plus(custom_query.strip())
        urls.append(
            (
                f"https://news.google.com/rss/search?q={q}&hl={hl}&gl={gl}&ceid={ceid}",
                "NEWS • TOPIC",
                "Google News",
            )
        )
    for idx, rss_url in enumerate(norm_rss[:4]):
        urls.append((rss_url, f"RSS • {idx + 1}", "RSS"))

    session = async_get_clientsession(hass)

    async def _fetch_one(url: str, cat: str, fallback_src: str) -> list[dict[str, str]]:
        try:
            async with session.get(
                url, timeout=aiohttp.ClientTimeout(total=4.0)
            ) as resp:
                if resp.status != 200:
                    return []
                body = await resp.text()
                return parse_rss_xml(body, cat, fallback_src, limit=3)
        except (aiohttp.ClientError, TimeoutError) as err:
            _LOGGER.debug("Ambient news fetch skipped (%s): %s", cat, err)
            return []

    batches = await asyncio.gather(*(_fetch_one(u, c, s) for u, c, s in urls))
    seen: set[str] = set()
    merged: list[dict[str, str]] = []
    for batch in batches:
        for item in batch:
            key = item["title"].lower()
            if key not in seen:
                seen.add(key)
                merged.append(item)
    merged = merged[:6]
    if merged:
        _NEWS_CACHE[cache_key] = (now, merged)
    return merged


def collect_smarthome_alerts(
    hass: HomeAssistant,
    german: bool = False,
    excluded_entities: set[str] | frozenset[str] | None = None,
) -> list[dict[str, str]]:
    """Collect prioritized actionable alerts with specific hazard & duration context."""
    excluded = {e.strip().lower() for e in (excluded_entities or ()) if e and e.strip()}
    alerts: list[dict[str, str]] = []
    for st in hass.states.async_all():
        eid = st.entity_id
        domain = eid.split(".", 1)[0].lower()
        if domain not in _ALLOWED_ALERT_DOMAINS:
            continue
        if eid.lower() in excluded:
            continue
        state = str(st.state or "").strip().lower()
        if state in _IDLE_ALERT_STATES:
            continue
        attrs: dict[str, Any] = dict(st.attributes or {})
        name = str(attrs.get("friendly_name") or eid).strip()
        low_text = f"{eid} {name}".lower()
        if any(hint in low_text for hint in _NOISY_ALERT_HINTS):
            continue
        if is_sensitive_finance_text(name, entity_id=eid):
            continue
        dc = str(attrs.get("device_class") or "").lower()
        if is_window_contact_alert(name, entity_id=eid, device_class=dc):
            continue
        since = _format_active_since(getattr(st, "last_changed", None), german)
        room = str(attrs.get("area_name") or attrs.get("room") or "").strip()

        def _detail(
            base: str,
            _room: str = room,
            _name: str = name,
            _since: str = since,
        ) -> str:
            return " · ".join(
                p
                for p in (
                    base,
                    _room if _room and _room.lower() not in _name.lower() else "",
                    _since,
                )
                if p
            )

        if domain == "lock" and state == "unlocked":
            alerts.append(
                {
                    "severity": "critical",
                    "title": f"{'Entriegelt' if german else 'Unlocked'}: {name}",
                    "detail": _detail(
                        "Türschloss offen" if german else "Door lock unlocked"
                    ),
                }
            )
        elif domain == "binary_sensor" and state == "on":
            if dc in _SECURITY_CLASSES:
                hazard_map = _HAZARD_LABELS_DE if german else _HAZARD_LABELS_EN
                hazard_label = hazard_map.get(
                    dc, "Sensor ausgelöst" if german else "Sensor triggered"
                )
                alerts.append(
                    {
                        "severity": "critical",
                        "title": name,
                        "detail": _detail(hazard_label),
                    }
                )
            elif dc == "problem":
                resolved = resolve_problem_alert(
                    hass, st, german=german, since=since, room=room
                )
                if resolved is not None:
                    prob_title, prob_detail = resolved
                    alerts.append(
                        {
                            "severity": "warning",
                            "title": prob_title,
                            "detail": prob_detail,
                        }
                    )
            elif dc in {"door", "garage_door"}:
                base = (
                    "Garagentor offen"
                    if (dc == "garage_door" and german)
                    else (
                        "Garage door open"
                        if dc == "garage_door"
                        else ("Tür offen" if german else "Door open")
                    )
                )
                alerts.append(
                    {
                        "severity": "warning",
                        "title": f"{base}: {name}",
                        "detail": _detail(
                            "Kontakt offen" if german else "Contact open"
                        ),
                    }
                )
        elif (
            domain == "sensor"
            and (state in _DONE_STATES or state.startswith("fertig"))
            and any(k in low_text for k in _APPLIANCE_HINTS)
        ):
            kwh = attrs.get("energy_today_kwh")
            kwh_note = ""
            if isinstance(kwh, (int, float)) and not isinstance(kwh, bool) and kwh > 0:
                val = f"{kwh:.2f}".replace(".", ",") if german else f"{kwh:.2f}"
                kwh_note = f"{val} kWh heute" if german else f"{val} kWh today"
            alerts.append(
                {
                    "severity": "info",
                    "title": f"{'Fertig' if german else 'Finished'}: {name}",
                    "detail": _detail(
                        kwh_note
                        or ("Bereit zum Ausräumen" if german else "Ready to unload")
                    ),
                }
            )
    alerts = [
        a
        for a in alerts
        if not is_window_contact_alert(a.get("title", ""), a.get("detail", ""))
    ]
    prio = {"critical": 0, "warning": 1, "info": 2}
    alerts.sort(key=lambda a: prio.get(a["severity"], 3))
    return alerts[:5]
