"""Native TCL TV service registrations for Cevlon."""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

import voluptuous as vol
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
)
from homeassistant.helpers import config_validation as cv


def async_register_tcl_services(
    hass: HomeAssistant,
    reg: Callable[..., None],
    base: dict[Any, Any],
    resolve_coordinator: Callable[[HomeAssistant, str | None], Any],
    require_companion: Callable[[Any, str], Any],
) -> None:
    """Register native TCL TV audio, settings, audit, and optimize services."""

    async def _handle_tcl_audio_only(call: ServiceCall) -> ServiceResponse:
        coord = resolve_coordinator(hass, call.data.get("entry_id"))
        comp = require_companion(coord, "tcl_audio_only")
        enabled = call.data.get("enabled")
        res = await comp.async_set_tcl_audio_only(None if enabled is None else bool(enabled))
        await coord.async_request_refresh()
        return res

    async def _handle_tcl_audio_output(call: ServiceCall) -> ServiceResponse:
        coord = resolve_coordinator(hass, call.data.get("entry_id"))
        comp = require_companion(coord, "tcl_audio_output")
        res = await comp.async_set_tcl_audio_output(str(call.data["output"]))
        await coord.async_request_refresh()
        return res

    async def _handle_open_tcl_settings(call: ServiceCall) -> ServiceResponse:
        coord = resolve_coordinator(hass, call.data.get("entry_id"))
        comp = require_companion(coord, "open_tcl_settings")
        return await comp.async_open_tcl_settings(str(call.data.get("section", "main")))

    async def _handle_tcl_audit(call: ServiceCall) -> ServiceResponse:
        coord = resolve_coordinator(hass, call.data.get("entry_id"))
        comp = require_companion(coord, "tcl_audit")
        return await comp.async_get_tcl_audit()

    async def _handle_tcl_optimize(call: ServiceCall) -> ServiceResponse:
        coord = resolve_coordinator(hass, call.data.get("entry_id"))
        comp = require_companion(coord, "tcl_optimize")
        return await comp.async_apply_tcl_optimization(str(call.data.get("id", "all")))

    reg(
        "tcl_audio_only",
        _handle_tcl_audio_only,
        {**base, vol.Optional("enabled"): cv.boolean},
        supports_response=SupportsResponse.OPTIONAL,
    )
    reg(
        "tcl_audio_output",
        _handle_tcl_audio_output,
        {**base, vol.Required("output"): cv.string},
        supports_response=SupportsResponse.OPTIONAL,
    )
    reg(
        "open_tcl_settings",
        _handle_open_tcl_settings,
        {**base, vol.Optional("section", default="main"): cv.string},
        supports_response=SupportsResponse.OPTIONAL,
    )
    reg("tcl_audit", _handle_tcl_audit, base, supports_response=SupportsResponse.OPTIONAL)
    reg(
        "tcl_optimize",
        _handle_tcl_optimize,
        {**base, vol.Optional("id", default="all"): cv.string},
        supports_response=SupportsResponse.OPTIONAL,
    )

    async def _handle_refresh_hdmi(call: ServiceCall) -> ServiceResponse:
        coord = resolve_coordinator(hass, call.data.get("entry_id"))
        comp = require_companion(coord, "refresh_hdmi")
        output = await comp.async_adb_command("dumpsys tv_input")
        await coord.async_request_refresh()
        return {"ok": True, "source": "dumpsys tv_input", "output": str(output)[:4000]}

    async def _handle_rebuild_sources(call: ServiceCall) -> ServiceResponse:
        coord = resolve_coordinator(hass, call.data.get("entry_id"))
        comp = require_companion(coord, "rebuild_sources")
        if hasattr(coord, "data") and hasattr(coord.data, "hdmi_inputs"):
            coord.data.hdmi_inputs = []
        output = await comp.async_adb_command("dumpsys tv_input")
        await coord.async_request_refresh()
        return {"ok": True, "rebuilt": True, "output": str(output)[:4000]}

    async def _handle_remove_hdmi_inputs(call: ServiceCall) -> dict[str, Any]:
        coord = resolve_coordinator(hass, call.data.get("entry_id"))
        inputs = [str(i).strip() for i in call.data.get("inputs", []) if str(i).strip()]
        removed: list[str] = []
        if hasattr(coord, "data") and hasattr(coord.data, "hdmi_inputs"):
            existing = list(coord.data.hdmi_inputs or [])
            lowered = {i.lower() for i in inputs}
            kept = []
            for item in existing:
                label = str(item.get("name") or item.get("id") or item).lower() if isinstance(item, dict) else str(item).lower()
                if label in lowered:
                    removed.append(label)
                else:
                    kept.append(item)
            coord.data.hdmi_inputs = kept
        await coord.async_request_refresh()
        return {"ok": True, "requested": list(inputs), "removed": list(removed)}

    reg(
        "refresh_hdmi",
        _handle_refresh_hdmi,
        base,
        supports_response=SupportsResponse.OPTIONAL,
    )
    reg(
        "rebuild_sources",
        _handle_rebuild_sources,
        base,
        supports_response=SupportsResponse.OPTIONAL,
    )
    reg(
        "remove_hdmi_inputs",
        _handle_remove_hdmi_inputs,
        {**base, vol.Required("inputs"): vol.All(cv.ensure_list, [cv.string])},
        supports_response=SupportsResponse.OPTIONAL,
    )
