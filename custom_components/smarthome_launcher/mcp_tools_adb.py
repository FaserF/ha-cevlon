"""Full ADB-replacement MCP tools routed exclusively through Launcher Companion/MQTT."""

from __future__ import annotations

import base64
from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from .const import CONF_ALLOW_PRIVILEGED_ACTIONS

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant


def check_privileged_gate(
    coord: Any,
    action: str,
    telegram_approved: bool,
) -> dict[str, Any] | None:
    """Return a blocking dict if action lacks both device privilege option and Telegram approval."""
    entry = getattr(coord, "config_entry", None)
    opts = getattr(entry, "options", {}) or {}
    if bool(opts.get(CONF_ALLOW_PRIVILEGED_ACTIONS, False)) or bool(telegram_approved):
        return None
    name = (getattr(entry, "data", {}) or {}).get("device_name") or getattr(entry, "title", "device")
    return {
        "ok": False,
        "blocked": True,
        "device": name,
        "action": action,
        "error": "privileged_action_requires_approval",
        "hint": (
            "Enable 'allow_privileged_actions' in HA integration options for this device "
            "or pass telegram_approved=true after explicit Telegram approval."
        ),
    }


def _resolve_device_comp(
    hass: HomeAssistant,
    iter_devices: Callable[[HomeAssistant, str | None], list[tuple[str, Any]]],
    device_filter: str | None,
) -> tuple[str | None, Any | None, Any | None, dict[str, Any] | None]:
    found = iter_devices(hass, device_filter)
    if not found:
        return None, None, None, {"ok": False, "error": "device_not_found"}
    eid, coord = found[0]
    comp = getattr(coord.config_entry.runtime_data.hub, "companion", None)
    if comp is None:
        return eid, coord, None, {"ok": False, "entry_id": eid, "error": "companion_unavailable"}
    return eid, coord, comp, None


