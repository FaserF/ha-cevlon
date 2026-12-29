"""Tests for Nintendo Switch CFW MQTT discovery, telemetry, controls, and HUD notify."""

from __future__ import annotations

import json
from collections.abc import Iterable
from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, MagicMock

import pytest
from homeassistant.components.media_player import MediaPlayerState
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from custom_components.cevlon.binary_sensor import (
    async_setup_entry as setup_binary_sensors,
)
from custom_components.cevlon.button import async_setup_entry as setup_buttons
from custom_components.cevlon.config_flow import SmartHomeLauncherConfigFlow
from custom_components.cevlon.const import (
    CONF_DEVICE_CLASS,
    CONF_DEVICE_ID,
    CONF_DEVICE_NAME,
    CONF_MQTT_TOPIC_PREFIX,
    CONF_SETUP_MODE,
    DEVICE_CLASS_NINTENDO_SWITCH,
    SETUP_MODE_MQTT,
)
from custom_components.cevlon.coordinator import SmartHomeLauncherCoordinator
from custom_components.cevlon.media_player import SwitchBackgroundMediaPlayer
from custom_components.cevlon.media_player import (
    async_setup_entry as setup_media_players,
)
from custom_components.cevlon.notify import SmartHomeLauncherNotifyEntity
from custom_components.cevlon.number import async_setup_entry as setup_numbers
from custom_components.cevlon.sensor import async_setup_entry as setup_sensors
from custom_components.cevlon.switch import async_setup_entry as setup_switches
from custom_components.cevlon.transport_hub import TransportHub
from custom_components.cevlon.transport_mqtt import MqttTransport


def _make_switch_entry(device_id: str = "switch_oled") -> MagicMock:
    entry = MagicMock()
    entry.entry_id = "entry_switch_1"
    entry.title = "Living Room Switch"
    entry.data = {
        CONF_SETUP_MODE: SETUP_MODE_MQTT,
        CONF_DEVICE_ID: device_id,
        CONF_DEVICE_NAME: "Living Room Switch",
        CONF_DEVICE_CLASS: DEVICE_CLASS_NINTENDO_SWITCH,
        CONF_MQTT_TOPIC_PREFIX: "cevlon/device",
    }
    entry.options = {}
    return entry


@pytest.mark.asyncio
async def test_mqtt_discovery_creates_switch_entry() -> None:
    flow = SmartHomeLauncherConfigFlow()
    flow.hass = MagicMock()
    flow.context = {}
    flow.async_set_unique_id = AsyncMock()  # type: ignore[method-assign]
    flow._abort_if_unique_id_configured = MagicMock()  # type: ignore[method-assign]

    payload = json.dumps(
        {
            "device_id": "switch_oled",
            "device_name": "Living Room Switch",
            "device_class": "nintendo_switch",
            "mqtt_topic_prefix": "cevlon/device",
        }
    )
    info = SimpleNamespace(topic="cevlon/device/switch_oled/discovery", payload=payload)
    result = await flow.async_step_mqtt(info)
    assert result["type"] == "create_entry"
    assert result["data"][CONF_SETUP_MODE] == SETUP_MODE_MQTT
    assert result["data"][CONF_DEVICE_CLASS] == DEVICE_CLASS_NINTENDO_SWITCH
    assert result["data"][CONF_DEVICE_ID] == "switch_oled"
    assert result["data"][CONF_MQTT_TOPIC_PREFIX] == "cevlon/device"


