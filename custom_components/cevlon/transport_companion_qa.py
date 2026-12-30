"""Autonomous QA & CI E2E Companion HTTP helpers for Cevlon."""

from __future__ import annotations

from typing import Any


class CompanionQaMixin:
    """Mixin adding ``/api/v1/qa/*`` HTTP methods to ``TvCompanionClient``."""

    _req_dict: Any

    async def async_wait_for_node(
        self,
        selector_value: str,
        *,
        selector_key: str = "text",
        timeout_ms: int = 5000,
        interval_ms: int = 250,
    ) -> dict[str, Any]:
        return await self._req_dict(
            "POST",
            "/api/v1/qa/wait_for_node",
            json_body={
                "selector_key": selector_key,
                "selector_value": selector_value,
                "timeout_ms": max(500, min(int(timeout_ms), 30000)),
                "interval_ms": max(100, min(int(interval_ms), 2000)),
            },
            timeout=max(10.0, timeout_ms / 1000.0 + 5.0),
        )

    async def async_crash_check(
        self, *, clear_logcat: bool = False, telegram_approved: bool = False
    ) -> dict[str, Any]:
        return await self._req_dict(
            "POST",
            "/api/v1/qa/crash_check",
            json_body={"clear_logcat": bool(clear_logcat)},
            timeout=20,
            telegram_approved=telegram_approved,
        )

    async def async_launch_intent(
        self,
        *,
        component: str = "",
        action: str = "",
        uri: str = "",
        package: str = "",
        telegram_approved: bool = False,
    ) -> dict[str, Any]:
        return await self._req_dict(
            "POST",
            "/api/v1/qa/launch_intent",
            json_body={
                "component": component,
                "action": action,
                "uri": uri,
                "package": package,
            },
            timeout=20,
            telegram_approved=telegram_approved,
        )

    async def async_app_reset(
        self, package: str, *, telegram_approved: bool = False
    ) -> dict[str, Any]:
        return await self._req_dict(
            "POST",
            "/api/v1/qa/app_reset",
            json_body={"package": package},
            timeout=20,
            telegram_approved=telegram_approved,
        )

    async def async_app_permissions(
        self,
        action: str,
        package: str,
        permission: str,
        *,
        telegram_approved: bool = False,
    ) -> dict[str, Any]:
        return await self._req_dict(
            "POST",
            "/api/v1/qa/app_permissions",
            json_body={"action": action, "package": package, "permission": permission},
            timeout=20,
            telegram_approved=telegram_approved,
        )

    async def async_screen_record(
        self,
        *,
        mode: str = "burst",
        seconds: int = 5,
        frames: int = 3,
        interval_ms: int = 500,
        telegram_approved: bool = False,
    ) -> dict[str, Any]:
        return await self._req_dict(
            "POST",
            "/api/v1/qa/screen_record",
            json_body={
                "mode": mode,
                "seconds": max(1, min(int(seconds), 15)),
                "frames": max(2, min(int(frames), 6)),
                "interval_ms": max(250, min(int(interval_ms), 2000)),
            },
            timeout=max(25.0, float(seconds) + 15.0),
            telegram_approved=telegram_approved,
        )

    async def async_perf_profile(
        self, package: str = "", *, telegram_approved: bool = False
    ) -> dict[str, Any]:
        return await self._req_dict(
            "POST",
            "/api/v1/qa/perf_profile",
            json_body={"package": package},
            timeout=20,
            telegram_approved=telegram_approved,
        )

    # --- TCL TV native controls & mesh helpers ---

    async def async_get_tcl_state(self) -> dict[str, Any]:
        return await self._req_dict("GET", "/api/v1/tv/tcl/state")

    async def async_set_tcl_audio_only(self, enabled: bool | None = None) -> dict[str, Any]:
        body: dict[str, Any] = {} if enabled is None else {"enabled": bool(enabled)}
        return await self._req_dict("POST", "/api/v1/tv/tcl/audio_only", json_body=body)

    async def async_set_tcl_audio_output(self, output: str) -> dict[str, Any]:
        return await self._req_dict("POST", "/api/v1/tv/tcl/audio_output", json_body={"output": str(output)})

    async def async_open_tcl_settings(self, section: str = "main") -> dict[str, Any]:
        return await self._req_dict("POST", "/api/v1/tv/tcl/settings", json_body={"section": str(section)})

    async def async_get_tcl_audit(self) -> dict[str, Any]:
        return await self._req_dict("GET", "/api/v1/tv/tcl/audit")

    async def async_apply_tcl_optimization(self, item_id: str = "all") -> dict[str, Any]:
        return await self._req_dict("POST", "/api/v1/tv/tcl/optimize", json_body={"id": str(item_id)})

    async def async_mesh_activity(self) -> dict[str, Any]:
        return await self._req_dict("GET", "/api/v1/mesh/activity")

    async def async_mesh_connect_command(self, command: dict[str, Any]) -> dict[str, Any]:
        return await self._req_dict("POST", "/api/v1/mesh/connect", json_body=command)

    async def async_mesh_handoff(self, envelope: dict[str, Any]) -> dict[str, Any]:
        return await self._req_dict("POST", "/api/v1/mesh/handoff", json_body=envelope)

    async def async_mesh_file_drop(self, payload: dict[str, Any]) -> dict[str, Any]:
        return await self._req_dict("POST", "/api/v1/mesh/file", json_body=payload, timeout=30)

    async def async_install_update(self, item_id: str, version: str | None = None) -> dict[str, Any]:
        return await self._req_dict("POST", "/api/v1/updates/install", json_body={"id": item_id, **({"version": version} if version else {})}, timeout=60)

    async def async_list_debloat(self) -> dict[str, Any]: return await self._req_dict("GET", "/api/v1/debloat")
    async def async_debloat_package(self, package_name: str, *, undo: bool = False, telegram_approved: bool = False) -> dict[str, Any]: return await self._req_dict("POST", "/api/v1/debloat/undo" if undo else "/api/v1/debloat/apply", json_body={"packages": [package_name]}, telegram_approved=telegram_approved)
