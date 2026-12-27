"""Unit tests for the opt-in Smart Home Launcher MCP server (/api/smarthome_launcher/mcp)."""

from __future__ import annotations

import importlib
import json
import sys
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock

import pytest

from custom_components.smarthome_launcher.const import (
    CONF_MCP_API_TOKEN,
    CONF_MCP_ENABLED,
    CONF_MCP_READ_ONLY,
    DATA_COORDINATOR_MAP,
    DOMAIN,
)
from custom_components.smarthome_launcher.mcp_server import _resolve_mcp_config
from custom_components.smarthome_launcher.mcp_tools import build_launcher_mcp_core


def _fake_hass() -> SimpleNamespace:
    hub = SimpleNamespace(async_send_key=AsyncMock())
    amb = SimpleNamespace(async_restore_lights=AsyncMock())
    entry = SimpleNamespace(
        entry_id="tv1",
        title="Living Room TV",
        data={
            "device_id": "tv1",
            "device_name": "Living Room TV",
            "device_class": "android_tv",
            CONF_MCP_ENABLED: True,
            CONF_MCP_API_TOKEN: "launcher-tok",
            CONF_MCP_READ_ONLY: False,
        },
        options={"allow_privileged_actions": False},
        runtime_data=SimpleNamespace(hub=hub, ambilight=amb),
    )
    coord = SimpleNamespace(
        config_entry=entry,
        last_update_success=True,
        data={
            "online": True,
            "screen_on": True,
            "foreground_app": "com.example.tv",
            "active_transport": "companion",
        },
    )
    return SimpleNamespace(
        data={DATA_COORDINATOR_MAP: {"tv1": coord}},
        config_entries=SimpleNamespace(async_entries=lambda _d: [entry]),
        services=SimpleNamespace(async_call=AsyncMock(return_value={"output": "ok"})),
        states=SimpleNamespace(get=lambda _e: None),
    )


@pytest.mark.asyncio
async def test_launcher_mcp_tools_and_readonly() -> None:
    hass = _fake_hass()
    cfg = _resolve_mcp_config(hass)  # type: ignore[arg-type]
    assert cfg.enabled is True
    assert cfg.api_token == "launcher-tok"

    core = build_launcher_mcp_core(hass)  # type: ignore[arg-type]
    listed = await core.handle_jsonrpc(
        {"jsonrpc": "2.0", "id": 1, "method": "tools/list"}
    )
    names = {t["name"] for t in listed["result"]["tools"]}  # type: ignore[index]
    assert {
        "launcher_list_devices",
        "launcher_launch_app",
        "launcher_send_remote_key",
        "launcher_adb_command",
        "launcher_screenshot",
        "launcher_ui_tree",
        "launcher_ui_action",
        "launcher_logcat",
        "launcher_list_apps",
        "launcher_uninstall_app",
        "launcher_files_transfer",
        "launcher_debloat",
        "launcher_device_vitals",
        "launcher_phone_notifications",
        "launcher_phone_sms",
        "launcher_phone_calls",
        "launcher_phone_control",
    } <= names

    devs = await core.handle_jsonrpc(
        {
            "jsonrpc": "2.0",
            "id": 2,
            "method": "tools/call",
            "params": {"name": "launcher_list_devices"},
        }
    )
    data = json.loads(devs["result"]["content"][0]["text"])  # type: ignore[index]
    assert data["count"] == 1
    assert data["devices"][0]["name"] == "Living Room TV"

    ro_block = await core.handle_jsonrpc(
        {
            "jsonrpc": "2.0",
            "id": 3,
            "method": "tools/call",
            "params": {
                "name": "launcher_launch_app",
                "arguments": {"package": "foo.bar"},
            },
        },
        read_only=True,
    )
    assert ro_block["result"]["isError"] is True  # type: ignore[index]
    assert DOMAIN == "smarthome_launcher"


def test_mcp_core_fallback_and_v9_2_1_pin(monkeypatch: pytest.MonkeyPatch) -> None:
    """Regression for issue #2: fallback when faserf_ha_templates.mcp_core is missing and v9.2.1 pin."""
    root = Path(__file__).resolve().parent.parent
    manifest_text = (
        root / "custom_components" / "smarthome_launcher" / "manifest.json"
    ).read_text(encoding="utf-8")
    req_text = (root / "requirements_test.txt").read_text(encoding="utf-8")
    manifest_data = __import__("json").loads(manifest_text)
    whl_reqs = [
        r for r in manifest_data.get("requirements", []) if "faserf-ha-templates@" in r
    ]
    assert whl_reqs, "manifest.json must pin faserf-ha-templates wheel"
    assert whl_reqs[0] in req_text or "faserf-ha-templates" in req_text

    import custom_components.smarthome_launcher.config_flow as config_flow_mod
    import custom_components.smarthome_launcher.mcp_server as mcp_server_mod
    import custom_components.smarthome_launcher.mcp_tools as mcp_tools_mod

    monkeypatch.setitem(sys.modules, "faserf_ha_templates.mcp_core", None)
    monkeypatch.setitem(sys.modules, "faserf_ha_templates.mcp_server_base", None)
    reloaded_tools = importlib.reload(mcp_tools_mod)
    reloaded_server = importlib.reload(mcp_server_mod)
    reloaded_flow = importlib.reload(config_flow_mod)

    assert reloaded_tools.McpServerCore is not None
    assert reloaded_server.HaMcpConfig is not None
    assert reloaded_flow.SmartHomeLauncherConfigFlow is not None

    monkeypatch.undo()
    importlib.reload(mcp_tools_mod)
    importlib.reload(mcp_server_mod)
    importlib.reload(config_flow_mod)


