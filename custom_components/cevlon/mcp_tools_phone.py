"""Phone MCP tools migrated from legacy mobile-link into Smart Home Launcher."""

from __future__ import annotations

from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from .mcp_tools_adb import check_privileged_gate

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant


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


def register_phone_mcp_tools(
    core: Any,
    hass: HomeAssistant,
    iter_devices: Callable[[HomeAssistant, str | None], list[tuple[str, Any]]],
    obj_schema: Callable[..., dict[str, Any]],
) -> None:
    """Register migrated Android phone vitals, SMS, notifications, calls, and control tools."""

    @core.tool(
        "launcher_device_vitals",
        "Get live Android device vitals: battery %, charging, WiFi/Tailscale, CPU/RAM, foreground app, and local ADB readiness (replaces mobile_get_status).",
        obj_schema({"device": {"type": "string"}}),
        read_only=True,
        category="phone",
    )
    async def _vitals(args: dict[str, Any]) -> dict[str, Any]:
        eid, _coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        vitals = await comp.async_get_vitals()
        phone = await comp.async_phone_rpc("telemetry", {})
        return {"ok": True, "entry_id": eid, "vitals": vitals, "telemetry": phone}

    @core.tool(
        "launcher_phone_notifications",
        "List, dismiss, or reply to Android notifications on Pixel or Virtual Android (dismiss/reply gated).",
        obj_schema(
            {
                "device": {"type": "string"},
                "action": {"type": "string", "enum": ["list", "dismiss", "reply"]},
                "key": {"type": "string"},
                "text": {"type": "string"},
                "limit": {"type": "integer"},
                "telegram_approved": {"type": "boolean"},
            }
        ),
        read_only=False,
        category="phone",
    )
    async def _notifications(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        action = str(args.get("action") or "list").lower()
        approved = bool(args.get("telegram_approved", False))
        if action == "list":
            res = await comp.async_phone_rpc("notification_list", {"limit": int(args.get("limit", 40))})
            return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}
        blocked = check_privileged_gate(coord, f"launcher_phone_notifications:{action}", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        method = "notification_reply" if action == "reply" else "notification_dismiss"
        params = {"key": str(args.get("key") or ""), "text": str(args.get("text") or "")}
        res = await comp.async_phone_rpc(method, params, telegram_approved=approved)
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}

    @core.tool(
        "launcher_phone_sms",
        "List SMS messages or send an SMS on an Android phone (sending is strictly gated by telegram_approved or allow_privileged_actions).",
        obj_schema(
            {
                "device": {"type": "string"},
                "action": {"type": "string", "enum": ["list", "send", "threads"]},
                "to": {"type": "string"},
                "body": {"type": "string"},
                "limit": {"type": "integer"},
                "telegram_approved": {"type": "boolean"},
            }
        ),
        read_only=False,
        category="phone",
    )
    async def _sms(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        action = str(args.get("action") or "list").lower()
        approved = bool(args.get("telegram_approved", False))
        if action == "send":
            blocked = check_privileged_gate(coord, "launcher_phone_sms:send", approved)
            if blocked:
                return {**blocked, "entry_id": eid}
            res = await comp.async_phone_rpc(
                "sms_send",
                {"to": str(args.get("to") or ""), "body": str(args.get("body") or "")},
                telegram_approved=True,
            )
            return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}
        method = "comms_threads" if action == "threads" else "sms_list"
        res = await comp.async_phone_rpc(method, {"limit": int(args.get("limit", 40))})
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}

    @core.tool(
        "launcher_phone_calls",
        "Read recent Android call logs or place a phone call (placing calls is strictly gated).",
        obj_schema(
            {
                "device": {"type": "string"},
                "action": {"type": "string", "enum": ["list", "call"]},
                "number": {"type": "string"},
                "limit": {"type": "integer"},
                "telegram_approved": {"type": "boolean"},
            }
        ),
        read_only=False,
        category="phone",
    )
    async def _calls(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        action = str(args.get("action") or "list").lower()
        approved = bool(args.get("telegram_approved", False))
        if action == "call":
            blocked = check_privileged_gate(coord, "launcher_phone_calls:call", approved)
            if blocked:
                return {**blocked, "entry_id": eid}
            res = await comp.async_phone_rpc(
                "place_call", {"number": str(args.get("number") or "")}, telegram_approved=True
            )
            return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}
        res = await comp.async_phone_rpc("call_log_list", {"limit": int(args.get("limit", 30))})
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}

    @core.tool(
        "launcher_phone_control",
        "Control Android phone hardware/state: ring_device, set_dnd, set_ringer, set_volume, set_torch, get_clipboard, set_clipboard.",
        obj_schema(
            {
                "device": {"type": "string"},
                "action": {
                    "type": "string",
                    "enum": [
                        "ring_device",
                        "set_dnd",
                        "set_ringer",
                        "set_volume",
                        "set_torch",
                        "get_clipboard",
                        "set_clipboard",
                    ],
                },
                "params": {"type": "object"},
                "telegram_approved": {"type": "boolean"},
            },
            ("action",),
        ),
        read_only=False,
        category="phone",
    )
    async def _phone_control(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        action = str(args["action"]).lower()
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, f"launcher_phone_control:{action}", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        res = await comp.async_phone_rpc(action, dict(args.get("params") or {}), telegram_approved=approved)
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, "result": res}
