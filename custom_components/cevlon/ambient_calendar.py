"""Locale-aware calendar insight formatter with exclusive all-day end_time fix."""

from __future__ import annotations

from datetime import date, datetime, timedelta
from typing import Any

from homeassistant.util import dt as dt_util


def parse_cal_date_or_dt(raw: str) -> tuple[Any | None, bool]:
    """Parse an ISO date or datetime string, returning (value, inferred_all_day)."""
    s = str(raw or "").strip()
    if not s:
        return None, False
    if len(s) == 10 and s[4] == "-" and s[7] == "-":
        try:
            return date.fromisoformat(s), True
        except ValueError:
            return None, False
    parsed = dt_util.parse_datetime(s)
    if parsed is None:
        return None, False
    local_dt = dt_util.as_local(parsed)
    return local_dt, (local_dt.hour == 0 and local_dt.minute == 0 and local_dt.second == 0)


def format_calendar_insight(
    attrs: dict[str, Any],
    now_local: Any,
    is_de: bool,
    lookahead_hours: int = 48,
    show_all_day: bool = True,
) -> tuple[str, str] | None:
    """Format a HA calendar entity into (category, subtitle) or None if stale/filtered."""
    msg = str(attrs.get("message") or "").strip()
    if not msg:
        return None
    raw_start = str(attrs.get("start_time") or "").strip()
    raw_end = str(attrs.get("end_time") or "").strip()
    start_val, inferred_all_day = parse_cal_date_or_dt(raw_start)
    all_day = bool(attrs.get("all_day")) or inferred_all_day
    if all_day and not show_all_day:
        return None
    today: date = now_local.date()
    tomorrow: date = today + timedelta(days=1)
    location = str(attrs.get("location") or "").strip()
    loc_suffix = f" · {location}" if location else ""

    if start_val is None:
        base = "Ganztägig" if (all_day and is_de) else ("All day" if all_day else "")
        return ("CALENDAR", f"{base}{loc_suffix}".strip(" ·"))

    end_val, _ = parse_cal_date_or_dt(raw_end) if raw_end else (None, False)
    if all_day:
        start_d: date = start_val.date() if isinstance(start_val, datetime) else start_val
        if end_val is not None:
            end_d_excl: date = end_val.date() if isinstance(end_val, datetime) else end_val
            # ICS/HA all-day end_time is exclusive (2026-12-26 -> 2026-12-27 is 1 day).
            end_d_incl = end_d_excl - timedelta(days=1) if end_d_excl > start_d else start_d
        else:
            end_d_incl = start_d
        if end_d_incl < today:
            return None
        days_until = (start_d - today).days
        if days_until > max(1, (lookahead_hours + 23) // 24):
            return None
        all_day_lbl = "Ganztägig" if is_de else "All day"
        if end_d_incl > start_d:
            s_lbl = ("Heute" if is_de else "Today") if start_d <= today else start_d.strftime("%d.%m." if is_de else "%b %d")
            e_lbl = end_d_incl.strftime("%d.%m." if is_de else "%b %d")
            return ("CALENDAR • ALL DAY", f"{s_lbl} – {e_lbl} · {all_day_lbl}{loc_suffix}")
        day_lbl = (
            ("Heute" if is_de else "Today")
            if start_d == today
            else (("Morgen" if is_de else "Tomorrow") if start_d == tomorrow else start_d.strftime("%a, %d.%m." if is_de else "%a, %b %d"))
        )
        return ("CALENDAR • ALL DAY", f"{day_lbl} · {all_day_lbl}{loc_suffix}")

    if isinstance(start_val, datetime):
        if isinstance(end_val, datetime) and end_val <= now_local:
            return None
        delta_h = (start_val - now_local).total_seconds() / 3600.0
        if delta_h > lookahead_hours:
            return None
        t_start = start_val.strftime("%H:%M")
        t_range = f"{t_start} – {end_val.strftime('%H:%M')}" if isinstance(end_val, datetime) else t_start
        start_d = start_val.date()
        if start_d == today:
            mins_to = int((start_val - now_local).total_seconds() // 60)
            if 0 < mins_to <= 90:
                prefix = f"In {mins_to} Min · {t_range}" if is_de else f"In {mins_to}m · {t_range}"
            elif mins_to <= 0:
                prefix = (
                    f"{'Läuft bis' if is_de else 'Until'} {end_val.strftime('%H:%M')}"
                    if isinstance(end_val, datetime)
                    else f"{'Jetzt' if is_de else 'Now'} · {t_start}"
                )
            else:
                prefix = f"{'Heute' if is_de else 'Today'} · {t_range}"
        elif start_d == tomorrow:
            prefix = f"{'Morgen' if is_de else 'Tomorrow'} · {t_range}"
        else:
            prefix = f"{start_d.strftime('%a, %d.%m.' if is_de else '%a, %b %d')} · {t_range}"
        return ("CALENDAR", f"{prefix}{loc_suffix}")
    return ("CALENDAR", f"{'Termin' if is_de else 'Event'}{loc_suffix}")
