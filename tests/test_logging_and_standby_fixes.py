"""Regression tests for MediaPlayerState.OFF, self-update polling, and update metadata caching."""

from __future__ import annotations

from pathlib import Path
from types import SimpleNamespace
from typing import Any, cast

from homeassistant.components.media_player import MediaPlayerState

from custom_components.cevlon.media_player import SmartHomeLauncherMediaPlayer
from custom_components.cevlon.models import DeviceVitals, LauncherState, UpdateStoreItem
from custom_components.cevlon.self_update_base import FaserFIntegrationSelfUpdateEntity
from custom_components.cevlon.update import SmartHomeLauncherAppUpdateEntity


def test_media_player_screen_off_returns_off_not_removed_standby() -> None:
    state = LauncherState(online=True, vitals=DeviceVitals(screen_on=False))
    coord = SimpleNamespace(data=state, config_entry=SimpleNamespace(entry_id="e1"))
    entity = SmartHomeLauncherMediaPlayer(coord)
    assert entity.state == MediaPlayerState.OFF


def test_self_update_entity_disables_default_polling(tmp_path: Path) -> None:
    hass = SimpleNamespace(
        config=SimpleNamespace(path=lambda *parts: str(tmp_path.joinpath(*parts))),
        is_running=False,
    )
    entry = SimpleNamespace(domain="cevlon", options={"update_channel": "stable"})
    manifest = {"domain": "cevlon", "name": "Cevlon", "version": "1.0.0"}
    entity = FaserFIntegrationSelfUpdateEntity(
        hass, entry, owner_repo="FaserF/ha-cevlon", component_dir=tmp_path, manifest=manifest
    )
    assert entity.should_poll is False


def test_update_entity_caches_system_metadata() -> None:
    item = UpdateStoreItem(
        item_id="system_os",
        name="OS",
        source="system",
        os_name="Android 11",
        updates=[{"source": "apt", "name": "pkg-a", "current": "1.0", "latest": "1.1"}],
    )
    state = LauncherState(online=True, updates={"system_os": item})
    coord = SimpleNamespace(data=state, config_entry=SimpleNamespace(entry_id="e1"))
    entity = SmartHomeLauncherAppUpdateEntity(cast(Any, coord), "system_os")
    m1 = entity._get_system_meta(item)
    m2 = entity._get_system_meta(item)
    assert m1 is m2
