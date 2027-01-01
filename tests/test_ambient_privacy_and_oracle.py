# mypy: ignore-errors
"""Tests for always-on TV privacy (bank/window drop) and Oracle warning enrichment."""

from __future__ import annotations

from datetime import datetime, timedelta
from unittest.mock import MagicMock

from homeassistant.util import dt as dt_util

from custom_components.cevlon.ambient_api_helpers import collect_insights
from custom_components.cevlon.ambient_inbox import (
    get_active_notices,
    record_ambient_notice,
)
from custom_components.cevlon.ambient_news import collect_smarthome_alerts
from custom_components.cevlon.ambient_privacy import (
    is_blocked_on_tv,
    is_sensitive_finance_text,
    is_window_contact_alert,
)
from custom_components.cevlon.ambient_spotlight import build_spotlight_stage


def _st(
    eid: str, state: str, attrs: dict | None = None, mins_ago: int = 12
) -> MagicMock:
    st = MagicMock()
    st.entity_id = eid
    st.state = state
    st.attributes = attrs or {}
    st.last_changed = dt_util.utcnow() - timedelta(minutes=mins_ago)
    return st


def test_finance_filter_blocks_banking_and_preserves_home_metrics() -> None:
    assert is_sensitive_finance_text("DE89 3704 0044 0532 0130 00")
    assert is_sensitive_finance_text("Trade Republic Cash Balance")
    assert is_sensitive_finance_text("Neue Abbuchung 49,99 € abgebucht")
    assert is_sensitive_finance_text("PayPal Zahlung erhalten", topic="smarthome")
    assert is_sensitive_finance_text(
        "Cashflow", entity_id="sensor.wealth_portfolio_hub_net_cashflow_30d_2"
    )
    assert is_sensitive_finance_text("Monatsbericht", badge="FINANCE HUB")
    assert not is_sensitive_finance_text("91 W")
    assert not is_sensitive_finance_text("0,92 kWh heute")
    assert not is_sensitive_finance_text("MUC · 7 min")
    assert not is_sensitive_finance_text("ORKANARTIGE BÖEN · 90–110 km/h")


def test_window_contact_filter_never_matches_unrelated_words() -> None:
    assert is_window_contact_alert("Fenster offen: Fenster Sensor", "Lüftung aktiv")
    assert is_window_contact_alert("Tür offen: Fenster Sensor", "Kontakt offen", device_class="door")
    assert is_window_contact_alert("Window open: Kitchen", "")
    assert is_window_contact_alert("Covers Open", "", device_class="window")
    assert not is_window_contact_alert("MCP Windows Mcp Online", "Online")
    assert not is_window_contact_alert(
        "Front Door", "Door lock unlocked", device_class="door"
    )


def test_ambient_inbox_drops_bank_even_when_chat_privacy_disabled() -> None:
    hass = MagicMock()
    hass.data = {}
    res = record_ambient_notice(
        hass,
        {
            "id": "tx-1",
            "topic": "finance",
            "triage_tier": "urgent",
            "title": "Sparkasse Umsatz",
            "message": "-120,00 € abgebucht",
        },
    )
    assert res.get("blocked") is True
    assert get_active_notices(hass, living_room_privacy=False) == []

    # Pre-existing entries (e.g. restored) are also blocked at read time.
    hass.data["cevlon_ambient_inbox"]["legacy-tx"] = {
        "id": "legacy-tx",
        "topic": "smarthome",
        "title": "Kontoauszug bereit",
        "message": "IBAN DE89 3704 0044 0532 0130 00",
        "triage_tier": "urgent",
        "timestamp_ms": 1,
    }
    hass.data["cevlon_ambient_inbox"]["legacy-win"] = {
        "id": "legacy-win",
        "topic": "smarthome",
        "title": "Fenster offen: Wohnzimmer",
        "message": "Lüftung aktiv · seit 5 Min",
        "triage_tier": "warning",
        "timestamp_ms": 2,
    }
    assert get_active_notices(hass, living_room_privacy=False) == []


