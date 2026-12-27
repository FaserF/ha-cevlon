"""HTTP views for the SSoT Ambient Snapshot API."""

from __future__ import annotations

from aiohttp import web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from .const import DOMAIN


class AmbientSnapshotView(HomeAssistantView):
    """Authenticated REST endpoint GET /api/smarthome_launcher/ambient_snapshot."""

    url = f"/api/{DOMAIN}/ambient_snapshot"
    name = f"api:{DOMAIN}:ambient_snapshot"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        from .ambient_api import async_build_ambient_snapshot

        hass: HomeAssistant = request.app["hass"]
        snapshot = await async_build_ambient_snapshot(
            hass,
            device_id=request.query.get("device_id") or None,
            entry_id=request.query.get("entry_id") or None,
            mode_override=request.query.get("mode") or None,
        )
        return self.json(snapshot)


class WallpaperCurrentView(HomeAssistantView):
    """Authenticated REST endpoint GET /api/smarthome_launcher/wallpaper."""

    url = f"/api/{DOMAIN}/wallpaper"
    name = f"api:{DOMAIN}:wallpaper"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        from .ambient_api import async_build_ambient_snapshot

        hass: HomeAssistant = request.app["hass"]
        snapshot = await async_build_ambient_snapshot(
            hass,
            device_id=request.query.get("device_id") or None,
            entry_id=request.query.get("entry_id") or None,
        )
        wallpapers = snapshot.get("wallpapers") or []
        if request.query.get("format") == "redirect":
            target = next(
                (
                    w["url"]
                    for w in wallpapers
                    if w.get("media_type") != "video" and w.get("url")
                ),
                None,
            ) or (wallpapers[0]["url"] if wallpapers else None)
            if target:
                raise web.HTTPFound(location=target)
            return web.Response(status=404, text="No wallpaper available")
        return self.json(
            {
                "ok": True,
                "current": wallpapers[0] if wallpapers else None,
                "wallpapers": wallpapers,
                "config": snapshot.get("wallpaper_config") or {},
            }
        )
