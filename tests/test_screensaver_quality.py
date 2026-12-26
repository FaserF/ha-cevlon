"""Regression tests for unified Screensaver widget quality & formatting."""

from __future__ import annotations

from datetime import datetime, timedelta
from unittest.mock import MagicMock

from homeassistant.util import dt as dt_util

from custom_components.smarthome_launcher.ambient_calendar import (
    format_calendar_insight,
)
from custom_components.smarthome_launcher.ambient_news import collect_smarthome_alerts
from custom_components.smarthome_launcher.ambient_spotlight import (
    build_spotlight_stage,
    collect_running_appliances,
)


def _make_state(eid: str, state: str, attrs: dict | None = None) -> MagicMock:
    st = MagicMock()
    st.entity_id = eid
    st.state = state
    st.attributes = attrs or {}
    st.last_changed = dt_util.utcnow() - timedelta(minutes=14)
    return st


def test_problem_binary_sensor_never_fires_security_alert() -> None:
    hass = MagicMock()
    hass.states.async_all.return_value = [
        _make_state("binary_sensor.router_status", "on", {"device_class": "problem", "friendly_name": "Router Health"}),
        _make_state("binary_sensor.kitchen_smoke", "on", {"device_class": "smoke", "friendly_name": "Küche Rauchmelder"}),
    ]
    alerts = collect_smarthome_alerts(hass, german=True)
    assert len(alerts) == 1
    assert alerts[0]["title"] == "Küche Rauchmelder"
    assert "Rauchmelder ausgelöst" in alerts[0]["detail"]
    assert "seit 14 Min" in alerts[0]["detail"]


def test_raw_timestamp_appliance_sensor_rejected() -> None:
    hass = MagicMock()
    hass.states.async_all.return_value = [
        _make_state("sensor.dishwasher_finish_time", "2026-12-26T18:45:00+00:00", {"device_class": "timestamp", "friendly_name": "Spülmaschine Ende"}),
        _make_state("sensor.washing_machine_state", "2026-12-26T19:00:00+00:00", {"friendly_name": "Waschmaschine"}),
        _make_state("sensor.dryer_operation_state", "run", {"friendly_name": "Trockner", "progress": 42}),
    ]
    items = collect_running_appliances(hass, german=True)
    assert len(items) == 1
    assert items[0]["name"] == "Trockner"
    assert items[0]["state_label"] == "Läuft"
    assert items[0]["progress_percent"] == 42


def test_all_day_calendar_exclusive_end_renders_single_day() -> None:
    now_local = datetime(2026, 12, 26, 12, 0, 0, tzinfo=dt_util.DEFAULT_TIME_ZONE)
    cat, sub = format_calendar_insight(
        {"message": "Zweiter Weihnachtstag", "start_time": "2026-12-26", "end_time": "2026-12-27", "all_day": True},
        now_local,
        is_de=True,
    )
    assert cat == "CALENDAR • ALL DAY"
    assert sub == "Heute · Ganztägig"


def test_empty_spotlight_has_no_filler_card() -> None:
    stage = build_spotlight_stage(
        notices=[], appliances=[], insights=[], kpis=[], settings={}, local_hour=12,
    )
    assert stage["primary_card"] is None
    assert stage["items"] == []
