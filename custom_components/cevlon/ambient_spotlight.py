"""Live appliance collector and adaptive 1-to-2 spotlight projection for HA ambient card."""

from __future__ import annotations

import re
import time
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from .ambient_privacy import is_blocked_on_tv, is_sensitive_finance_text

MAX_STATUS_PILLS = 4
COMMUTE_HOURS = frozenset({6, 7, 8, 9, 16, 17, 18, 19})
_URGENT_TIERS = frozenset({"urgent", "critical"})
_PINNABLE_KINDS = frozenset(
    {"camera_alert", "live_appliance", "weather_warning", "fleet_critical"}
)
_ISO_TS_RE = re.compile(r"^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}")
_ALLOWED_APPLIANCE_DOMAINS = frozenset({"sensor", "binary_sensor", "timer"})
_IDLE_APPLIANCE_STATES = frozenset(
    "unknown unavailable off aus idle stop stopped gestoppt 0 0.0 none null ready bereit inaktiv inactive standby".split()
) | {""}
_DONE_APPLIANCE_STATES = frozenset(
    "done finished fertig complete completed beendet".split()
) | {"fertig (ausleeren)"}
_NOISY_APPLIANCE_SUFFIXES = tuple(
    (
        "finish_time end_time start_time remaining_time program programm last_done "
        "letzter power energy voltage current kwh door tuer child_lock remote_control "
        "remote_start beep sound brightness water_hardness salt rinse_aid temperature "
        "spin_speed _finished _alert _reminder remind assistent _cancel auto_keep_warm"
    ).split()
)


def _format_power_energy(attrs: dict[str, Any], german: bool) -> list[str]:
    parts: list[str] = []
    pwr = attrs.get("power_w")
    if pwr is None:
        pwr = attrs.get("power")
    if isinstance(pwr, (int, float)) and not isinstance(pwr, bool) and pwr > 0:
        parts.append(
            f"{round(pwr)} W"
            if abs(pwr - round(pwr)) < 0.05
            else (f"{pwr:.1f}".replace(".", ",") + " W" if german else f"{pwr:.1f} W")
        )
    kwh = attrs.get("energy_today_kwh")
    if isinstance(kwh, (int, float)) and not isinstance(kwh, bool) and kwh > 0:
        val = f"{kwh:.2f}".replace(".", ",") if german else f"{kwh:.2f}"
        parts.append(f"{val} kWh heute" if german else f"{val} kWh today")
    return parts


def _format_elapsed(last_changed: Any, german: bool) -> str:
    if not last_changed:
        return ""
    try:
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
        return f"seit {mins} Min" if german else f"{mins}m ago"
    hrs, rmin = divmod(mins, 60)
    if hrs < 24:
        return (
            (f"seit {hrs} Std {rmin} Min" if rmin else f"seit {hrs} Std")
            if german
            else (f"{hrs}h {rmin}m ago" if rmin else f"{hrs}h ago")
        )
    return ""


def _format_countdown(rem_sec: int, end_local: Any | None, german: bool) -> str:
    if rem_sec <= 0:
        return "Fertig" if german else "Done"
    mins = rem_sec // 60
    if mins < 1:
        base = f"Noch {rem_sec} Sek" if german else f"{rem_sec}s left"
    elif mins < 60:
        base = f"Noch {mins} Min" if german else f"{mins} min left"
    else:
        hrs, rmin = divmod(mins, 60)
        base = (
            (f"Noch {hrs} Std {rmin} Min" if rmin else f"Noch {hrs} Std")
            if german
            else (f"{hrs}h {rmin}m left" if rmin else f"{hrs}h left")
        )
    if end_local is not None:
        hhmm = end_local.strftime("%H:%M")
        done_word = "Fertig" if german else "Done"
        return f"{base} · {done_word} {hhmm}"
    return base


def _clean_appliance_key(eid: str) -> str:
    slug = eid.split(".", 1)[-1].lower()
    for token in ("_operation_state", "_state", "_status", "_progress", "_timer"):
        if slug.endswith(token):
            slug = slug[: -len(token)]
    return slug


