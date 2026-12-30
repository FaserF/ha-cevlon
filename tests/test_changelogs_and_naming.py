"""Unit tests for clean entity names, Jellyfin device grouping, and full release notes."""

from __future__ import annotations

import asyncio
from types import SimpleNamespace
from typing import Any, cast
from unittest.mock import AsyncMock, MagicMock, patch

from custom_components.cevlon.const import DOMAIN
from custom_components.cevlon.models import LauncherState, UpdateStoreItem
from custom_components.cevlon.release_notes_helper import (
    async_fetch_github_release_notes,
    extract_github_release_ref,
    is_stub_changelog,
    normalize_release_url,
    parse_jellyfin_target,
    strip_android_flavor_suffix,
    truncate_release_summary,
)
from custom_components.cevlon.update import SmartHomeLauncherAppUpdateEntity


def test_clean_entity_name_drops_update_suffix() -> None:
    item = UpdateStoreItem.from_dict(
        {
            "id": "home_assistant_app",
            "name": "Home Assistant Companion",
            "source": "github",
            "installed_version": "2026.12.3-full",
            "latest_version": "2026.12.6",
            "release_notes": "A" * 400,
        }
    )
    assert item is not None
    coord = SimpleNamespace(
        data=LauncherState(
            device_id="pixel_10_pro",
            device_name="Pixel 10 Pro",
            online=True,
            updates={"home_assistant_app": item},
        ),
        config_entry=SimpleNamespace(entry_id="e1"),
    )
    entity = SmartHomeLauncherAppUpdateEntity(cast(Any, coord), "home_assistant_app")
    assert entity.name == "Home Assistant Companion"
    assert entity.release_summary is not None
    assert len(entity.release_summary) == 255
    assert item.release_notes is not None
    assert len(item.release_notes) == 400
    notes = asyncio.run(entity.async_release_notes())
    assert notes == "A" * 400


def test_jellyfin_device_grouping_and_url_normalization() -> None:
    stub = "- See the full changelog at [GitHub](https://github.com/intro-skipper/intro-skipper/releases/tag/12.0/v12.0.8.0)"
    item = UpdateStoreItem.from_dict(
        {
            "id": "jellyfin:legacy-jellyfin:plugin:c83d86bba1e04c35a113e2101cf4ee6b",
            "device_id": "jellyfin_legacy-jellyfin",
            "device_name": "Jellyfin",
            "device_platform": "jellyfin",
            "name": "Intro Skipper",
            "origin": "jellyfin",
            "provider_id": "update-source-jellyfin",
            "category": "jellyfin",
            "installed_version": "12.0.6.0",
            "latest_version": "12.0.8.0",
            "release_notes": stub,
            "release_url": "https://github.com/intro-skipper/intro-skipper/releases/tag/12.0",
        }
    )
    assert item is not None
    assert item.is_jellyfin() is True
    assert item.release_url == "https://github.com/intro-skipper/intro-skipper/releases/tag/12.0/v12.0.8.0"

    server_id, suffix, server_name = parse_jellyfin_target(
        item.item_id, item.target_device_name
    )
    assert server_id == "primary"
    assert suffix == "plugin_c83d86bba1e04c35a113e2101cf4ee6b"
    assert server_name == "Jellyfin"

    coord = SimpleNamespace(
        data=LauncherState(
            device_id="pixel_10_pro",
            device_name="Pixel 10 Pro",
            online=True,
            updates={item.item_id: item},
        ),
        config_entry=SimpleNamespace(entry_id="e1"),
    )
    entity = SmartHomeLauncherAppUpdateEntity(
        cast(Any, coord),
        item.item_id,
        shared_uid=f"jellyfin_{server_id}_{suffix}",
        jellyfin_server=(server_id, server_name),
    )
    assert entity.unique_id == "jellyfin_primary_plugin_c83d86bba1e04c35a113e2101cf4ee6b"
    assert entity.device_info is not None
    assert entity.device_info["name"] == "Jellyfin"
    assert entity.device_info["identifiers"] == {(DOMAIN, "jellyfin_primary")}
    assert entity.name == "Intro Skipper"