def register_adb_mcp_tools(
    core: Any,
    hass: HomeAssistant,
    iter_devices: Callable[[HomeAssistant, str | None], list[tuple[str, Any]]],
    obj_schema: Callable[..., dict[str, Any]],
) -> None:
    """Register ADB-replacement tools exclusively backed by the Launcher APK Companion."""

    @core.tool(
        "launcher_adb_command",
        "Run an ADB shell command on an Android TV, Phone, or Virtual Android exclusively via the Launcher APK on-device self-ADB/Shizuku (gated on Pixel unless telegram_approved=true).",
        obj_schema(
            {
                "device": {"type": "string"},
                "command": {"type": "string"},
                "telegram_approved": {"type": "boolean"},
            },
            ("command",),
        ),
        read_only=False,
        category="adb",
    )
    async def _adb_shell(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "launcher_adb_command", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        res = await comp.async_shell(str(args["command"]), telegram_approved=approved)
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, "transport": "launcher_companion", "response": res}

    @core.tool(
        "launcher_screenshot",
        "Capture a PNG screenshot (base64) from Virtual Android, Wohnzimmer TV, or Pixel via Launcher Companion (replaces adb screencap).",
        obj_schema({"device": {"type": "string"}, "telegram_approved": {"type": "boolean"}}),
        read_only=True,
        category="adb",
    )
    async def _screenshot(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "launcher_screenshot", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        blob = await comp.async_get_screenshot(telegram_approved=approved)
        if blob is None:
            return {"ok": False, "entry_id": eid, "error": "screenshot_unavailable"}
        return {
            "ok": True,
            "entry_id": eid,
            "transport": "launcher_companion",
            "bytes": len(blob),
            "mime_type": "image/png",
            "data_base64": base64.b64encode(blob).decode("ascii"),
        }

    @core.tool(
        "launcher_ui_tree",
        "Dump Android UI Accessibility hierarchy / uiautomator XML tree with secret redaction via Launcher Companion (read-only).",
        obj_schema({"device": {"type": "string"}, "max_nodes": {"type": "integer"}}),
        read_only=True,
        category="adb",
    )
    async def _ui_tree(args: dict[str, Any]) -> dict[str, Any]:
        eid, _coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        max_nodes = int(args.get("max_nodes", 80))
        res = await comp.async_get_ui_tree(max_nodes=max_nodes)
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}

    @core.tool(
        "launcher_ui_action",
        "Perform Android UI actions (tap, swipe, scroll, click, long_click, set_text, type, back, home) via Launcher Accessibility / self-ADB (replaces adb input).",
        obj_schema(
            {
                "device": {"type": "string"},
                "action": {"type": "string"},
                "params": {"type": "object"},
                "telegram_approved": {"type": "boolean"},
            },
            ("action",),
        ),
        read_only=False,
        category="adb",
    )
    async def _ui_action(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "launcher_ui_action", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        action = str(args["action"]).lower().strip()
        params = dict(args.get("params") or {})
        if action == "tap":
            res = await comp.async_tap(
                float(params.get("x", 0.5)),
                float(params.get("y", 0.5)),
                normalized=bool(params.get("normalized", False)),
                telegram_approved=approved,
            )
        elif action == "swipe":
            res = await comp.async_swipe(
                float(params.get("x1", 0.5)),
                float(params.get("y1", 0.75)),
                float(params.get("x2", 0.5)),
                float(params.get("y2", 0.25)),
                int(params.get("duration_ms", 260)),
                normalized=bool(params.get("normalized", False)),
                telegram_approved=approved,
            )
        else:
            res = await comp.async_ui_action(action, params, telegram_approved=approved)
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}

    @core.tool(
        "launcher_logcat",
        "Read bounded Android ADB logcat lines (with secret redaction) via Launcher Companion.",
        obj_schema(
            {
                "device": {"type": "string"},
                "lines": {"type": "integer"},
                "tag": {"type": "string"},
                "filter": {"type": "string"},
                "telegram_approved": {"type": "boolean"},
            }
        ),
        read_only=True,
        category="adb",
    )
    async def _logcat(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "launcher_logcat", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        res = await comp.async_logcat(
            lines=int(args.get("lines", 120)),
            filter_spec=str(args.get("filter") or ""),
            tag=str(args.get("tag") or ""),
            telegram_approved=approved,
        )
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}

    @core.tool(
        "launcher_list_apps",
        "List installed Android apps/packages on a Smart Home Launcher device (replaces adb pm list packages).",
        obj_schema({"device": {"type": "string"}}),
        read_only=True,
        category="apps",
    )
    async def _list_apps(args: dict[str, Any]) -> dict[str, Any]:
        eid, _coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        apps = await comp.async_get_apps()
        return {"ok": True, "entry_id": eid, "count": len(apps), "apps": apps}

    @core.tool(
        "launcher_uninstall_app",
        "Uninstall or disable an Android app package via Launcher Companion (replaces adb uninstall).",
        obj_schema(
            {
                "device": {"type": "string"},
                "package": {"type": "string"},
                "telegram_approved": {"type": "boolean"},
            },
            ("package",),
        ),
        read_only=False,
        category="apps",
    )
    async def _uninstall_app(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "launcher_uninstall_app", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        await comp.async_uninstall_app(str(args["package"]))
        return {"ok": True, "entry_id": eid, "package": str(args["package"])}

    @core.tool(
        "launcher_files_transfer",
        "List, download, upload, or delete files on an Android device via Launcher Companion (replaces adb push/pull/ls).",
        obj_schema(
            {
                "device": {"type": "string"},
                "operation": {"type": "string", "enum": ["list", "download", "upload", "delete"]},
                "path": {"type": "string"},
                "content_base64": {"type": "string"},
                "telegram_approved": {"type": "boolean"},
            },
            ("operation",),
        ),
        read_only=False,
        category="adb",
    )
    async def _files_transfer(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        op = str(args["operation"]).lower()
        path = str(args.get("path") or "")
        approved = bool(args.get("telegram_approved", False))
        if op != "list":
            blocked = check_privileged_gate(coord, f"launcher_files_transfer:{op}", approved)
            if blocked:
                return {**blocked, "entry_id": eid}
        if op == "list":
            res = await comp.async_phone_rpc("file_list", {"folder": path or "download"})
            return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}
        if op == "download":
            blob = await comp.async_download_file(path)
            return {"ok": True, "entry_id": eid, "bytes": len(blob), "content_base64": base64.b64encode(blob).decode("ascii")}
        if op == "upload":
            raw = base64.b64decode(str(args.get("content_base64") or ""))
            res = await comp.async_upload_file(path, raw)
            return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}
        res = await comp.async_phone_rpc("file_delete", {"filename": path}, telegram_approved=True)
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}

    @core.tool(
        "launcher_debloat",
        "List, apply, or undo Android TV debloat packages via Launcher Companion.",
        obj_schema(
            {
                "device": {"type": "string"},
                "action": {"type": "string", "enum": ["list", "apply", "undo"]},
                "packages": {"type": "array", "items": {"type": "string"}},
                "telegram_approved": {"type": "boolean"},
            }
        ),
        read_only=False,
        category="adb",
    )
    async def _debloat(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        action = str(args.get("action") or "list").lower()
        if action == "list":
            res = await comp.async_list_debloat()
            return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "launcher_debloat", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        pkgs = [str(p) for p in (args.get("packages") or [])]
        results = [await comp.async_debloat_package(p, undo=(action == "undo"), telegram_approved=approved) for p in pkgs]
        return {"ok": True, "entry_id": eid, "action": action, "results": results}
