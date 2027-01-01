"""Meaningful detail correlation for HA device_class=problem sensors (e.g. Oracle VM)."""

from __future__ import annotations

import re
from typing import Any

from homeassistant.core import HomeAssistant

_HEX_HASH_RE = re.compile(r"\b[0-9a-fA-F]{12,}\b")
_TRIVIAL_DETAILS = frozenset(
    {"on", "off", "problem", "unavailable", "unknown", "none", "null", ""}
)
_DETAIL_ATTR_KEYS = (
    "messages",
    "message",
    "warnings",
    "warning",
    "reason",
    "summary",
    "detail",
    "description",
    "last_error",
    "status_text",
)


def _sanitize(raw: Any) -> str:
    clean = str(raw or "").strip()
    if clean.lower() in _TRIVIAL_DETAILS or "{" in clean or "}" in clean:
        return ""
    scrubbed = re.sub(r"\s{2,}", " ", _HEX_HASH_RE.sub("", clean)).strip(" ,·:-")
    return scrubbed[:120]


def _extract_attr_detail(attrs: dict[str, Any]) -> str:
    for list_key, label in (("advisories", "kritisch"), ("findings", "Befunde")):
        items = attrs.get(list_key)
        if isinstance(items, list) and items:
            names: list[str] = []
            for obj in items:
                if not isinstance(obj, dict):
                    continue
                val = _sanitize(
                    obj.get("integration_name")
                    or obj.get("title")
                    or obj.get("summary")
                    or obj.get("domain")
                )
                if val and val not in names:
                    names.append(val)
            count = int(attrs.get("critical_or_high_count") or len(items))
            joined = ", ".join(names[:2])
            if list_key == "advisories":
                return f"{count} {label}: {joined}" if joined else f"{count} Hinweise"
            return (
                f"{len(items)} {label}: {joined}" if joined else f"{len(items)} {label}"
            )
    for key in _DETAIL_ATTR_KEYS:
        raw_val = attrs.get(key)
        if isinstance(raw_val, list):
            parts = [p for p in (_sanitize(x) for x in raw_val) if p][:2]
            if parts:
                return " · ".join(parts)
        elif isinstance(raw_val, str):
            txt = _sanitize(raw_val)
            if txt:
                return txt
    raw_count = attrs.get("count")
    if (
        isinstance(raw_count, (int, float))
        and not isinstance(raw_count, bool)
        and raw_count > 0
    ):
        age = attrs.get("age_minutes")
        if isinstance(age, (int, float)) and not isinstance(age, bool) and age > 0:
            return f"{int(raw_count)} offen ({int(age)}m)"
        return f"{int(raw_count)} offen"
    return ""


def _entity_prefix(entity_id: str) -> str:
    obj = entity_id.split(".", 1)[-1].lower()
    tokens = [t for t in obj.split("_") if t]
    return f"{tokens[0]}_{tokens[1]}" if len(tokens) >= 2 else obj


def _to_float(raw: Any) -> float | None:
    if isinstance(raw, bool) or raw is None:
        return None
    try:
        return float(str(raw).strip().replace(",", "."))
    except ValueError:
        return None


def _fmt_num(val: float, german: bool, decimals: int = 1) -> str:
    s = (
        f"{val:.{decimals}f}".rstrip("0").rstrip(".")
        if decimals > 0
        else str(round(val))
    )
    return s.replace(".", ",") if german else s