@pytest.mark.asyncio
async def test_switch_telemetry_entities_and_commands() -> None:
    hass = MagicMock()
    hass.config.components = {"mqtt"}
    hass.data = {}
    events: list[tuple[str, dict]] = []

    tr = MqttTransport(
        hass, "switch_oled", on_event=lambda ev, data: events.append((ev, data))
    )
    tr._unsubs = [lambda: None]
    tr._handle_message(
        SimpleNamespace(topic="cevlon/device/switch_oled/availability", payload=b"online")
    )
    tr._handle_message(
        SimpleNamespace(
            topic="cevlon/device/switch_oled/telemetry",
            payload=json.dumps(
                {
                    "battery_percent": 76,
                    "battery_charging": True,
                    "docked": True,
                    "temperature_c": 39.5,
                    "screen_on": True,
                    "screen_brightness": 65,
                    "player_count": 2,
                    "game_running": True,
                    "current_game_id": "0100152000022000",
                    "current_game_title": "Mario Kart 8 Deluxe",
                    "ulaunch_active": False,
                    "bg_music_active": True,
                    "bg_music_title": "Synthwave Radio",
                    "volume": 65,
                }
            ).encode("utf-8"),
        )
    )
    assert tr.connected is True

    hub = TransportHub(mqtt=tr)
    entry = _make_switch_entry()
    coord = SmartHomeLauncherCoordinator(hass, entry, hub)
    coord.async_set_updated_data = MagicMock()  # type: ignore[method-assign]
    entry.runtime_data = SimpleNamespace(
        coordinator=coord, media_hub_coordinator=None, hub=hub, ambilight=None
    )

    for ev, data in events:
        coord.handle_push_event({"type": ev, "data": data})

    assert coord.data.vitals.battery_percent == 76
    assert coord.data.vitals.docked is True
    assert coord.data.vitals.current_game_title == "Mario Kart 8 Deluxe"
    assert coord.data.vitals.bg_music_title == "Synthwave Radio"
    assert coord.data.vitals.ulaunch_active is False

    sensors: list[Any] = []
    bin_sensors: list[Any] = []
    buttons: list[Any] = []
    switches: list[Any] = []
    numbers: list[Any] = []
    players: list[Any] = []

    def _collect(bucket: list[Any]) -> AddEntitiesCallback:
        def _add(
            new_entities: Iterable[Entity], update_before_add: bool = False
        ) -> None:
            bucket.extend(new_entities)

        return _add

    await setup_sensors(hass, entry, _collect(sensors))
    await setup_binary_sensors(hass, entry, _collect(bin_sensors))
    await setup_buttons(hass, entry, _collect(buttons))
    await setup_switches(hass, entry, _collect(switches))
    await setup_numbers(hass, entry, _collect(numbers))
    await setup_media_players(hass, entry, _collect(players))

    assert len(players) == 1
    assert isinstance(players[0], SwitchBackgroundMediaPlayer)
    assert players[0].state == MediaPlayerState.PLAYING
    assert players[0].media_title == "Synthwave Radio"
    assert players[0].volume_level == pytest.approx(0.65)

    sensor_keys = {s.entity_description.key for s in sensors}
    assert {"battery_percent", "current_game", "player_count", "temperature_c", "bg_music_title"} <= sensor_keys
    bin_keys = {b.entity_description.key for b in bin_sensors}
    assert {"docked", "battery_charging", "game_running", "ulaunch_active", "bg_music_active"} <= bin_keys
    btn_keys = {b.entity_description.key for b in buttons}
    assert {"sleep", "reboot", "shutdown", "close_game", "toggle_ulaunch"} <= btn_keys
    assert len(switches) == 1
    assert len(numbers) == 1

    # Verify outbound MQTT commands (notify, power, screen, brightness)
    tr._publish = AsyncMock()  # type: ignore[method-assign]
    notify_ent = SmartHomeLauncherNotifyEntity(coord)
    notify_ent.hass = hass
    await notify_ent.async_send_message("Dinner is ready", title="Home")
    assert tr._publish.call_args.args[0] == "notify/command"
    assert tr._publish.call_args.args[1]["message"] == "Dinner is ready"

    await switches[0].async_turn_off()
    tr._publish.assert_awaited_with("screen/command", "OFF")

    await numbers[0].async_set_native_value(40)
    tr._publish.assert_awaited_with("brightness/set", "40")

    await hub.async_power_action("toggle_ulaunch")
    tr._publish.assert_awaited_with("power/command", {"action": "toggle_ulaunch"})

    await players[0].async_media_pause()
    tr._publish.assert_awaited_with("media_player/command", {"action": "pause"})
    await players[0].async_set_volume_level(0.42)
    tr._publish.assert_awaited_with("media_player/command", {"action": "volume", "volume": 42})
    await players[0].async_play_media("music", "http://192.0.2.10:8198/api/v1/switch/audio-stream?url=x")
    tr._publish.assert_awaited_with(
        "media_player/command",
        {
            "action": "play",
            "url": "http://192.0.2.10:8198/api/v1/switch/audio-stream?url=x",
            "media_id": "http://192.0.2.10:8198/api/v1/switch/audio-stream?url=x",
        },
    )