def test_collect_smarthome_alerts_suppresses_windows_and_enriches_oracle() -> None:
    hass = MagicMock()
    hass.states.async_all.return_value = [
        _st(
            "binary_sensor.wohnzimmer_fenster_sensor",
            "on",
            {"friendly_name": "Fenster Sensor", "device_class": "window"},
        ),
        _st(
            "binary_sensor.wohnzimmer_covers_open",
            "on",
            {"friendly_name": "Wohnzimmer Covers Open", "device_class": "window"},
        ),
        _st(
            "binary_sensor.mcp_windows_mcp_online",
            "on",
            {"friendly_name": "MCP Windows Mcp Online"},
        ),
        _st(
            "binary_sensor.oracle_vm_warnhinweise",
            "on",
            {"friendly_name": "Oracle VM Warnhinweise", "device_class": "problem"},
        ),
        _st("sensor.oracle_vm_status", "Idle", {"friendly_name": "Oracle VM Status"}),
        _st(
            "sensor.oracle_vm_freier_speicherplatz",
            "44.64",
            {"unit_of_measurement": "GB"},
        ),
        _st(
            "sensor.oracle_vm_festplattenplatz_insgesamt",
            "189.78",
            {"unit_of_measurement": "GB"},
        ),
        _st(
            "sensor.oracle_vm_speicherplatz_auslastung",
            "76.5",
            {"unit_of_measurement": "%"},
        ),
        _st("sensor.oracle_vm_warteschlange", "0.00", {"unit_of_measurement": "MB"}),
        _st(
            "sensor.oracle_vm_arbeitsspeicher_auslastung",
            "64.9",
            {"unit_of_measurement": "%"},
        ),
        _st(
            "sensor.oracle_vm_arbeitsspeicher_frei",
            "8.2",
            {"unit_of_measurement": "GB"},
        ),
        _st("sensor.oracle_vm_active_agents", "0", {"cpu_load_pct": 95.0}),
        _st("sensor.oracle_vm_last_failure_diagnosis", "none"),
        _st(
            "binary_sensor.router_health",
            "on",
            {"friendly_name": "Router Health", "device_class": "problem"},
        ),
        _st(
            "sensor.moneymanager_giro",
            "1234.56",
            {"friendly_name": "MoneyManager Giro"},
        ),
    ]
    alerts = collect_smarthome_alerts(hass, german=True)
    assert len(alerts) == 1
    oracle = alerts[0]
    assert "Oracle VM Warnhinweise" in oracle["title"]
    assert "SABnzbd" in oracle["title"]
    assert "44,6/190 GB frei (76%)" in oracle["detail"]
    assert "RAM 65%" in oracle["detail"]
    assert "CPU 95%" in oracle["detail"]
    assert "Status: Idle" in oracle["detail"]


def test_spotlight_and_calendar_block_finance_and_window_items() -> None:
    hass = MagicMock()
    now_local = datetime(2027, 1, 1, 12, 0, tzinfo=dt_util.DEFAULT_TIME_ZONE)
    hass.states.get.return_value = _st(
        "calendar.personal",
        "on",
        {
            "message": "Banktermin Sparkasse",
            "start_time": "2027-01-01 14:00:00",
            "end_time": "2027-01-01 15:00:00",
        },
    )
    insights = collect_insights(
        hass,
        None,
        "Test",
        None,
        ["calendar.personal"],
        now_local=now_local,
        is_de=True,
    )
    assert insights == []

    stage = build_spotlight_stage(
        notices=[
            {
                "id": "b1",
                "title": "Trade Republic Order",
                "message": "Executed",
                "triage_tier": "urgent",
            },
            {
                "id": "w1",
                "title": "Fenster offen: Bad",
                "message": "Lüftung aktiv",
                "triage_tier": "urgent",
            },
        ],
        appliances=[],
        insights=[
            {
                "category": "SMART HOME ALERT",
                "title": "Oracle VM Warnhinweise (SABnzbd)",
                "subtitle": "Speicher 44,6/190 GB frei · Idle",
            },
        ],
        kpis=["⚡ 91 W", "💳 123,45 € bezahlt", "🚆 MUC · 7 min"],
        settings={"show_notifications": True},
        local_hour=12,
    )
    assert [it["title"] for it in stage["items"]] == [
        "Oracle VM Warnhinweise (SABnzbd)"
    ]
    assert stage["status_pills"] == ["⚡ 91 W", "🚆 MUC · 7 min"]
    assert is_blocked_on_tv({"title": "IBAN DE89 3704 0044 0532 0130 00"})