def resolve_problem_alert(
    hass: HomeAssistant,
    st: Any,
    *,
    german: bool,
    since: str,
    room: str,
) -> tuple[str, str] | None:
    """Return (title, detail) for a problem binary_sensor, or None if detail-less."""
    eid = st.entity_id
    attrs: dict[str, Any] = dict(st.attributes or {})
    name = str(attrs.get("friendly_name") or eid).strip()

    attr_detail = _extract_attr_detail(attrs)
    if attr_detail:
        extras = [
            p
            for p in (
                attr_detail,
                room if room and room.lower() not in name.lower() else "",
                since,
            )
            if p
        ]
        return name, " · ".join(extras)

    prefix = _entity_prefix(eid)
    siblings: list[Any] = []
    for other in hass.states.async_all():
        oid = other.entity_id
        if oid == eid or _entity_prefix(oid) != prefix:
            continue
        ost = str(other.state or "").strip().lower()
        if ost in _TRIVIAL_DETAILS and not (
            oid.startswith("binary_sensor.") and oid.endswith("_tos_healthy")
        ):
            continue
        siblings.append(other)

    if not siblings:
        return None

    has_sabnzbd = False
    has_status = False
    status_val = ""
    disk_free: float | None = None
    disk_unit = "GB"
    disk_total: float | None = None
    disk_used_pct: float | None = None
    ram_used_pct: float | None = None
    ram_free_gb: float | None = None
    cpu_load_pct: float | None = None
    queue_count = 0
    queue_size: float | None = None
    queue_unit = "MB"
    diag = ""
    backoff = ""
    server_status = ""
    tos_failed = False

    for sib in siblings:
        oid = sib.entity_id.lower()
        sval = str(sib.state or "").strip()
        slow = sval.lower()
        sattrs = dict(sib.attributes or {})
        unit = str(sattrs.get("unit_of_measurement") or "").strip()

        if "warteschlange" in oid or "queue" in oid:
            has_sabnzbd = True
            num = _to_float(sval)
            if num is not None and num > 0:
                if "anzahl" in oid or "count" in oid:
                    queue_count = int(num)
                else:
                    queue_size = num
                    queue_unit = unit or "MB"
        elif "freier_speicherplatz" in oid or "free_space" in oid or "disk_free" in oid:
            has_sabnzbd = True
            num = _to_float(sval)
            if num is not None:
                disk_free = num
                disk_unit = unit or "GB"
        elif "speicherplatz_frei" in oid and disk_free is None:
            num = _to_float(sval)
            if num is not None:
                disk_free = num
                disk_unit = unit or "GB"
        elif "festplattenplatz_insgesamt" in oid or "speicherplatz_gesamt" in oid:
            num = _to_float(sval)
            if num is not None:
                disk_total = num
        elif "speicherplatz_auslastung" in oid:
            disk_used_pct = _to_float(sval)
        elif "arbeitsspeicher_auslastung" in oid:
            ram_used_pct = _to_float(sval)
        elif "arbeitsspeicher_frei" in oid:
            ram_free_gb = _to_float(sval)
        elif "server_status" in oid and slow not in {"ok", "unknown", "unavailable"}:
            server_status = sval
        elif oid.endswith("_status") and "server_status" not in oid:
            has_status = True
            status_val = _sanitize(sval)
        elif "last_failure_diagnosis" in oid and slow not in _TRIVIAL_DETAILS:
            diag = _sanitize(sval)
        elif "backoff_state" in oid and slow not in {
            "active",
            "ok",
            "none",
            "idle",
            "unknown",
            "unavailable",
        }:
            backoff = _sanitize(sval)
        elif oid.endswith("_tos_healthy") and slow == "off":
            tos_failed = True
        elif "active_agents" in oid:
            cpu_load_pct = _to_float(sattrs.get("cpu_load_pct"))
            if ram_used_pct is None:
                ram_used_pct = _to_float(sattrs.get("ram_used_pct"))
            if disk_free is None:
                disk_free = _to_float(sattrs.get("disk_free_gb"))

    parts: list[str] = []
    if diag:
        parts.append(diag)
    if tos_failed:
        parts.append("ToS-Check fehlgeschlagen" if german else "ToS check failed")
    if backoff:
        parts.append(f"Backoff: {backoff}")
    if server_status:
        parts.append(f"Server: {server_status}")
    if queue_count > 0 or (queue_size is not None and queue_size > 0):
        q_txt = (
            f"{queue_count} Jobs"
            if queue_count > 0
            else f"{_fmt_num(queue_size or 0, german)} {queue_unit}"
        )
        parts.append(f"{'Warteschlange' if german else 'Queue'}: {q_txt}")
    if disk_free is not None:
        if disk_total is not None and disk_total > 0:
            pct = (
                round(disk_used_pct)
                if disk_used_pct is not None
                else round((1 - disk_free / disk_total) * 100)
            )
            parts.append(
                f"{'Speicher' if german else 'Disk'} {_fmt_num(disk_free, german)}/{_fmt_num(disk_total, german, 0)} {disk_unit} {'frei' if german else 'free'} ({pct}%)"
            )
        else:
            parts.append(
                f"{'Freier Speicher' if german else 'Free disk'}: {_fmt_num(disk_free, german)} {disk_unit}"
            )
    if ram_used_pct is not None and ram_used_pct >= 60:
        if ram_free_gb is not None:
            parts.append(
                f"RAM {round(ram_used_pct)}% ({_fmt_num(ram_free_gb, german)} GB {'frei' if german else 'free'})"
            )
        else:
            parts.append(f"RAM {round(ram_used_pct)}%")
    if cpu_load_pct is not None and cpu_load_pct >= 80:
        parts.append(f"CPU {round(cpu_load_pct)}%")
    if status_val:
        parts.append(f"Status: {status_val}")

    if not parts:
        return None
    if since:
        parts.append(since)
    title = (
        f"{name} (SABnzbd)"
        if (has_sabnzbd and has_status and "sabnzbd" not in name.lower())
        else name
    )
    return title, " · ".join(parts[:5])
