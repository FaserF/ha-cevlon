"""Autonomous Virtual Android & CI E2E QA MCP tools for Cevlon."""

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


def register_qa_mcp_tools(
    core: Any,
    hass: HomeAssistant,
    iter_devices: Callable[[HomeAssistant, str | None], list[tuple[str, Any]]],
    obj_schema: Callable[..., dict[str, Any]],
) -> None:
    """Register autonomous QA & CI E2E tools backed by Cevlon Companion ``/api/v1/qa/*``."""

    @core.tool(
        "cevlon_wait_for_node",
        "QA/E2E: Poll Android UI tree until a selector (text, desc, or res_id) matches or timeout expires.",
        obj_schema(
            {
                "device": {"type": "string"},
                "selector_key": {"type": "string", "enum": ["text", "desc", "res_id"]},
                "selector_value": {"type": "string"},
                "timeout_ms": {"type": "integer"},
                "interval_ms": {"type": "integer"},
            },
            ("selector_value",),
        ),
        read_only=True,
        category="qa",
    )
    async def _wait_for_node(args: dict[str, Any]) -> dict[str, Any]:
        eid, _coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        res = await comp.async_wait_for_node(
            str(args["selector_value"]),
            selector_key=str(args.get("selector_key") or "text"),
            timeout_ms=int(args.get("timeout_ms", 5000)),
            interval_ms=int(args.get("interval_ms", 250)),
        )
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, **res}

    @core.tool(
        "cevlon_crash_check",
        "QA/E2E: Inspect Android crashes/ANRs/dropbox and fatal error logcat (optionally clear logcat).",
        obj_schema(
            {
                "device": {"type": "string"},
                "clear_logcat": {"type": "boolean"},
                "telegram_approved": {"type": "boolean"},
            }
        ),
        read_only=False,
        category="qa",
    )
    async def _crash_check(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "cevlon_crash_check", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        res = await comp.async_crash_check(
            clear_logcat=bool(args.get("clear_logcat", False)),
            telegram_approved=approved,
        )
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, **res}

    @core.tool(
        "cevlon_launch_intent",
        "QA/E2E: Launch an Android component, action, or deep-link URI via am start -W and return TotalTime ms.",
        obj_schema(
            {
                "device": {"type": "string"},
                "component": {"type": "string"},
                "action": {"type": "string"},
                "uri": {"type": "string"},
                "package": {"type": "string"},
                "telegram_approved": {"type": "boolean"},
            }
        ),
        read_only=False,
        category="qa",
    )
    async def _launch_intent(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "cevlon_launch_intent", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        res = await comp.async_launch_intent(
            component=str(args.get("component") or ""),
            action=str(args.get("action") or ""),
            uri=str(args.get("uri") or ""),
            package=str(args.get("package") or ""),
            telegram_approved=approved,
        )
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, **res}

    @core.tool(
        "cevlon_app_reset",
        "QA/E2E: Reset app data via pm clear (refuses protected system and launcher packages).",
        obj_schema(
            {
                "device": {"type": "string"},
                "package": {"type": "string"},
                "telegram_approved": {"type": "boolean"},
            },
            ("package",),
        ),
        read_only=False,
        category="qa",
    )
    async def _app_reset(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "cevlon_app_reset", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        res = await comp.async_app_reset(str(args["package"]), telegram_approved=approved)
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, **res}

    @core.tool(
        "cevlon_app_permissions",
        "QA/E2E: Grant or revoke Android runtime permissions or appops allow/deny.",
        obj_schema(
            {
                "device": {"type": "string"},
                "action": {"type": "string", "enum": ["grant", "revoke", "appops_allow", "appops_deny"]},
                "package": {"type": "string"},
                "permission": {"type": "string"},
                "telegram_approved": {"type": "boolean"},
            },
            ("action", "package", "permission"),
        ),
        read_only=False,
        category="qa",
    )
    async def _app_permissions(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "cevlon_app_permissions", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        res = await comp.async_app_permissions(
            str(args["action"]),
            str(args["package"]),
            str(args["permission"]),
            telegram_approved=approved,
        )
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, **res}

    @core.tool(
        "cevlon_screen_record",
        "QA/E2E: Capture a bounded MP4 screen recording or multi-frame PNG burst from Virtual Android / TV.",
        obj_schema(
            {
                "device": {"type": "string"},
                "mode": {"type": "string", "enum": ["burst", "mp4"]},
                "seconds": {"type": "integer"},
                "frames": {"type": "integer"},
                "interval_ms": {"type": "integer"},
                "telegram_approved": {"type": "boolean"},
            }
        ),
        read_only=False,
        category="qa",
    )
    async def _screen_record(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "cevlon_screen_record", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        res = await comp.async_screen_record(
            mode=str(args.get("mode") or "burst"),
            seconds=int(args.get("seconds", 5)),
            frames=int(args.get("frames", 3)),
            interval_ms=int(args.get("interval_ms", 500)),
            telegram_approved=approved,
        )
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, **res}

    @core.tool(
        "cevlon_perf_profile",
        "QA/E2E: Collect meminfo PSS MB, gfxinfo janky frames %, and device vitals for a package.",
        obj_schema(
            {
                "device": {"type": "string"},
                "package": {"type": "string"},
                "telegram_approved": {"type": "boolean"},
            }
        ),
        read_only=True,
        category="qa",
    )
    async def _perf_profile(args: dict[str, Any]) -> dict[str, Any]:
        eid, coord, comp, err = _resolve_device_comp(hass, iter_devices, args.get("device"))
        if err:
            return err
        approved = bool(args.get("telegram_approved", False))
        blocked = check_privileged_gate(coord, "cevlon_perf_profile", approved)
        if blocked:
            return {**blocked, "entry_id": eid}
        res = await comp.async_perf_profile(
            str(args.get("package") or ""), telegram_approved=approved
        )
        return {"ok": bool(res.get("ok", True)), "entry_id": eid, **res}
