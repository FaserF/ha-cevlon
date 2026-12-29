# Configuration

Smart Home Launcher supports five setup modes from a single config flow menu:

| Mode | Use Case |
| :--- | :--- |
| **Companion (`:8765`)** | Primary mode for Smart Home Launcher on Android TV, Mobile/Tablet & Windows Desktop. Zero-copy `RefreshToken` provisioning + push WebSocket sync. |
| **Android TV Remote v2** | Stock Android TV / Google TV PIN pairing without installing the Companion app. |
| **ADB / Wireless Debugging** | Legacy TCP `:5555` or Android 11+ Wireless Debugging pairing code fallback. |
| **Media Hub Add-on / Server** | Connects to Revera Media Hub (`:8198`), replacing `FaserF/ha-revera`. |
| **Media Hub Companion (Webhook)** | Push-based playback & command relay for the Revera JS companion extension. |
| **Nintendo Switch / MQTT-only Device** | Native MQTT discovery (`cevlon/device/+/discovery`) or manual setup for Nintendo Switch CFW (`device_class: nintendo_switch`, replacing `ErSeraph/switch-assistant`). |

## Nintendo Switch (CFW via MQTT)

1. Flash/extract the Cevlon Switch release pack (`cevlon-mqtt` sysmodule `00FF000043455601`, `cevlon-audio` `00FF000043455602`, `cevlon-hud.ovl`) and pair via Zero-Touch QR in **Cevlon TV -> Settings**.
2. Home Assistant automatically discovers the console on `cevlon/device/+/discovery` using the unified `cevlon/device` MQTT prefix (or add it manually via **Nintendo Switch / MQTT-only Device**).
3. Exposed entities include battery, charging, docked, temperature, current game & Title ID, player count, screen backlight switch, brightness slider (`0–100%`), background music status, power buttons (`sleep`, `reboot`, `shutdown`, `close_game`, `toggle_ulaunch`), and `notify.*` in-game HUD popups.

Credits: [ErSeraph/switch-assistant](https://github.com/ErSeraph/switch-assistant) (MIT) and [XorTroll/uLaunch](https://github.com/XorTroll/uLaunch) (GPL-2.0).

## Options Flow

Open **Configure** on any device entry to adjust:

- **Privileged Actions (`allow_privileged_actions`)**: Default `false`. Enables `adb_command`, screenshot `camera`, APK sideload, uninstall, and debloat.
- **Parental PIN (`parent_pin`)**: Optional PIN gate protecting child-profile switches and privileged actions.
- **Sidebar Panel (`panel_enabled`)**: Show or hide the Lit 3 control panel.
- **Polling Interval (`scan_interval`)**: Fallback refresh interval (`10–300s`).
- **Audio Format (`audio_format`)**: Default stream format (`flac`, `mp3`, `pcm`) for Media Hub.
- **Ambilight Sync**: Enable mode, target `light.*` entities, segment lights, fallback light, minimum interval (`2–120s`), and darkness/media guard entities.
- **Briefing Entities**: Optional weather, precipitation, warning, energy, calendar, media player, and transit entities exposed via `get_briefing_context`.
- **MCP Server**: Opt-in `/api/smarthome_launcher/mcp` endpoint (`mcp_enabled`, `mcp_api_token`, `mcp_read_only`). See [`docs/mcp.md`](mcp.md).

## Removal

Deleting a config entry automatically revokes its provisioned Home Assistant `RefreshToken`, unregisters any Media Hub webhook, and restores Ambilight light states.
