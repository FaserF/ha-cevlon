# mypy: ignore-errors
"""Unit tests for multi-warning DWD extraction and spotlight header parity."""

from __future__ import annotations

from datetime import datetime
from unittest.mock import MagicMock

from homeassistant.util import dt as dt_util

from custom_components.cevlon.ambient_api_helpers import collect_insights
from custom_components.cevlon.ambient_snapshot_helpers import (
    resolve_commute,
    resolve_warning,
)
from custom_components.cevlon.ambient_spotlight import build_spotlight_stage
from custom_components.cevlon.ambient_warning_helpers import resolve_warning_details


def _make_hass(states: dict[str, MagicMock]) -> MagicMock:
    hass = MagicMock()
    hass.states.get.side_effect = lambda eid: states.get(eid)
    return hass


def _make_state(eid: str, state: str, attrs: dict | None = None) -> MagicMock:
    st = MagicMock()
    st.entity_id = eid
    st.state = state
    st.attributes = attrs or {}
    return st


def test_selects_highest_severity_dwd_warning_and_formats_details() -> None:
    now_local = datetime(2027, 1, 1, 11, 0, 0, tzinfo=dt_util.DEFAULT_TIME_ZONE)
    sensor = _make_state(
        "sensor.sample_current_warning_level",
        "3",
        {
            "warning_count": 2,
            "warning_1_name": "SCHWERE STURMBÖEN",
            "warning_1_headline": "Amtliche WARNUNG vor SCHWEREN STURMBÖEN",
            "warning_1_level": 2,
            "warning_1_color": "#fb8c00",
            "warning_1_start": "2027-01-01T19:00:00+00:00",
            "warning_1_end": "2027-01-02T06:00:00+00:00",
            "warning_1_description": "Es treten schwere Sturmböen auf.",
            "warning_1_parameters": {"gusts": "75-90 [km/h]"},
            "warning_2_name": "ORKANARTIGE BÖEN",
            "warning_2_headline": "Amtliche UNWETTERWARNUNG vor ORKANARTIGEN BÖEN",
            "warning_2_level": 3,
            "warning_2_color": "#e53935",
            "warning_2_start": "2027-01-01T21:00:00+00:00",
            "warning_2_end": "2027-01-02T02:00:00+00:00",
            "warning_2_description": "Es treten orkanartige Böen mit Geschwindigkeiten zwischen 90 km/h und 110 km/h aus südwestlicher Richtung auf.",
            "warning_2_parameters": {"gusts": "90-110 [km/h]"},
        },
    )
    hass = _make_hass({sensor.entity_id: sensor})

    detail = resolve_warning_details(
        hass, sensor.entity_id, now_local=now_local, is_de=True
    )
    assert detail is not None
    assert detail["name"] == "ORKANARTIGE BÖEN"
    assert detail["level"] == 3
    assert detail["count"] == 2
    assert detail["extra_count"] == 1
    assert detail["gusts"] == "90–110 km/h"
    assert "90–110 km/h" in detail["summary_line"]
    assert "orkanartige Böen" in detail["summary_line"]
    assert detail["accent_hex"] == "#F87171"
    assert resolve_warning(hass, sensor.entity_id) == "ORKANARTIGE BÖEN"

    insights = collect_insights(
        hass,
        detail["name"],
        "Sample District",
        None,
        [],
        now_local=now_local,
        is_de=True,
        warning_detail=detail,
    )
    assert len(insights) == 1
    assert insights[0]["category"] == "WETTERWARNUNG"
    assert "Wetterwarnung aktiv" not in insights[0]["subtitle"]
    assert "90–110 km/h" in insights[0]["subtitle"]
    assert insights[0]["warning_level"] == 3
    assert insights[0]["extra_count"] == 1


def test_spotlight_emits_both_badge_and_category_for_warning() -> None:
    stage = build_spotlight_stage(
        notices=[],
        appliances=[],
        insights=[
            {
                "category": "WETTERWARNUNG",
                "icon": "warning",
                "title": "ORKANARTIGE BÖEN",
                "subtitle": "90–110 km/h · Fr 22:00–Sa 03:00",
                "accent_hex": "#F87171",
                "warning_level": 3,
                "extra_count": 1,
            }
        ],
        kpis=[],
        settings={},
        local_hour=11,
    )
    primary = stage["primary_card"]
    assert primary is not None
    assert primary["badge"] == "WETTERWARNUNG"
    assert primary["category"] == "WETTERWARNUNG"
    assert primary["warning_level"] == 3
    assert primary["extra_count"] == 1


def test_wrapper_sensor_fallback_and_idle_warning_none() -> None:
    idle = _make_state("sensor.warn_idle", "0", {"warning_count": 0})
    wrapper = _make_state(
        "sensor.warn_wrap",
        "STURMBÖEN",
        {
            "headline": "Amtliche WARNUNG vor STURMBÖEN",
            "description": "Es treten Sturmböen bis 85 km/h auf.",
            "level": 2,
            "warning_count": 2,
        },
    )
    hass = _make_hass({idle.entity_id: idle, wrapper.entity_id: wrapper})

    assert resolve_warning_details(hass, idle.entity_id) is None
    detail = resolve_warning_details(hass, wrapper.entity_id)
    assert detail is not None
    assert detail["name"] == "STURMBÖEN"
    assert detail["level"] == 2
    assert detail["extra_count"] == 1
    assert "85 km/h" in detail["summary_line"]


def test_commute_formatting_removes_bare_arrow() -> None:
    st = _make_state(
        "sensor.commute",
        "7",
        {"unit_of_measurement": "min", "delay_minutes": 4},
    )
    hass = _make_hass({st.entity_id: st})
    res = resolve_commute(
        hass, st.entity_id, None, None, None, target_label="MUC", is_de=True
    )
    assert res is not None
    assert res["formatted"] == "MUC · 7 min (+4)"
    assert "→" not in res["formatted"]
    assert res["target"] == "MUC"
    assert res["eta_label"] == "7 min"
