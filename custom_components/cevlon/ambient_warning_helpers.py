"""Pure multi-warning DWD weather warning extractor for Ambient Snapshot API."""

from __future__ import annotations

import re
from datetime import datetime
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

_UNAVAILABLE = frozenset({"unknown", "unavailable", ""})
_IDLE_STATES = frozenset({"0", "none", "off", "level 0"})
_WEEKDAYS_DE = ("Mo", "Di", "Mi", "Do", "Fr", "Sa", "So")
_WEEKDAYS_EN = ("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")
_GUST_RANGE_RE = re.compile(r"(\d+)\s*-\s*(\d+)\s*\[?\s*(km/h|m/s|kn)\s*\]?", re.I)
_WS_RE = re.compile(r"\s+")


def _parse_local_dt(raw: Any, tz: Any) -> datetime | None:
    if raw is None:
        return None
    if isinstance(raw, datetime):
        return raw.astimezone(tz)
    text = str(raw).strip()
    if not text:
        return None
    parsed = dt_util.parse_datetime(text)
    if parsed is None:
        return None
    return parsed.astimezone(tz)


def _format_timeframe(
    start_raw: Any,
    end_raw: Any,
    now_local: datetime,
    is_de: bool,
) -> str:
    tz = now_local.tzinfo or dt_util.DEFAULT_TIME_ZONE
    start_dt = _parse_local_dt(start_raw, tz)
    end_dt = _parse_local_dt(end_raw, tz)
    if start_dt is None and end_dt is None:
        return ""
    days = _WEEKDAYS_DE if is_de else _WEEKDAYS_EN
    same_day_as_now = (
        start_dt is not None
        and start_dt.date() == now_local.date()
        and (end_dt is None or end_dt.date() == now_local.date())
    )
    if start_dt and end_dt:
        if same_day_as_now:
            return f"{start_dt:%H:%M}–{end_dt:%H:%M}"
        if start_dt.date() == end_dt.date():
            return f"{days[start_dt.weekday()]} {start_dt:%H:%M}–{end_dt:%H:%M}"
        return f"{days[start_dt.weekday()]} {start_dt:%H:%M}–{days[end_dt.weekday()]} {end_dt:%H:%M}"
    if start_dt:
        prefix = (
            ""
            if start_dt.date() == now_local.date()
            else f"{days[start_dt.weekday()]} "
        )
        label = "ab" if is_de else "from"
        return f"{label} {prefix}{start_dt:%H:%M}"
    assert end_dt is not None
    prefix = "" if end_dt.date() == now_local.date() else f"{days[end_dt.weekday()]} "
    label = "bis" if is_de else "until"
    return f"{label} {prefix}{end_dt:%H:%M}"


def _format_gusts(params: Any) -> str:
    if not isinstance(params, dict):
        return ""
    raw = str(params.get("gusts") or params.get("wind_gusts") or "").strip()
    if not raw:
        return ""
    match = _GUST_RANGE_RE.search(raw)
    if match:
        return f"{match.group(1)}–{match.group(2)} {match.group(3)}"
    return raw.replace("[", "").replace("]", "").strip()


def _concise_description(raw: Any, max_len: int = 148) -> str:
    text = _WS_RE.sub(" ", str(raw or "")).strip()
    if not text:
        return ""
    # Prefer the first meaningful sentence if concise enough, otherwise word-trim.
    dot_idx = text.find(". ")
    if 28 <= dot_idx <= max_len:
        return text[: dot_idx + 1]
    if len(text) <= max_len:
        return text
    cut = text[: max_len - 1].rsplit(" ", 1)[0].rstrip(" ,;:-")
    return f"{cut}…"


def _accent_for_level(level: int) -> str:
    if level >= 3:
        return "#F87171"
    if level == 2:
        return "#FB923C"
    return "#FBBF24"


def _parse_int(raw: Any) -> int:
    try:
        return max(0, int(float(str(raw).strip())))
    except (TypeError, ValueError):
        return 0


