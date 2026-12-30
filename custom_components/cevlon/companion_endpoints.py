"""Multi-host endpoint parsing and URL helpers for Cevlon Companion."""

from __future__ import annotations

from collections.abc import Mapping, Sequence
from typing import Any
from urllib.parse import urlsplit, urlunsplit

from .const import CONF_HOST, CONF_HOSTS


def parse_hosts_input(raw: str | Sequence[str] | None) -> list[str]:
    """Parse comma/newline-separated string or sequence into deduplicated endpoints."""
    if raw is None:
        return []
    candidates: list[str]
    if isinstance(raw, str):
        candidates = raw.replace("\n", ",").split(",")
    else:
        candidates = []
        for item in raw:
            if isinstance(item, str):
                candidates.extend(item.replace("\n", ",").split(","))
    result: list[str] = []
    seen: set[str] = set()
    for part in candidates:
        cleaned = part.strip()
        if not cleaned:
            continue
        key = cleaned.lower()
        if key not in seen:
            seen.add(key)
            result.append(cleaned)
    return result


def resolve_entry_hosts(data: Mapping[str, Any]) -> list[str]:
    """Resolve configured Companion endpoints, migrating legacy ``CONF_HOST``."""
    hosts = parse_hosts_input(data.get(CONF_HOSTS))
    if hosts:
        return hosts
    return parse_hosts_input(data.get(CONF_HOST))


def endpoint_hostname(endpoint: str) -> str:
    """Extract the bare hostname/IP from a bare host, ``host:port``, or URL."""
    cleaned = endpoint.strip()
    if "://" in cleaned:
        parsed = urlsplit(cleaned)
        return parsed.hostname or cleaned
    if cleaned.startswith("[") and "]" in cleaned:
        return cleaned[1 : cleaned.index("]")]
    if cleaned.count(":") == 1:
        return cleaned.rsplit(":", 1)[0].strip()
    return cleaned


def build_companion_urls(
    endpoint: str,
    default_port: int,
    default_tls: bool,
    token: str | None = None,
) -> tuple[str, str]:
    """Build ``(base_http_url, ws_url)`` for a bare host, ``host:port``, or full URL."""
    cleaned = endpoint.strip().rstrip("/")
    if cleaned.startswith(("http://", "https://")):
        parsed = urlsplit(cleaned)
        scheme = parsed.scheme.lower()
        netloc = parsed.netloc
        path = parsed.path.rstrip("/")
        base_url = urlunsplit((scheme, netloc, path, "", ""))
        ws_scheme = "wss" if scheme == "https" else "ws"
        token_q = f"?token={token}" if token else ""
        ws_url = urlunsplit((ws_scheme, netloc, f"{path}/ws", token_q.lstrip("?"), ""))
        return base_url, ws_url

    scheme = "https" if default_tls else "http"
    ws_scheme = "wss" if default_tls else "ws"
    if cleaned.startswith("[") and "]" in cleaned:
        after = cleaned[cleaned.index("]") + 1 :]
        netloc = cleaned if after.startswith(":") else f"{cleaned}:{default_port}"
    elif cleaned.count(":") == 1:
        netloc = cleaned
    else:
        netloc = f"{cleaned}:{default_port}"
    token_q = f"?token={token}" if token else ""
    return f"{scheme}://{netloc}", f"{ws_scheme}://{netloc}/ws{token_q}"
