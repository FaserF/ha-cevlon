<!-- readme:header-start -->
<!-- ha-marketplace:exclude-start -->
<p align="center">
  <img src="https://opengraph.githubassets.com/1/FaserF/ha-smarthome-launcher" alt="Smart Home Launcher Banner" width="100%">
</p>
<!-- ha-marketplace:exclude-end -->

# Smart Home Launcher

<!-- ha-marketplace:exclude-start -->
[![CI](https://img.shields.io/github/actions/workflow/status/FaserF/ha-cevlon/ci.yml?label=CI&style=flat-square)](https://github.com/FaserF/ha-cevlon/actions/workflows/ci.yml)
[![Downloads](https://img.shields.io/github/downloads/FaserF/ha-smarthome-launcher/latest/smarthome_launcher.zip?label=Downloads&style=flat-square)](https://github.com/FaserF/ha-smarthome-launcher/releases)
[![GitHub Release](https://img.shields.io/github/v/release/FaserF/ha-smarthome-launcher?style=flat-square)](https://github.com/FaserF/ha-smarthome-launcher/releases)
[![License](https://img.shields.io/github/license/FaserF/ha-smarthome-launcher?style=flat-square)](LICENSE)
[![Home Assistant Marketplace](https://img.shields.io/badge/HA-Marketplace-blue?style=flat-square)](https://my.home-assistant.io/redirect/marketplace_repository/?repository=FaserF/ha-smarthome-launcher&category=integration)
[![Add to Home Assistant](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=smarthome_launcher)
[![Documentation](https://img.shields.io/badge/docs-Documentation-blue?style=flat-square)](https://faserf.github.io/ha-smarthome-launcher/)
<!-- ha-marketplace:exclude-end -->

Native Home Assistant integration for Smart Home Launcher & Revera Media Hub — replacing Android TV ADB, Remote & ha-revera.

## 🧭 Quick Links

[📖 Docs](https://faserf.github.io/ha-smarthome-launcher/) · [✨ Features](#-features) · [📦 Installation](#-installation) · [🐛 Issues](https://github.com/FaserF/ha-smarthome-launcher/issues) · [🏠 All HA Projects](https://faserf.github.io/hassio-addons/store/) · [🤝 Contributing](#-contributing) · [❤️ Support](#-support-this-project) · [📄 License](#-license)
<!-- readme:header-end -->

<!-- readme:docs-start -->
## 📖 Website, Live Demo & Documentation

> Explore the documentation at **[https://faserf.github.io/ha-smarthome-launcher/](https://faserf.github.io/ha-smarthome-launcher/)** — configuration guides, usage examples, and troubleshooting.

[📦 Installation](https://faserf.github.io/ha-smarthome-launcher/installation/) · [⚙️ Configuration](https://faserf.github.io/ha-smarthome-launcher/configuration/) · [🛠️ Troubleshooting](https://faserf.github.io/ha-smarthome-launcher/troubleshooting/) · [🧪 Development](https://faserf.github.io/ha-smarthome-launcher/development/) · [🛡️ Security](https://faserf.github.io/ha-smarthome-launcher/security/) · [📄 Mcp](https://faserf.github.io/ha-smarthome-launcher/mcp/) · [📄 Media Hub](https://faserf.github.io/ha-smarthome-launcher/media-hub/)
<!-- readme:docs-end -->

<!-- readme:custom-start -->
## ✨ Features

- **Replaces `androidtv` (ADB) & `androidtv_remote`**: Hybrid local-push transport (`Companion :8765` → `androidtvremote2` → `ADB TCP / Wireless Debugging`) with zero external `:5555` contention when Companion is active.
- **Dynamic Update Store (`update.*`)**: Exposes every installed/enabled updater on each device (built-in catalog, Morphe apps, custom sources, Windows Desktop `.exe`) with live progress and release notes. Automatically filters out mirrored `ha_fleet` updates to prevent loops.
- **Zero-Copy Auth & Bidirectional Sync**: One-step Config Flow PIN pairing provisions a scoped HA `RefreshToken` (auto-revoked on entry removal) and exposes `smarthome_launcher/*` HA WebSocket APIs (plus `flick_tv/*` compatibility aliases).
- **Native Ambilight & Wallpaper Sync**: Processes palette/segment frames over WebSocket, fires `smarthome_launcher_wallpaper_sync`, and drives configured `light.*` targets with darkness/media guards and lossless state restore.
- **Built-in Media Hub & Companion (replaces `FaserF/ha-revera`)**: Full HTTP/WS API client, webhook companion relay, `media_source` browser, 9 entities (`media_player`, 3 `sensor`, `binary_sensor`, `switch`, 2 `select`, `number`), and 6 services. Plugin management has moved to **SmartHome Launcher Store** (`faserf-app://store` · [Official Plugins Repository](https://github.com/FaserF/smarthome-launcher/tree/main/plugins)); legacy `revera_extensions/index.json` stays hosted here for compatibility.
- **Generic Ambient Kiosk & Remote Cards + Lit 3 Panel**: Ships `smarthome-launcher-ambient-card`, `smarthome-launcher-remote-card`, and a full sidebar control panel.
- **Opt-In MCP Server**: Exposes `/api/smarthome_launcher/mcp` (`mcp_enabled`, `mcp_api_token`, `mcp_read_only`) powered by centralized `faserf-ha-templates`.
- **Nintendo Switch (CFW) via MQTT**: Auto-discovers consoles on `cevlon/device/+/discovery` (`device_class: nintendo_switch`, replacing `ErSeraph/switch-assistant`) with battery, dock, current game, player count, temperature, screen/brightness, background music, sleep/reboot/shutdown/close-game/uLaunch-toggle controls, and HUD popup notifications (`notify.*`).
- **Security by Default**: Raw `adb_command`, screenshot `camera`, APK sideload, uninstall, and package debloat require explicit per-device opt-in (`allow_privileged_actions`).
<!-- readme:custom-end -->

<!-- readme:install-start -->
<!-- ha-marketplace:exclude-start -->
## 📦 Installation

### Home Assistant Marketplace (fka HACS) (Recommended)

1. Open **Home Assistant Marketplace** (or **HACS**) in Home Assistant.
2. Search for **ha-smarthome-launcher** (or add `https://github.com/FaserF/ha-smarthome-launcher` as a custom repository).
3. Download the integration and restart Home Assistant.
4. Add the integration via **Settings → Devices & Services → Add Integration** (`smarthome_launcher`).

> 💡 **Browse all FaserF Home Assistant integrations & add-ons:** [https://faserf.github.io/hassio-addons/store/](https://faserf.github.io/hassio-addons/store/)

<!-- ha-marketplace:exclude-end -->
<!-- readme:install-end -->

<!-- readme:ecosystem-start -->
## 🌐 FaserF Ecosystem

This integration works together with these FaserF Home Assistant companions (browse all in the **[Unified HA Store](https://faserf.github.io/hassio-addons/store/)**):

| Companion | Type | Links |
| :--- | :--- | :--- |
| **ha-rclone-backup** — Rclone Backup integration | HA Integration | [Docs](https://faserf.github.io/ha-rclone-backup/) · [Store](https://faserf.github.io/hassio-addons/store/ha-rclone-backup/) |

[Store Listing](https://faserf.github.io/hassio-addons/store/ha-smarthome-launcher/) · [Browse All HA Apps & Integrations](https://faserf.github.io/hassio-addons/store/) · [Optional: HA Sentinel Docs](https://faserf.github.io/ha-sentinel/)
<!-- readme:ecosystem-end -->

<!-- readme:support-start -->
## ❤️ Support This Project

> I maintain this project in my **free time** — bug hunting, new features, and testing on real hardware. Every donation helps keep open-source projects independent and 100% free.

<div align="center">

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor%20on-GitHub-%23EA4AAA?style=for-the-badge&logo=github-sponsors&logoColor=white)](https://github.com/sponsors/FaserF)&nbsp;&nbsp;
[![PayPal](https://img.shields.io/badge/Donate%20via-PayPal-%2300457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/FaserF)

</div>

More sponsorship options: [https://github.com/sponsors/FaserF](https://github.com/sponsors/FaserF)
<!-- readme:support-end -->

<!-- readme:footer-start -->
## 🤝 Contributing

Contributions, issues, and feature requests are welcome via the [issues page](https://github.com/FaserF/ha-smarthome-launcher/issues).

## 🙏 Credits & Attribution

- **[ErSeraph/switch-assistant](https://github.com/ErSeraph/switch-assistant)** (MIT License, Copyright (c) 2026 ErSeraph) — Inspiration for Nintendo Switch Atmosphere MQTT telemetry & in-game notification overlay.
- **[XorTroll/uLaunch](https://github.com/XorTroll/uLaunch)** (GPL-2.0) — Optional Nintendo Switch HOME Menu replacement & theme integration.

## 📄 License

Distributed under the [GPL-3.0 License](LICENSE).
<!-- readme:footer-end -->