def collect_running_appliances(
    hass: HomeAssistant, german: bool = False
) -> list[dict[str, Any]]:
    """Collect active HA timer.* and real running appliance states (zero raw timestamps)."""
    now = dt_util.utcnow()
    cards: list[dict[str, Any]] = []
    seen_keys: set[str] = set()
    for st in hass.states.async_all():
        eid = st.entity_id
        domain = eid.split(".", 1)[0].lower()
        if domain not in _ALLOWED_APPLIANCE_DOMAINS:
            continue
        low_eid = eid.lower()
        state = str(st.state or "").strip()
        state_low = state.lower()
        if state_low in _IDLE_APPLIANCE_STATES:
            continue
        attrs: dict[str, Any] = dict(st.attributes or {})
        dc = str(attrs.get("device_class") or "").lower()
        if domain == "timer" and state_low == "active":
            name = str(
                attrs.get("friendly_name")
                or eid.replace("timer.", "").replace("_", " ").title()
            ).strip()
            finishes_raw = attrs.get("finishes_at")
            rem_min: int | None = None
            rem_s = 0
            eta_label = "Läuft" if german else "Active"
            if isinstance(finishes_raw, str) and finishes_raw:
                dt_end = dt_util.parse_datetime(finishes_raw)
                if dt_end is not None:
                    dt_end_utc = dt_util.as_utc(dt_end)
                    rem_s = max(0, int((dt_end_utc - now).total_seconds()))
                    rem_min = max(0, rem_s // 60)
                    eta_label = _format_countdown(
                        rem_s, dt_util.as_local(dt_end_utc), german
                    )
            cards.append(
                {
                    "id": eid,
                    "name": name,
                    "state_label": "Timer",
                    "eta_minutes": rem_min,
                    "eta_label": eta_label,
                    "icon": "⏱️",
                    "accent_hex": "#A8C7FA",
                    "urgent": rem_min is not None and rem_min <= 1,
                }
            )
        elif any(
            k in low_eid
            for k in (
                "washing_machine",
                "dishwasher",
                "dryer",
                "airfryer",
                "rice_cooker",
                "waschmaschine",
                "spuelmaschine",
                "geschirrspueler",
                "trockner",
                "careli_maf05a",
                "chunmi_eh1",
                "fritteuse",
                "reiskocher",
            )
        ):
            if dc in (
                "timestamp",
                "date",
                "power",
                "energy",
                "voltage",
                "current",
                "temperature",
                "duration",
            ):
                continue
            if _ISO_TS_RE.match(state):
                continue
            if any(sfx in low_eid for sfx in _NOISY_APPLIANCE_SUFFIXES):
                continue
            if state_low in _IDLE_APPLIANCE_STATES:
                continue
            if domain == "binary_sensor" and state_low != "on":
                continue
            dedupe_key = _clean_appliance_key(low_eid)
            if dedupe_key in seen_keys:
                continue
            seen_keys.add(dedupe_key)
            name = str(
                attrs.get("friendly_name")
                or eid.split(".", 1)[-1].replace("_", " ").title()
            ).strip()
            pct_raw = (
                attrs.get("progress")
                if attrs.get("progress") is not None
                else attrs.get("progress_percent")
            )
            pct = (
                int(float(pct_raw))
                if isinstance(pct_raw, (int, float)) and not isinstance(pct_raw, bool)
                else None
            )
            raw_eta = str(attrs.get("eta") or attrs.get("finish_time") or "").strip()
            eta_parts: list[str] = []
            if raw_eta:
                dt_end = dt_util.parse_datetime(raw_eta)
                if dt_end is not None:
                    dt_end_utc = dt_util.as_utc(dt_end)
                    rem_s = max(0, int((dt_end_utc - now).total_seconds()))
                    eta_parts.append(
                        _format_countdown(rem_s, dt_util.as_local(dt_end_utc), german)
                    )
                elif not _ISO_TS_RE.match(raw_eta):
                    eta_parts.append(raw_eta)
            is_done = state_low in _DONE_APPLIANCE_STATES or state_low.startswith(
                "fertig"
            )
            urgent = is_done or state_low in ("error", "alert", "fehler")
            if is_done:
                elapsed = _format_elapsed(getattr(st, "last_changed", None), german)
                if elapsed:
                    eta_parts.append(elapsed)
            eta_parts.extend(_format_power_energy(attrs, german))
            eta_label = " · ".join(p for p in eta_parts if p)
            clean_state = (
                (state if "(" in state else ("Fertig" if german else "Finished"))
                if is_done
                else ("Läuft" if german else "Running")
                if state_low in ("run", "running", "active", "on", "läuft", "aktiv")
                else state.replace("_", " ").title()
            )
            cards.append(
                {
                    "id": eid,
                    "name": name,
                    "state_label": clean_state,
                    "progress_percent": max(0, min(100, pct))
                    if pct is not None
                    else None,
                    "eta_label": eta_label,
                    "icon": "🧺"
                    if ("wash" in low_eid or "dry" in low_eid or "trock" in low_eid)
                    else "🍳",
                    "accent_hex": "#F2B8B5" if urgent else "#F3C38B",
                    "urgent": urgent,
                }
            )
    return cards[:6]


def build_spotlight_stage(
    *,
    notices: list[dict[str, Any]],
    appliances: list[dict[str, Any]],
    insights: list[dict[str, Any]],
    kpis: list[str],
    settings: dict[str, Any],
    local_hour: int,
    fleet_pill: str | None = None,
) -> dict[str, Any]:
    """Project HA snapshot data into an adaptive 1-to-2 spotlight card stage + max 3 pills."""
    now_ms = int(time.time() * 1000)
    items: list[dict[str, Any]] = []
    agy_digest_count = 0
    if settings.get("show_notifications", True):
        for n in notices:
            nid = str(n.get("id") or "notice")
            if nid == "agy_digest:done" or n.get("replace_tag") == "agy_digest:done":
                agy_digest_count += max(1, int(n.get("occurrence_count") or 1))
                continue
            tier = str(n.get("triage_tier") or "normal").lower()
            kind = (
                "camera_alert"
                if (n.get("camera_entity_id") or n.get("snapshot_url"))
                else "notification"
            )
            items.append(
                {
                    "id": str(n.get("id") or "notice"),
                    "kind": kind,
                    "triage_tier": tier,
                    "badge": str(n.get("badge") or "NOTICE"),
                    "category": str(n.get("badge") or "NOTICE"),
                    "icon": (
                        "camera"
                        if kind == "camera_alert"
                        else ("warning" if tier in _URGENT_TIERS else "bell")
                    ),
                    "title": str(n.get("title") or n.get("message") or ""),
                    "subtitle": str(n.get("message") or "") if n.get("title") else "",
                    "accent_hex": str(n.get("accent_hex") or "#38BDF8"),
                    "image_url": str(n.get("snapshot_url") or n.get("media_url") or ""),
                    "camera_entity_id": str(n.get("camera_entity_id") or ""),
                    "live_card": n.get("live_card"),
                    "qr_url": str(n.get("url") or ""),
                    "created_at_ms": int(n.get("timestamp_ms") or now_ms),
                    "dwell_multiplier": (
                        2.0
                        if (tier in _URGENT_TIERS or kind in _PINNABLE_KINDS)
                        else 1.0
                    ),
                }
            )
    if settings.get("show_appliances", True):
        for a in appliances:
            state_lbl = str(a.get("state_label") or "").strip()
            if state_lbl.lower() in _IDLE_APPLIANCE_STATES:
                continue
            urgent = bool(a.get("urgent", False))
            pct = a.get("progress_percent")
            eta = str(a.get("eta_label") or "").strip()
            sub = " · ".join(
                p
                for p in (
                    state_lbl,
                    f"{pct}%" if pct is not None else "",
                    eta,
                )
                if p
            )
            title = str(a.get("name") or "").strip()
            if not title or not sub:
                continue
            items.append(
                {
                    "id": f"app_{a['id']}",
                    "kind": "live_appliance",
                    "triage_tier": "urgent" if urgent else "normal",
                    "badge": "TIMER DONE" if urgent else "LIVE TIMER",
                    "category": "TIMER DONE" if urgent else "LIVE TIMER",
                    "icon": str(a.get("icon") or "timer"),
                    "title": title,
                    "subtitle": sub,
                    "accent_hex": str(a.get("accent_hex") or "#F59E0B"),
                    "live_card": {
                        "progress": pct,
                        "eta_text": eta,
                        "status_text": state_lbl,
                    },
                    "created_at_ms": now_ms,
                    "dwell_multiplier": 2.0,
                }
            )
    for idx, ins in enumerate(insights):
        cat = str(ins.get("category") or "INSIGHT").upper()
        kind = (
            "weather_warning"
            if ("WARN" in cat or "WETTER" in cat)
            else (
                "smarthome_alert"
                if "ALERT" in cat
                else (
                    "commute"
                    if ("COMMUTE" in cat or "TRANSIT" in cat)
                    else (
                        "calendar"
                        if "CALENDAR" in cat
                        else ("news" if "NEWS" in cat else "ai_briefing")
                    )
                )
            )
        )
        if kind == "smarthome_alert" and not settings.get("show_alerts", True):
            continue
        if kind == "commute" and not settings.get("show_transit", True):
            continue
        if kind == "calendar" and not settings.get("show_calendar", True):
            continue
        if kind == "news" and not settings.get("show_news", False):
            continue
        if kind == "weather_warning" and not settings.get(
            "show_weather_warnings", True
        ):
            continue
        if kind == "ai_briefing" and not settings.get("show_ai_briefing", False):
            continue
        tier = "urgent" if kind == "weather_warning" or "ALERT" in cat else "ambient"
        items.append(
            {
                "id": f"ins_{idx}_{kind}",
                "kind": kind,
                "triage_tier": tier,
                "badge": cat,
                "category": cat,
                "icon": str(ins.get("icon") or "sparkles"),
                "title": str(ins.get("title") or ""),
                "subtitle": str(ins.get("subtitle") or ""),
                "accent_hex": str(ins.get("accent_hex") or "#38BDF8"),
                "warning_level": int(ins.get("warning_level") or 0),
                "extra_count": int(ins.get("extra_count") or 0),
                "qr_url": str(ins.get("qr_url") or ""),
                "qr_caption": str(ins.get("qr_caption") or ""),
                "created_at_ms": now_ms,
                "dwell_multiplier": (
                    2.0 if (tier in _URGENT_TIERS or kind in _PINNABLE_KINDS) else 1.0
                ),
            }
        )

    def _score(it: dict[str, Any]) -> float:
        t = it["triage_tier"]
        k = it["kind"]
        s = (
            100.0
            if t == "critical"
            else (85.0 if t == "urgent" else (55.0 if t == "normal" else 35.0))
        )
        if k == "camera_alert":
            s += 40.0
        elif k == "weather_warning":
            s += 30.0
        elif k == "live_appliance":
            s += 28.0
        elif k == "commute" and local_hour in COMMUTE_HOURS:
            s += 25.0
        elif k == "calendar":
            s += 14.0
        return s

    items = [
        it
        for it in items
        if str(it.get("title") or "").strip() and not is_blocked_on_tv(it)
    ]
    seen_titles: set[str] = set()
    deduped_items: list[dict[str, Any]] = []
    for it in sorted(items, key=_score, reverse=True):
        key = f"{it['kind']}:{str(it['title']).strip().lower()}"
        if key in seen_titles:
            continue
        seen_titles.add(key)
        deduped_items.append(it)
    items = deduped_items
    pinned = next(
        (
            it
            for it in items
            if it["triage_tier"] in _URGENT_TIERS or it["kind"] in _PINNABLE_KINDS
        ),
        None,
    )
    rotating = [it for it in items if pinned is None or it["id"] != pinned["id"]]
    pills = [p for p in kpis if p.strip() and not is_sensitive_finance_text(p)]
    if (
        settings.get("show_fleet_pill", True)
        and fleet_pill
        and fleet_pill.strip() not in pills
    ):
        pills.append(fleet_pill.strip())
    if agy_digest_count > 0:
        pills.append(f"✅ AGY {agy_digest_count}")
    return {
        "primary_card": pinned or (rotating[0] if rotating else None),
        "secondary_card": rotating[0] if (pinned and rotating) else None,
        "items": items,
        "status_pills": pills[:MAX_STATUS_PILLS],
        "has_pinned_alert": pinned is not None,
        "agy_digest_count": agy_digest_count,
    }