@pytest.mark.asyncio
async def test_mcp_per_device_gating_pixel_vs_privileged() -> None:
    comp = SimpleNamespace(
        async_shell=AsyncMock(return_value={"ok": True, "output": "komodo"}),
        async_get_screenshot=AsyncMock(return_value=b"\x89PNG\r\n"),
        async_get_ui_tree=AsyncMock(return_value={"ok": True, "nodes": []}),
        async_ui_action=AsyncMock(return_value={"ok": True}),
        async_tap=AsyncMock(return_value={"ok": True}),
        async_logcat=AsyncMock(return_value={"ok": True, "output": "log"}),
        async_get_vitals=AsyncMock(return_value={"battery": 88}),
        async_phone_rpc=AsyncMock(return_value={"ok": True}),
    )

    def _entry(eid: str, name: str, priv: bool) -> SimpleNamespace:
        return SimpleNamespace(
            entry_id=eid,
            title=name,
            data={"device_id": eid, "device_name": name, "device_class": "android_mobile", CONF_MCP_ENABLED: True, CONF_MCP_API_TOKEN: "tok"},
            options={"allow_privileged_actions": priv},
            runtime_data=SimpleNamespace(hub=SimpleNamespace(companion=comp, async_send_key=AsyncMock()), ambilight=None),
        )

    e_pixel = _entry("pixel", "Pixel 10 Pro", False)
    e_virt = _entry("virtual", "Virtual Android", True)
    hass = SimpleNamespace(
        data={
            DATA_COORDINATOR_MAP: {
                "pixel": SimpleNamespace(config_entry=e_pixel, last_update_success=True, data={"online": True}),
                "virtual": SimpleNamespace(config_entry=e_virt, last_update_success=True, data={"online": True}),
            }
        },
        config_entries=SimpleNamespace(async_entries=lambda _d: [e_pixel, e_virt]),
        services=SimpleNamespace(async_call=AsyncMock(return_value={"ok": True})),
        states=SimpleNamespace(get=lambda _e: None),
    )
    core = build_launcher_mcp_core(hass)  # type: ignore[arg-type]

    async def _call(tool: str, args: dict[str, object]) -> dict[str, object]:
        res = await core.handle_jsonrpc(
            {"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": tool, "arguments": args}}
        )
        return json.loads(res["result"]["content"][0]["text"])  # type: ignore[index]

    # Pixel read-only works without approval
    assert (await _call("launcher_ui_tree", {"device": "Pixel 10 Pro"}))["ok"] is True
    assert (await _call("launcher_device_vitals", {"device": "Pixel 10 Pro"}))["ok"] is True

    # Pixel privileged/mutating blocked without telegram_approved, allowed with it
    blocked = await _call("launcher_adb_command", {"device": "Pixel 10 Pro", "command": "id"})
    assert blocked["blocked"] is True
    blocked_sms = await _call("launcher_phone_sms", {"device": "Pixel 10 Pro", "action": "send", "to": "123", "body": "hi"})
    assert blocked_sms["blocked"] is True

    assert (await _call("launcher_adb_command", {"device": "Pixel 10 Pro", "command": "id", "telegram_approved": True}))["ok"] is True
    assert (await _call("launcher_phone_sms", {"device": "Pixel 10 Pro", "action": "send", "to": "123", "body": "hi", "telegram_approved": True}))["ok"] is True

    # Virtual Android (allow_privileged_actions=True) succeeds without telegram_approved
    assert (await _call("launcher_adb_command", {"device": "Virtual Android", "command": "getprop ro.product.model"}))["ok"] is True
    assert (await _call("launcher_screenshot", {"device": "Virtual Android"}))["ok"] is True
    assert (await _call("launcher_ui_action", {"device": "Virtual Android", "action": "tap", "params": {"x": 10, "y": 20}}))["ok"] is True
    assert (await _call("launcher_logcat", {"device": "Virtual Android", "lines": 20}))["ok"] is True
