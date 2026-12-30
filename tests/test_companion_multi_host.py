"""Unit tests for multi-host Companion failover and v1->v2 entry migration."""

from __future__ import annotations

import asyncio
from types import SimpleNamespace
from typing import Any, cast
from unittest.mock import MagicMock

import aiohttp
import pytest

from custom_components.cevlon import async_migrate_entry
from custom_components.cevlon.companion_endpoints import (
    build_companion_urls,
    endpoint_hostname,
    parse_hosts_input,
    resolve_entry_hosts,
)
from custom_components.cevlon.const import CONF_HOST, CONF_HOSTS, CONF_SETUP_MODE
from custom_components.cevlon.exceptions import InvalidAuth
from custom_components.cevlon.transport_companion import CompanionClient


def test_parse_resolve_and_build_urls() -> None:
    assert parse_hosts_input("198.51.100.10, 203.0.113.20\n198.51.100.10") == [
        "198.51.100.10",
        "203.0.113.20",
    ]
    assert resolve_entry_hosts({CONF_HOST: "198.51.100.10"}) == ["198.51.100.10"]
    assert resolve_entry_hosts(
        {CONF_HOST: "198.51.100.10", CONF_HOSTS: ["198.51.100.10", "203.0.113.20"]}
    ) == ["198.51.100.10", "203.0.113.20"]

    assert build_companion_urls("198.51.100.10", 8765, False, "tok") == (
        "http://198.51.100.10:8765",
        "ws://198.51.100.10:8765/ws?token=tok",
    )
    assert build_companion_urls("203.0.113.20:9000", 8765, False, "tok") == (
        "http://203.0.113.20:9000",
        "ws://203.0.113.20:9000/ws?token=tok",
    )
    assert build_companion_urls("https://cevlon.example.org/api", 8765, False, "tok") == (
        "https://cevlon.example.org/api",
        "wss://cevlon.example.org/api/ws?token=tok",
    )
    assert endpoint_hostname("https://cevlon.example.org:8443/api") == "cevlon.example.org"
    assert endpoint_hostname("203.0.113.20:9000") == "203.0.113.20"


def test_sticky_failover_and_no_failover_on_401() -> None:
    calls: list[str] = []

    class _FakeResp:
        def __init__(self, status: int, body: str) -> None:
            self.status = status
            self._body = body
            self.content_type = "application/json"

        async def text(self) -> str:
            return self._body

        async def __aenter__(self) -> _FakeResp:
            return self

        async def __aexit__(self, *args: object) -> bool:
            return False

    def _fake_request(method: str, url: str, **kwargs: Any) -> Any:
        calls.append(url)
        if "198.51.100.10" in url:
            raise aiohttp.ClientConnectorError(MagicMock(), OSError("unreachable"))
        return _FakeResp(200, '{"ok": true}')

    session = MagicMock()
    session.request = MagicMock(side_effect=_fake_request)
    client = CompanionClient(session, ["198.51.100.10", "203.0.113.20"], 8765, token="t")

    res1 = asyncio.run(client.async_get_info())
    assert res1 == {"ok": True}
    assert client.host == "203.0.113.20"
    assert calls == [
        "http://198.51.100.10:8765/api/v1/info",
        "http://203.0.113.20:8765/api/v1/info",
    ]

    # Sticky: second call hits 203.0.113.20 directly without retrying 198.51.100.10.
    calls.clear()
    res2 = asyncio.run(client.async_get_info())
    assert res2 == {"ok": True}
    assert calls == ["http://203.0.113.20:8765/api/v1/info"]

    # Auth rejection must NOT fail over.
    calls.clear()
    def _auth_fail(_m: str, u: str, **_kw: Any) -> _FakeResp:
        calls.append(u)
        return _FakeResp(401, "nope")

    session.request = MagicMock(side_effect=_auth_fail)
    with pytest.raises(InvalidAuth):
        asyncio.run(client.async_get_info())
    assert calls == ["http://203.0.113.20:8765/api/v1/info"]


def test_async_migrate_entry_v1_to_v2() -> None:
    updated: dict[str, Any] = {}
    hass = SimpleNamespace(
        config_entries=SimpleNamespace(
            async_update_entry=lambda entry, **kw: updated.update(kw)
        )
    )
    entry = SimpleNamespace(
        version=1,
        data={CONF_SETUP_MODE: "companion", CONF_HOST: "198.51.100.10", "port": 8765},
    )
    ok = asyncio.run(async_migrate_entry(cast(Any, hass), cast(Any, entry)))
    assert ok is True
    assert updated["version"] == 2
    assert updated["data"][CONF_HOSTS] == ["198.51.100.10"]
    assert CONF_HOST not in updated["data"]
