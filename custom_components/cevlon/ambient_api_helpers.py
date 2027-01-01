"""Pure and config-loading helpers extracted from ambient_api.py."""

from __future__ import annotations

import logging
import re
from datetime import datetime
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.storage import Store

from .ambient_calendar import format_calendar_insight as _format_calendar_insight
from .ambient_privacy import is_sensitive_finance_text
from .const import CONF_DEVICE_ID, DATA_COORDINATOR_MAP

_LOGGER = logging.getLogger(__name__)

LOVELACE_SCREENSAVER_KEY = "lovelace.dashboard_tv_screensaver"
_AMBIENT_CARD_TYPES = frozenset(
    {"custom:cevlon-ambient-card", "custom:hermes-tv-ambient-card"}
)


def resolve_coordinator(
    hass: HomeAssistant,
    device_id: str | None = None,
    entry_id: str | None = None,
) -> Any | None:
    coords = hass.data.get(DATA_COORDINATOR_MAP, {})
    if entry_id and entry_id in coords:
        return coords[entry_id]
    if device_id:
        for coord in coords.values():
            if (
                coord.config_entry.data.get(CONF_DEVICE_ID) == device_id
                or coord.data.device_id == device_id
            ):
                return coord
    return next(iter(coords.values()), None)


async def async_load_dashboard_card_config(hass: HomeAssistant) -> dict[str, Any]:
    """Load card config from lovelace.dashboard_tv_screensaver if present."""
    try:
        store: Store[dict[str, Any]] = Store(hass, 1, LOVELACE_SCREENSAVER_KEY)
        raw = await store.async_load()
    except Exception as err:  # noqa: BLE001
        _LOGGER.debug("Could not read %s: %s", LOVELACE_SCREENSAVER_KEY, err)
        return {}
    if not isinstance(raw, dict):
        return {}
    raw_cfg = raw.get("config")
    cfg: dict[str, Any] = raw_cfg if isinstance(raw_cfg, dict) else raw
    raw_views = cfg.get("views")
    views: list[Any] = raw_views if isinstance(raw_views, list) else []
    ordered_views = sorted(
        (v for v in views if isinstance(v, dict)),
        key=lambda v: 0 if v.get("path") == "ambient" else 1,
    )
    for view in ordered_views:
        raw_cards = view.get("cards")
        cards: list[Any] = raw_cards if isinstance(raw_cards, list) else []
        for card in cards:
            if isinstance(card, dict) and card.get("type") in _AMBIENT_CARD_TYPES:
                return dict(card)
        for card in cards:
            if isinstance(card, dict):
                return dict(card)
    return {}


def device_media_player_entity(hass: HomeAssistant, coord: Any | None) -> str | None:
    if coord is None:
        return None
    try:
        registry = er.async_get(hass)
        for ent in er.async_entries_for_config_entry(
            registry, coord.config_entry.entry_id
        ):
            if ent.domain == "media_player" and not ent.disabled:
                return ent.entity_id
    except Exception as err:  # noqa: BLE001
        _LOGGER.debug("Entity registry lookup skipped: %s", err)
    return None


def parse_csv_set(raw: Any) -> set[str]:
    """Parse a comma-separated string or iterable into a stripped set."""
    if not raw:
        return set()
    if isinstance(raw, str):
        return {x.strip() for x in raw.split(",") if x.strip()}
    return {str(x).strip() for x in raw if str(x).strip()}


_RAW_SLUG_RE = re.compile(
    r"\b(?:sensor|binary_sensor|automation|script|input_\w+|switch|light)\.[a-z0-9_]+\b"
)
_ISO_TS_INLINE_RE = re.compile(
    r"\b\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2})?(?:[+-]\d{2}:?\d{2}|Z)?\b"
)


def _clean_insight_text(raw: str) -> str:
    cleaned = _RAW_SLUG_RE.sub("", raw or "")
    cleaned = _ISO_TS_INLINE_RE.sub("", cleaned)
    return re.sub(r"\s{2,}", " ", cleaned).strip(" ·-:")


def collect_insights(
    hass: HomeAssistant,
    warning: str | None,
    location: str,
    commute: dict[str, Any] | None,
    calendars: list[str],
    *,
    now_local: datetime,
    is_de: bool = False,
    lookahead_hours: int = 48,
    show_all_day: bool = True,
    excluded_calendars: set[str] | None = None,
    warning_detail: dict[str, Any] | None = None,
) -> list[dict[str, Any]]:
    del commute  # preserved signature for callers
    insights: list[dict[str, Any]] = []
    if warning or warning_detail:
        detail = warning_detail or {}
        clean_warn = _clean_insight_text(str(detail.get("name") or warning or ""))
        if clean_warn:
            real_sub = str(detail.get("summary_line") or "").strip()
            if not real_sub:
                loc_part = (
                    location.strip()
                    if location and location.strip().lower() not in clean_warn.lower()
                    else ""
                )
                real_sub = " · ".join(
                    p
                    for p in (
                        "Wetterwarnung aktiv" if is_de else "Active weather advisory",
                        loc_part,
                    )
                    if p
                )
            insights.append(
                {
                    "category": "WETTERWARNUNG" if is_de else "WEATHER WARNING",
                    "icon": "warning",
                    "title": clean_warn,
                    "subtitle": real_sub,
                    "accent_hex": str(detail.get("accent_hex") or "#F87171"),
                    "warning_level": int(detail.get("level") or 0),
                    "extra_count": int(detail.get("extra_count") or 0),
                    "qr_url": "https://www.wettergefahren.de/",
                }
            )
    skip_cals = {
        c.strip().lower() for c in (excluded_calendars or set()) if c and c.strip()
    }
    for cal_eid in calendars[:6]:
        if cal_eid.lower() in skip_cals:
            continue
        cal_st = hass.states.get(cal_eid)
        if not cal_st or cal_st.state in {"unavailable", "unknown"}:
            continue
        formatted = _format_calendar_insight(
            dict(cal_st.attributes or {}),
            now_local,
            is_de,
            lookahead_hours=lookahead_hours,
            show_all_day=show_all_day,
        )
        if not formatted:
            continue
        cat, subtitle = formatted
        title = _clean_insight_text(str(cal_st.attributes.get("message") or ""))
        if not title:
            continue
        loc = str(cal_st.attributes.get("location") or "").strip()
        sub_clean = _clean_insight_text(subtitle)
        if is_sensitive_finance_text(f"{title} {sub_clean} {loc}", entity_id=cal_eid):
            continue
        if loc and loc.lower() not in sub_clean.lower():
            sub_clean = f"{sub_clean} · {loc}" if sub_clean else loc
        insights.append(
            {
                "category": cat,
                "icon": "📅",
                "title": title,
                "subtitle": sub_clean,
                "accent_hex": "#C5B3F2",
            }
        )
    return insights


def normalize_wallpapers(
    raw_walls: list[Any], custom_url: str | None
) -> list[dict[str, str]]:
    wallpapers: list[dict[str, str]] = []
    for wp in raw_walls:
        if isinstance(wp, str) and wp.strip():
            wallpapers.append({"url": wp.strip(), "title": "", "source": ""})
        elif isinstance(wp, dict) and wp.get("url"):
            wallpapers.append(
                {
                    "url": str(wp["url"]),
                    "title": str(wp.get("title") or ""),
                    "source": str(wp.get("source") or ""),
                }
            )
    if not wallpapers and custom_url:
        wallpapers.append({"url": str(custom_url), "title": "", "source": "Custom"})
    return wallpapers