def test_stub_changelog_triggers_cached_github_fetch() -> None:
    stub = "- See the full changelog at [GitHub](https://github.com/intro-skipper/intro-skipper/releases/tag/12.0/v12.0.8.0)"
    assert is_stub_changelog(stub) is True
    assert is_stub_changelog("See https://github.com/GeiserX/whisper-subs/releases") is True
    assert is_stub_changelog("") is True
    assert is_stub_changelog("Real release notes\n- Fix A\n- Fix B") is False
    assert extract_github_release_ref(
        "https://github.com/intro-skipper/intro-skipper/releases/tag/12.0", stub
    ) == ("intro-skipper/intro-skipper", "12.0/v12.0.8.0")
    assert (
        normalize_release_url(
            "https://raw.githubusercontent.com/FaserF/jellyfin-streamhub/main/manifest.json"
        )
        == "https://github.com/FaserF/jellyfin-streamhub/releases"
    )
    assert truncate_release_summary("x" * 300) == ("x" * 254 + "…")

    fake_resp = AsyncMock()
    fake_resp.status = 200
    fake_resp.json = AsyncMock(return_value={"body": "## What's Changed\n* fix: atomic migration"})
    fake_cm = AsyncMock()
    fake_cm.__aenter__ = AsyncMock(return_value=fake_resp)
    fake_cm.__aexit__ = AsyncMock(return_value=False)
    fake_session = MagicMock()
    fake_session.get = MagicMock(return_value=fake_cm)
    fake_hass = SimpleNamespace(data={})

    with patch(
        "custom_components.cevlon.release_notes_helper.async_get_clientsession",
        return_value=fake_session,
    ):
        first = asyncio.run(
            async_fetch_github_release_notes(
                cast(Any, fake_hass),
                "intro-skipper/intro-skipper",
                "12.0/v12.0.8.0",
            )
        )
        second = asyncio.run(
            async_fetch_github_release_notes(
                cast(Any, fake_hass),
                "intro-skipper/intro-skipper",
                "12.0/v12.0.8.0",
            )
        )
    assert first == "## What's Changed\n* fix: atomic migration"
    assert second == first
    assert fake_session.get.call_count == 1


def test_strip_android_flavor_suffix_and_version_is_newer() -> None:
    assert strip_android_flavor_suffix("2026.12.6-full") == "2026.12.6"
    assert strip_android_flavor_suffix("2026.12.6-MINIMAL") == "2026.12.6"
    assert strip_android_flavor_suffix("1.2.3-arm64-v8a") == "1.2.3"
    assert strip_android_flavor_suffix("1.2.3-beta.1") == "1.2.3-beta.1"
    assert strip_android_flavor_suffix("v-full") == "v-full"

    item = UpdateStoreItem.from_dict(
        {
            "id": "home_assistant_app",
            "name": "Home Assistant Companion",
            "source": "github",
            "installed_version": "2026.12.6-full",
            "latest_version": "2026.12.6",
        }
    )
    assert item is not None
    coord = SimpleNamespace(
        data=LauncherState(
            device_id="pixel_10_pro",
            device_name="Pixel 10 Pro",
            online=True,
            updates={"home_assistant_app": item},
        ),
        config_entry=SimpleNamespace(entry_id="e1"),
    )
    entity = SmartHomeLauncherAppUpdateEntity(cast(Any, coord), "home_assistant_app")
    assert entity.version_is_newer("2026.12.6", "2026.12.6-full") is False
    assert entity.version_is_newer("2026.12.6", "2026.12.3-full") is True
    assert entity.version_is_newer("2026.12.6", "2026.12.6-minimal") is False
    assert entity.version_is_newer("1.2.3", "1.2.3-beta.1") is True
