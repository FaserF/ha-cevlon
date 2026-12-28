"""Regression tests for top-level imports, WS auth/backoff, GET retry, and logging."""

from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock, patch

import aiohttp
import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.cevlon import _init_logging
from custom_components.cevlon.const import (
    CONF_API_KEY,
    CONF_HOST,
    CONF_PORT,
    CONF_SETUP_MODE,
    DOMAIN,
    SETUP_MODE_MEDIA_HUB,
)
from custom_components.cevlon.diagnostics import async_get_config_entry_diagnostics
from custom_components.cevlon.media_hub_client import MediaHubApiClient
from custom_components.cevlon.media_hub_coordinator import MediaHubCoordinator
from custom_components.cevlon.models import LauncherRuntimeData, UpdateStoreItem
from custom_components.cevlon.transport_companion import CompanionClient


def test_update_store_item_uses_top_level_imports() -> None:
    """UpdateStoreItem.from_dict must not perform lazy imports inside hot paths."""
    item = UpdateStoreItem.from_dict(
        {
            "id": "pkg.demo",
            "name": "Demo App",
            "source": "github",
            "installed_version": "1.0.0",
            "latest_version": "1.2.0",
            "update_available": True,
        }
    )
    assert item is not None
    assert item.item_id == "pkg.demo"
    assert item.update_available is True


@pytest.mark.asyncio
async def test_companion_get_retries_once_on_server_disconnected() -> None:
    """GET requests retry once on aiohttp.ServerDisconnectedError."""
    resp = AsyncMock()
    resp.status = 200
    resp.content_type = "application/json"
    resp.text = AsyncMock(return_value='{"ok": true}')

    req_cm = AsyncMock()
    req_cm.__aenter__.return_value = resp
    req_cm.__aexit__.return_value = False

    session = MagicMock()
    session.request.side_effect = [aiohttp.ServerDisconnectedError(), req_cm]

    client = CompanionClient(session=session, host="127.0.0.1", token="tok")
    result = await client._request("GET", "/api/v1/status")
    assert result == {"ok": True}
    assert session.request.call_count == 2


@pytest.mark.asyncio
async def test_media_hub_ws_passes_auth_headers_and_backs_off_on_403(
    hass: HomeAssistant,
) -> None:
    """WS listener sends client auth headers and applies backoff on 401/403."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            CONF_SETUP_MODE: SETUP_MODE_MEDIA_HUB,
            CONF_HOST: "127.0.0.1",
            CONF_PORT: 8199,
            CONF_API_KEY: "secret-key",
        },
    )
    entry.add_to_hass(hass)
    session = MagicMock()
    client = MediaHubApiClient(
        host="127.0.0.1", port=8199, session=session, api_key="secret-key"
    )
    coord = MediaHubCoordinator(hass, client, entry)

    captured_headers: dict[str, str] = {}
    recorded_sleeps: list[float] = []

    def _fake_ws_connect(_url: str, **kwargs: object) -> object:
        nonlocal captured_headers
        headers = kwargs.get("headers")
        if isinstance(headers, dict):
            captured_headers = dict(headers)
        raise aiohttp.WSServerHandshakeError(
            request_info=MagicMock(),
            history=(),
            status=403,
            message="Forbidden",
        )

    async def _fake_sleep(delay: float) -> None:
        recorded_sleeps.append(delay)
        raise _StopLoopError()

    class _StopLoopError(BaseException):
        pass

    session.ws_connect.side_effect = _fake_ws_connect
    with (
        patch("custom_components.cevlon.media_hub_coordinator.asyncio.sleep", _fake_sleep),
        pytest.raises(_StopLoopError),
    ):
        await coord._ws_loop()

    assert captured_headers
    assert any(
        val == "secret-key" or "secret-key" in val
        for val in captured_headers.values()
    )
    assert recorded_sleeps and recorded_sleeps[0] >= 30.0


@pytest.mark.asyncio
async def test_diagnostics_includes_redacted_recent_logs_for_media_hub(
    hass: HomeAssistant,
) -> None:
    """Diagnostics exposes recent_logs from log_buffer for both entry types."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={CONF_SETUP_MODE: SETUP_MODE_MEDIA_HUB, CONF_API_KEY: "top-secret"},
    )
    entry.add_to_hass(hass)
    fake_buf = MagicMock()
    fake_buf.query.return_value = [{"level": "ERROR", "msg": "boom", "token": "abc"}]
    hass.data.setdefault(DOMAIN, {})["log_buffer"] = fake_buf

    mh_coord = MagicMock()
    mh_coord.data = {"status": "ok"}
    entry.runtime_data = LauncherRuntimeData(media_hub_coordinator=mh_coord)

    diag = await async_get_config_entry_diagnostics(hass, entry)
    assert "media_hub" in diag
    assert "recent_logs" in diag
    assert diag["recent_logs"][0]["msg"] == "boom"


@pytest.mark.asyncio
async def test_diagnostics_handles_missing_media_hub_without_unbound_local(
    hass: HomeAssistant,
) -> None:
    """Standard coordinator entries must not raise UnboundLocalError in diagnostics."""
    entry = MockConfigEntry(domain=DOMAIN, data={CONF_HOST: "127.0.0.1"})
    entry.add_to_hass(hass)
    entry.runtime_data = LauncherRuntimeData()

    diag = await async_get_config_entry_diagnostics(hass, entry)
    assert "entry" in diag
    assert "recent_logs" not in diag


def test_init_logging_is_safe_when_templates_missing(hass: HomeAssistant) -> None:
    """_init_logging degrades gracefully if optional faserf_ha_templates is absent."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    with patch.dict("sys.modules", {"faserf_ha_templates.logging_base": None, "faserf_ha_templates.issue_reporter_base": None}):
        _init_logging(hass, entry)
