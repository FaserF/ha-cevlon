"""Tests for ambient_agy_bridge event mapping, inbox coalescing, and spotlight projection."""

from __future__ import annotations

from types import SimpleNamespace
from typing import Any

from custom_components.smarthome_launcher.ambient_agy_bridge import (
    async_setup_agy_bridge,
    handle_agy_event,
)
from custom_components.smarthome_launcher.ambient_inbox import (
    get_active_notices,
    record_ambient_notice,
)
from custom_components.smarthome_launcher.ambient_spotlight import build_spotlight_stage


class _FakeBus:
    def __init__(self) -> None:
        self.listeners: dict[str, list[Any]] = {}

    def async_listen(self, event_type: str, callback: Any) -> Any:
        self.listeners.setdefault(event_type, []).append(callback)
        return lambda: None


def _fake_hass() -> Any:
    return SimpleNamespace(data={}, bus=_FakeBus())


def test_agy_bridge_registers_real_and_session_events() -> None:
    import asyncio

    hass = _fake_hass()
    asyncio.run(async_setup_agy_bridge(hass))
    for ev in (
        "agy_headless_approval_required",
        "agy_headless_failure_diagnosed",
        "agy_headless_tos_alert",
        "agy_headless_reauth_required",
        "agy_headless_recovery_escalation",
        "agy_headless_unfinished_task",
        "agy_headless_task_summary",
        "agy_headless_task_resumed",
        "agy_headless_session_needs_input",
        "agy_headless_session_error",
        "agy_headless_session_completed",
        "agy_headless_session_resolved",
    ):
        assert ev in hass.bus.listeners, f"missing listener for {ev}"


def test_agy_approval_error_digest_and_dismiss() -> None:
    hass = _fake_hass()
    handle_agy_event(
        hass,
        SimpleNamespace(
            event_type="agy_headless_approval_required",
            data={"session_id": "s1", "runtime": "agy", "question": "Approve deploy?"},
        ),
    )
    handle_agy_event(
        hass,
        SimpleNamespace(
            event_type="agy_headless_failure_diagnosed",
            data={"diag_id": "d1", "node_name": "Oracle", "summary": "OOM killed"},
        ),
    )
    handle_agy_event(
        hass,
        SimpleNamespace(
            event_type="agy_headless_task_summary",
            data={"summary": "Task 1 done"},
        ),
    )
    handle_agy_event(
        hass,
        SimpleNamespace(
            event_type="agy_headless_session_completed",
            data={"summary_1l": "Task 2 done"},
        ),
    )
    notices = get_active_notices(hass)
    ids = {n["id"] for n in notices}
    assert "agy:s1" in ids
    assert "agy:d1" in ids
    assert "agy_digest:done" in ids
    digest = next(n for n in notices if n["id"] == "agy_digest:done")
    assert digest["occurrence_count"] == 2

    stage = build_spotlight_stage(
        notices=notices,
        appliances=[],
        insights=[],
        kpis=[],
        settings={},
        local_hour=12,
    )
    assert stage["has_pinned_alert"] is True
    assert stage["agy_digest_count"] == 2
    assert "✅ AGY 2" in stage["status_pills"]
    assert all(it["id"] != "agy_digest:done" for it in stage["items"])

    # Dismiss s1
    handle_agy_event(
        hass,
        SimpleNamespace(event_type="agy_headless_session_resolved", data={"session_id": "s1"}),
    )
    assert "agy:s1" not in {n["id"] for n in get_active_notices(hass)}


def test_record_ambient_notice_does_not_overcoalesce_same_topic() -> None:
    hass = _fake_hass()
    record_ambient_notice(
        hass,
        {"id": "agy:a", "topic": "antigravity", "accent_hex": "#EF4444", "title": "Err A"},
    )
    record_ambient_notice(
        hass,
        {"id": "agy:b", "topic": "antigravity", "accent_hex": "#EF4444", "title": "Err B"},
    )
    assert {n["id"] for n in get_active_notices(hass)} == {"agy:a", "agy:b"}
