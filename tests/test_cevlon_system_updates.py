"""Tests for hierarchical system updates inside ha-cevlon UpdateStoreItem & UpdateEntity."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import MagicMock

import pytest

from custom_components.cevlon.models import UpdateStoreItem
from custom_components.cevlon.update import SmartHomeLauncherAppUpdateEntity


def _make_entity(item: UpdateStoreItem) -> SmartHomeLauncherAppUpdateEntity:
    coord = MagicMock()
    coord.data = SimpleNamespace(updates={item.item_id: item}, device_name="Cevlon Host", online=True)
    coord.hub = MagicMock()
    coord.device_id = "cevlon_host"
    coord.last_update_success = True
    ent = SmartHomeLauncherAppUpdateEntity.__new__(SmartHomeLauncherAppUpdateEntity)
    ent.coordinator = coord
    ent._item_id = item.item_id
    ent._restored_installed = None
    ent._restored_latest = None
    ent._restored_attrs = {}
    return ent


@pytest.mark.asyncio
async def test_linux_host_and_advisory_pip_rendering() -> None:
    raw = {
        "id": "host_os_packages",
        "name": "Cevlon Linux Host",
        "source": "linux.pkg.apt",
        "os_name": "Debian GNU/Linux 13 (trixie)",
        "updates": [
            {"source": "linux.pkg.apt", "name": "openssl", "current": "3.5.9", "latest": "3.5.10"},
            {"source": "linux.tool.cli", "name": "yq", "current": "4.45.4", "latest": "4.55.1"},
        ],
        "advisory_updates": [
            {"source": "linux.lang.pip", "name": "ruff", "current": "0.11.0", "latest": "0.11.2"},
        ],
        "warnings": ["apt cache refreshed"],
    }
    item = UpdateStoreItem.from_dict(raw)
    assert item is not None
    assert item.update_available is True
    assert len(item.updates) == 2
    assert len(item.advisory_updates) == 1

    ent = _make_entity(item)
    assert ent.installed_version == "2 outdated"
    assert (ent.latest_version or "").startswith("APT 1 · CLI 1 · #")
    attrs = ent.extra_state_attributes
    assert attrs["sources"] == {"linux.pkg.apt": 1, "linux.tool.cli": 1}
    assert attrs["advisory_sources"] == {"linux.lang.pip": 1}
    assert attrs["reboot_required"] is False

    md = await ent.async_release_notes()
    assert md is not None
    assert "<details><summary>APT System Packages (1)</summary>" in md
    assert "<details><summary>Standalone CLI Tools (1)</summary>" in md
    assert "Python Dev Venv (Advisory)" in md
    assert "apt cache refreshed" in md


@pytest.mark.asyncio
async def test_windows_and_winget_flags() -> None:
    raw = {
        "id": "win_host_updates",
        "name": "Windows 11 PC",
        "source": "windows.os.update",
        "os_name": "Windows 11 Pro",
        "updates": [
            {"source": "wu", "name": "KB5049999", "current": "26100.1", "latest": "26100.2"},
            {"source": "windows.pkg.winget", "name": "Git.Git", "current": "2.48.0", "latest": "3.0.0"},
        ],
    }
    item = UpdateStoreItem.from_dict(raw)
    assert item is not None
    assert item.reboot_required is True
    assert item.confirm_required is True

    ent = _make_entity(item)
    assert (ent.latest_version or "").startswith("WinUp 1 · Winget 1 · #")
    md = await ent.async_release_notes()
    assert md is not None
    assert "↻ reboot" in md
    assert "confirm" in md


@pytest.mark.asyncio
async def test_standard_single_app_item_unchanged() -> None:
    item = UpdateStoreItem.from_dict(
        {
            "id": "smarttube",
            "name": "SmartTube",
            "source": "github",
            "installed_version": "24.0",
            "latest_version": "25.0",
            "update_available": True,
            "summary": "Bug fixes",
        }
    )
    assert item is not None
    ent = _make_entity(item)
    assert ent.installed_version == "24.0"
    assert ent.latest_version == "25.0"
    assert await ent.async_release_notes() == "Bug fixes"