def _extract_warning_candidates(attrs: dict[str, Any]) -> list[dict[str, Any]]:
    raw_count = _parse_int(attrs.get("warning_count"))
    upper = max(raw_count, 5)
    candidates: list[dict[str, Any]] = []
    for idx in range(1, upper + 1):
        prefix = f"warning_{idx}_"
        nested = attrs.get(f"warning_{idx}")
        nested_dict = nested if isinstance(nested, dict) else {}
        name = str(attrs.get(f"{prefix}name") or nested_dict.get("event") or "").strip()
        headline = str(
            attrs.get(f"{prefix}headline") or nested_dict.get("headline") or ""
        ).strip()
        if not name and not headline:
            continue
        level = _parse_int(
            attrs.get(f"{prefix}level")
            if attrs.get(f"{prefix}level") is not None
            else nested_dict.get("level")
        )
        start = attrs.get(f"{prefix}start") or nested_dict.get("start_time")
        end = attrs.get(f"{prefix}end") or nested_dict.get("end_time")
        desc = attrs.get(f"{prefix}description") or nested_dict.get("description")
        color = str(attrs.get(f"{prefix}color") or "").strip()
        params = attrs.get(f"{prefix}parameters")
        candidates.append(
            {
                "name": name or headline,
                "headline": headline or name,
                "level": level,
                "start": start,
                "end": end,
                "description": desc,
                "color": color,
                "params": params,
            }
        )
    return candidates


def resolve_warning_details(
    hass: HomeAssistant,
    entity_id: str | None,
    *,
    now_local: datetime | None = None,
    is_de: bool = True,
) -> dict[str, Any] | None:
    """Resolve highest-severity active warning with real DWD details."""
    if not entity_id:
        return None
    st = hass.states.get(entity_id)
    if st is None or str(st.state) in _UNAVAILABLE:
        return None
    attrs = dict(st.attributes or {})
    now = now_local or dt_util.now()
    tz = now.tzinfo or dt_util.DEFAULT_TIME_ZONE
    candidates = _extract_warning_candidates(attrs)

    if candidates:
        candidates.sort(
            key=lambda item: (
                -item["level"],
                (
                    _parse_local_dt(item["start"], tz)
                    or datetime.max.replace(tzinfo=tz)
                ).timestamp(),
            )
        )
        top = candidates[0]
        total = max(len(candidates), _parse_int(attrs.get("warning_count")))
        timeframe = _format_timeframe(top["start"], top["end"], now, is_de)
        gusts = _format_gusts(top["params"])
        description = _concise_description(top["description"])
        level = top["level"]
        accent = _accent_for_level(level)
        summary_parts = [p for p in (gusts, timeframe, description) if p]
        return {
            "name": top["name"],
            "headline": top["headline"],
            "level": level,
            "timeframe": timeframe,
            "gusts": gusts,
            "description": description,
            "color": top["color"] or accent,
            "accent_hex": accent,
            "count": total,
            "extra_count": max(0, total - 1),
            "summary_line": " · ".join(summary_parts),
        }

    # Wrapper/generic warning sensor fallback (headline/description/level attrs)
    raw_state = str(st.state).strip()
    if raw_state.lower() in _IDLE_STATES:
        return None
    generic_headline = str(attrs.get("headline") or "").strip()
    generic_desc = _concise_description(attrs.get("description"))
    generic_level = _parse_int(attrs.get("level"))
    if raw_state.isdigit():
        level_num = int(raw_state)
        if level_num <= 0:
            return None
        generic_level = max(generic_level, level_num)
        name = generic_headline or (
            f"Wetterwarnung (Stufe {level_num})"
            if is_de
            else f"Weather warning (Level {level_num})"
        )
    else:
        name = raw_state
    total = max(1, _parse_int(attrs.get("warning_count")))
    accent = _accent_for_level(generic_level)
    return {
        "name": name,
        "headline": generic_headline or name,
        "level": generic_level,
        "timeframe": "",
        "gusts": "",
        "description": generic_desc,
        "color": accent,
        "accent_hex": accent,
        "count": total,
        "extra_count": max(0, total - 1),
        "summary_line": generic_desc,
    }
