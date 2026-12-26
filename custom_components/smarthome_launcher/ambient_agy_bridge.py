"""Bridge Antigravity AGY headless events to HA ambient inbox."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.core import Event, HomeAssistant

from .ambient_inbox import dismiss_ambient_notice, record_ambient_notice
from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

DATA_AGY_BRIDGE_REGISTERED = f"{DOMAIN}_agy_bridge_registered"

_QUESTION_EVENTS = frozenset(
    {
        "agy_headless_session_needs_input",
        "agy_headless_approval_required",
        "agy_headless_unfinished_task",
    }
)
_ERROR_EVENTS = frozenset(
    {
        "agy_headless_session_error",
        "agy_headless_failure_diagnosed",
        "agy_headless_tos_alert",
        "agy_headless_reauth_required",
        "agy_headless_recovery_escalation",
    }
)
_COMPLETED_EVENTS = frozenset(
    {
        "agy_headless_session_completed",
        "agy_headless_task_summary",
    }
)
_DISMISS_EVENTS = frozenset(
    {
        "agy_headless_session_resolved",
        "agy_headless_task_resumed",
    }
)


def _notice_id_for_event(event_data: dict[str, Any], prefix: str = "agy") -> str:
    key = (
        event_data.get("session_id")
        or event_data.get("incident_id")
        or event_data.get("diag_id")
        or event_data.get("event_id")
        or event_data.get("entry_id")
        or event_data.get("node_name")
        or "fleet"
    )
    return f"{prefix}:{key}"


def _build_agy_action_choices(options: Any | None) -> list[dict[str, Any]]:
    """Build up to 4 agy_answer choice chips from pending_question.options."""
    if not options:
        return []
    choices: list[dict[str, Any]] = []
    for opt in list(options)[:4]:
        label = str(opt) if not isinstance(opt, dict) else str(opt.get("label", opt))
        choices.append({"type": "agy_answer", "label": label})
    return choices


def _build_agy_error_actions(pending_question: Any | None) -> list[dict[str, Any]]:
    """Build error/action choices for error-tier notices."""
    opts = (
        pending_question.get("options", [])
        if isinstance(pending_question, dict)
        else []
    )
    choices = _build_agy_action_choices(opts)
    if not choices:
        choices.append({"type": "agy_snooze", "label": "Snooze 15m"})
    return choices


def _extract_title_and_message(
    event_type: str, event_data: dict[str, Any], kind: str
) -> tuple[str, str, str]:
    node = str(
        event_data.get("node_name")
        or event_data.get("node")
        or event_data.get("runtime")
        or "AGY"
    ).strip()
    summary = str(
        event_data.get("summary_1l")
        or event_data.get("question")
        or event_data.get("summary")
        or event_data.get("diagnosis")
        or event_data.get("reason")
        or ""
    ).strip()
    if kind == "question":
        badge = "AGY FRAGE" if event_type != "agy_headless_unfinished_task" else "AGY PAUSIERT"
        title = (
            f"AGY Rückfrage ({node})"
            if event_type != "agy_headless_unfinished_task"
            else f"AGY Task pausiert ({node})"
        )
        return badge, title, summary or "Freigabe / Rückmeldung erforderlich"
    if kind == "error":
        badge_map = {
            "agy_headless_tos_alert": "AGY TOS",
            "agy_headless_reauth_required": "AGY RE-AUTH",
            "agy_headless_recovery_escalation": "AGY ESKALATION",
        }
        badge = badge_map.get(event_type, "AGY FEHLER")
        return badge, f"AGY Fehler ({node})", summary or "Fehlerdiagnose verfügbar"
    return "AGY FERTIG", "AGY erledigt", summary or "Aufgabe abgeschlossen"


def handle_agy_event(hass: HomeAssistant, event: Event[Any]) -> None:
    """Process a single AGY headless event synchronously into the ambient inbox."""
    event_data = dict(event.data or {})
    event_type = str(event.event_type or "")
    pq = event_data.get("pending_question")
    pq_opts = pq.get("options", []) if isinstance(pq, dict) else []

    if event_type in _QUESTION_EVENTS:
        nid = _notice_id_for_event(event_data)
        badge, title, msg = _extract_title_and_message(event_type, event_data, "question")
        record_ambient_notice(
            hass,
            {
                "id": nid,
                "replace_tag": nid,
                "topic": "antigravity",
                "triage_tier": "urgent",
                "badge": badge,
                "title": title,
                "message": msg,
                "accent_hex": "#F59E0B",
                "cinema_defer_to_phone": True,
                "session_id": event_data.get("session_id", ""),
                "entry_id": event_data.get("entry_id", ""),
                "source": event_data.get("source", event_type),
                "node_name": event_data.get("node_name", ""),
                "summary_1l": msg,
                "pending_question": pq,
                "actions": _build_agy_action_choices(pq_opts),
                "url": "/agy-headless",
            },
        )
    elif event_type in _ERROR_EVENTS:
        nid = _notice_id_for_event(event_data)
        badge, title, msg = _extract_title_and_message(event_type, event_data, "error")
        record_ambient_notice(
            hass,
            {
                "id": nid,
                "replace_tag": nid,
                "topic": "antigravity",
                "triage_tier": "urgent",
                "badge": badge,
                "title": title,
                "message": msg,
                "accent_hex": "#EF4444",
                "cinema_defer_to_phone": True,
                "session_id": event_data.get("session_id", ""),
                "entry_id": event_data.get("entry_id", ""),
                "source": event_data.get("source", event_type),
                "node_name": event_data.get("node_name", ""),
                "summary_1l": msg,
                "pending_question": pq,
                "actions": _build_agy_error_actions(pq),
                "url": str(event_data.get("validation_url") or "/agy-headless"),
            },
        )
    elif event_type in _COMPLETED_EVENTS:
        badge, title, msg = _extract_title_and_message(event_type, event_data, "completed")
        record_ambient_notice(
            hass,
            {
                "id": "agy_digest:done",
                "replace_tag": "agy_digest:done",
                "topic": "antigravity",
                "triage_tier": "low",
                "badge": badge,
                "title": title,
                "message": msg,
                "accent_hex": "#10B981",
                "cinema_defer_to_phone": False,
                "session_id": event_data.get("session_id", ""),
                "entry_id": event_data.get("entry_id", ""),
                "source": event_data.get("source", event_type),
                "node_name": event_data.get("node_name", ""),
                "summary_1l": msg,
                "pending_question": pq,
            },
        )
    elif event_type in _DISMISS_EVENTS:
        sid = str(event_data.get("session_id") or "").strip()
        if sid:
            dismiss_ambient_notice(hass, f"agy:{sid}", broadcast=True)
        else:
            nid = _notice_id_for_event(event_data)
            dismiss_ambient_notice(hass, nid, broadcast=True)


def register_ambient_agy_bridge(hass: HomeAssistant) -> None:
    """Register AGY headless event listeners synchronously (idempotent)."""
    if hass.data.get(DATA_AGY_BRIDGE_REGISTERED):
        return

    def _agy_event_listener(event: Event[Any]) -> None:
        handle_agy_event(hass, event)

    all_events = (
        _QUESTION_EVENTS | _ERROR_EVENTS | _COMPLETED_EVENTS | _DISMISS_EVENTS
    )
    for ev_name in sorted(all_events):
        hass.bus.async_listen(ev_name, _agy_event_listener)

    hass.data[DATA_AGY_BRIDGE_REGISTERED] = True


async def async_setup_agy_bridge(hass: HomeAssistant) -> None:
    """Async alias for setting up the AGY bridge."""
    register_ambient_agy_bridge(hass)


async def async_broadcast_ambient_command(
    hass: HomeAssistant, command: str, data: dict[str, Any]
) -> None:
    """Push async_send_device_command to ALL active WS sessions."""
    active = hass.data.get("DATA_ACTIVE_WS_SESSIONS", {})
    for ws_session in active.values():
        if hasattr(ws_session, "async_send_device_command"):
            ws_session.async_send_device_command(command, data)
