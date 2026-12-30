"""Helpers for full release notes, GitHub tag URLs, and Jellyfin device grouping."""

from __future__ import annotations

import logging
import re
import time
from typing import Any
from urllib.parse import quote

from aiohttp import ClientError, ClientTimeout
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

_GH_RAW_MANIFEST_RE = re.compile(
    r"^https?://raw\.githubusercontent\.com/([^/]+/[^/]+)/", re.IGNORECASE
)
_GH_TAG_URL_RE = re.compile(
    r"https?://github\.com/([A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+)/releases/tag/([^\s)\]'\"<>]+)",
    re.IGNORECASE,
)
_STUB_CHANGELOG_RE = re.compile(
    r"see\s+(?:the\s+)?full\s+changelog|full\s+changelog\s+at|changelog\s+at\s+\[?github|^\s*see\s+https?://\S+\s*$|see\s+(?:the\s+)?releases?\b",
    re.IGNORECASE,
)
_ONLY_URL_RE = re.compile(r"^\s*[-*]?\s*https?://\S+\s*$")
_ANDROID_FLAVOR_SUFFIX_RE = re.compile(
    r"-(?:full|minimal|foss|play|arm64(?:-v8a)?|armeabi-v7a|x86_64|universal|release|debug)$",
    re.IGNORECASE,
)

_CACHE_TTL_OK_SEC = 3600.0
_CACHE_TTL_ERR_SEC = 300.0
_GH_TIMEOUT_SEC = 8.0


def extract_github_release_ref(
    release_url: str | None, release_notes: str | None = None
) -> tuple[str, str] | None:
    """Return ``(owner/repo, tag)`` from release URL or notes, preferring the longest tag."""
    candidates: list[tuple[str, str]] = []
    for source in (release_url or "", release_notes or ""):
        for match in _GH_TAG_URL_RE.finditer(source):
            repo = match.group(1)
            tag = match.group(2).rstrip(".,;:")
            if repo and tag:
                candidates.append((repo, tag))
    if not candidates:
        return None
    primary_repo = candidates[0][0].lower()
    same_repo = [c for c in candidates if c[0].lower() == primary_repo]
    return max(same_repo, key=lambda c: len(c[1]))


def normalize_release_url(
    url: str | None, release_notes: str | None = None
) -> str | None:
    """Rewrite raw manifest URLs and prefer more specific GitHub tag URLs from notes."""
    cleaned = url.strip() if isinstance(url, str) else ""
    if cleaned.lower().endswith("/manifest.json"):
        if match := _GH_RAW_MANIFEST_RE.match(cleaned):
            cleaned = f"https://github.com/{match.group(1)}/releases"
        else:
            cleaned = cleaned.rsplit("/", 1)[0]

    best_ref = extract_github_release_ref(cleaned or None, release_notes)
    if best_ref is not None:
        best_url = f"https://github.com/{best_ref[0]}/releases/tag/{best_ref[1]}"
        if not cleaned:
            return best_url
        cur_match = _GH_TAG_URL_RE.search(cleaned)
        if (
            cur_match
            and cur_match.group(1).lower() == best_ref[0].lower()
            and best_ref[1].startswith(cur_match.group(2).rstrip(".,;:"))
            and len(best_ref[1]) > len(cur_match.group(2).rstrip(".,;:"))
        ):
            return best_url

    return cleaned or None


def is_stub_changelog(notes: str | None) -> bool:
    """Return True when release notes are missing or only link out to GitHub."""
    if not notes:
        return True
    stripped = notes.strip()
    if not stripped:
        return True
    if len(stripped) >= 240:
        return False
    return bool(_STUB_CHANGELOG_RE.search(stripped) or _ONLY_URL_RE.match(stripped))


def strip_android_flavor_suffix(version: str) -> str:
    """Strip trailing Android flavor/ABI suffix when the base version contains a digit."""
    cleaned = version.strip()
    base = _ANDROID_FLAVOR_SUFFIX_RE.sub("", cleaned)
    if base != cleaned and any(ch.isdigit() for ch in base):
        return base
    return cleaned


def truncate_release_summary(text: str | None, max_len: int = 255) -> str | None:
    """Return a clean summary preview bounded to ``max_len`` characters."""
    if not text:
        return None
    cleaned = text.strip()
    if not cleaned:
        return None
    if len(cleaned) <= max_len:
        return cleaned
    return f"{cleaned[: max_len - 1].rstrip()}…"


def parse_jellyfin_target(
    item_id: str, target_device_name: str | None = None
) -> tuple[str, str, str]:
    """Return ``(server_id, target_suffix, server_name)`` for a Jellyfin update item."""
    raw = item_id.strip()
    parts = raw.split(":", 2)
    if len(parts) >= 3 and parts[0].lower() == "jellyfin":
        server_id = parts[1].strip().lower() or "primary"
        target_suffix = parts[2].strip().lower().replace(":", "_")
    elif len(parts) == 2 and parts[0].lower() == "jellyfin":
        server_id = "primary"
        target_suffix = parts[1].strip().lower().replace(":", "_")
    else:
        server_id = "primary"
        target_suffix = raw.lower().replace(":", "_")

    if server_id == "legacy-jellyfin":
        server_id = "primary"
    server_name = (target_device_name or "").strip() or "Jellyfin"
    return server_id, target_suffix, server_name


async def async_fetch_github_release_notes(
    hass: HomeAssistant, owner_repo: str, tag: str
) -> str | None:
    """Fetch and cache GitHub release markdown body for ``owner_repo`` at ``tag``."""
    cache: dict[tuple[str, str], tuple[float, str | None]] = hass.data.setdefault(
        DOMAIN, {}
    ).setdefault("_gh_release_notes_cache", {})
    key = (owner_repo.lower(), tag)
    now = time.monotonic()
    cached = cache.get(key)
    if cached is not None and now < cached[0]:
        return cached[1]

    safe_tag = quote(tag, safe="/-_.+")
    api_url = f"https://api.github.com/repos/{owner_repo}/releases/tags/{safe_tag}"
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "ha-cevlon",
    }
    try:
        session = async_get_clientsession(hass)
        async with session.get(
            api_url,
            headers=headers,
            timeout=ClientTimeout(total=_GH_TIMEOUT_SEC),
        ) as resp:
            if resp.status != 200:
                _LOGGER.debug(
                    "GitHub release notes fetch returned %s for %s@%s",
                    resp.status,
                    owner_repo,
                    tag,
                )
                cache[key] = (now + _CACHE_TTL_ERR_SEC, None)
                return None
            payload: Any = await resp.json()
    except (ClientError, TimeoutError, ValueError) as err:
        _LOGGER.debug(
            "GitHub release notes fetch failed for %s@%s: %s",
            owner_repo,
            tag,
            err,
        )
        cache[key] = (now + _CACHE_TTL_ERR_SEC, None)
        return None

    body = payload.get("body") if isinstance(payload, dict) else None
    cleaned = body.strip() if isinstance(body, str) and body.strip() else None
    ttl = _CACHE_TTL_OK_SEC if cleaned else _CACHE_TTL_ERR_SEC
    cache[key] = (now + ttl, cleaned)
    return cleaned
