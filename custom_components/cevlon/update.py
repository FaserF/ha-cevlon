"""Dynamic per-device Update Store entities + integration self-update."""

from __future__ import annotations

from typing import Any

from homeassistant.components.update import UpdateEntity, UpdateEntityFeature
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.restore_state import RestoreEntity

from .const import DOMAIN
from .coordinator import SmartHomeLauncherCoordinator
from .entity import SmartHomeLauncherEntity
from .exceptions import CannotConnect
from .faserf_update.system_updates import (
    compute_system_fingerprint,
    compute_system_metadata,
    count_by_source,
    format_system_version_labels,
    render_system_changelog_markdown,
)
from .models import UpdateStoreItem
from .release_notes_helper import (
    async_fetch_github_release_notes,
    extract_github_release_ref,
    is_stub_changelog,
    parse_jellyfin_target,
    strip_android_flavor_suffix,
    truncate_release_summary,
)
from .self_update_base import async_setup_self_update


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up integration self-update and dynamic Launcher Update Store entities."""
    await async_setup_self_update(hass, entry, async_add_entities)

    coordinator = entry.runtime_data.coordinator
    if coordinator is None:
        mh_coord = getattr(entry.runtime_data, "media_hub_coordinator", None)
        if mh_coord is None:
            return
        created_ext: dict[str, MediaHubExtensionUpdateEntity] = {}

        @callback
        def _sync_mh_extensions() -> None:
            ext_data = (mh_coord.data or {}).get("extensions") or {}
            items = ext_data.get("extensions") or []
            new_ext_entities: list[MediaHubExtensionUpdateEntity] = []
            for raw in items:
                ext_id = str(raw.get("id") or "").strip()
                if ext_id and ext_id not in created_ext:
                    ent = MediaHubExtensionUpdateEntity(mh_coord, ext_id)
                    created_ext[ext_id] = ent
                    new_ext_entities.append(ent)
            if new_ext_entities:
                async_add_entities(new_ext_entities)

        mh_coord.async_add_listener(_sync_mh_extensions)
        _sync_mh_extensions()
        return
    created: dict[str, SmartHomeLauncherAppUpdateEntity] = {}
    shared_registry: dict[str, SmartHomeLauncherAppUpdateEntity] = (
        hass.data.setdefault(DOMAIN, {}).setdefault("_shared_update_entities", {})
    )
    ent_reg = er.async_get(hass)
    for reg_entry in list(er.async_entries_for_config_entry(ent_reg, entry.entry_id)):
        if reg_entry.domain == "update" and "_update_jellyfin:" in reg_entry.unique_id:
            ent_reg.async_remove(reg_entry.entity_id)

    @callback
    def _sync_dynamic_updates(items: dict[str, UpdateStoreItem]) -> None:
        # Track active non-legacy Jellyfin plugin GUIDs so superseded legacy entries are dropped.
        active_jf_guids = {
            item_id.split(":plugin:", 1)[1].lower()
            for item_id in items
            if item_id.startswith("jellyfin:")
            and not item_id.startswith("jellyfin:legacy-jellyfin:")
            and ":plugin:" in item_id
        }
        new_entities: list[SmartHomeLauncherAppUpdateEntity] = []
        for item_id, item in items.items():
            if item.is_ha_origin():
                continue
            if (
                item_id.startswith("jellyfin:legacy-jellyfin:plugin:")
                and item_id.split(":plugin:", 1)[1].lower() in active_jf_guids
            ):
                continue
            if item_id in created:
                continue
            if item.is_jellyfin():
                legacy_uid = f"{coordinator.data.device_id}_update_{item_id}"
                legacy_eid = ent_reg.async_get_entity_id("update", DOMAIN, legacy_uid)
                if legacy_eid:
                    ent_reg.async_remove(legacy_eid)
                server_id, target_suffix, server_name = parse_jellyfin_target(
                    item_id, item.target_device_name
                )
                shared_uid = f"jellyfin_{server_id}_{target_suffix}"
                existing = shared_registry.get(shared_uid)
                if existing is not None and existing.coordinator is not coordinator:
                    continue
                entity = SmartHomeLauncherAppUpdateEntity(
                    coordinator,
                    item_id,
                    shared_uid=shared_uid,
                    jellyfin_server=(server_id, server_name),
                )
                shared_registry[shared_uid] = entity
            else:
                entity = SmartHomeLauncherAppUpdateEntity(coordinator, item_id)
            created[item_id] = entity
            new_entities.append(entity)
        if new_entities:
            async_add_entities(new_entities)

    coordinator.register_update_catalog_listener(_sync_dynamic_updates)
    _sync_dynamic_updates(coordinator.data.updates)


class SmartHomeLauncherAppUpdateEntity(
    SmartHomeLauncherEntity, UpdateEntity, RestoreEntity
):
    """Represents a single installed/enabled app inside the device Update Store."""

    _attr_supported_features = (
        UpdateEntityFeature.INSTALL
        | UpdateEntityFeature.PROGRESS
        | UpdateEntityFeature.RELEASE_NOTES
    )
    _sys_cache_key: tuple[Any, ...] | None = None
    _sys_cache_val: tuple[str, tuple[str, str], dict[str, Any], dict[str, int], dict[str, int]] | None = None

    def __init__(
        self,
        coordinator: SmartHomeLauncherCoordinator,
        item_id: str,
        *,
        shared_uid: str | None = None,
        jellyfin_server: tuple[str, str] | None = None,
    ) -> None:
        super().__init__(coordinator, f"update_{item_id}")
        self._item_id = item_id
        self._shared_uid = shared_uid
        if jellyfin_server is not None:
            server_id, server_name = jellyfin_server
            if shared_uid:
                self._attr_unique_id = shared_uid
            self._attr_device_info = DeviceInfo(
                identifiers={(DOMAIN, f"jellyfin_{server_id}")},
                name=server_name,
                manufacturer="Jellyfin",
                model="Jellyfin Server",
            )
        self._restored_installed: str | None = None
        self._restored_latest: str | None = None
        self._restored_attrs: dict[str, Any] = {}
        self._sys_cache_key: tuple[Any, ...] | None = None
        self._sys_cache_val: tuple[str, tuple[str, str], dict[str, Any], dict[str, int], dict[str, int]] | None = None

    async def async_will_remove_from_hass(self) -> None:
        """Release shared Jellyfin entity slot when removed."""
        if self._shared_uid and self.hass is not None:
            shared = self.hass.data.get(DOMAIN, {}).get("_shared_update_entities")
            if isinstance(shared, dict) and shared.get(self._shared_uid) is self:
                shared.pop(self._shared_uid, None)
        await super().async_will_remove_from_hass()

    def _get_system_meta(self, item: UpdateStoreItem) -> tuple[str, tuple[str, str], dict[str, Any], dict[str, int], dict[str, int]]:
        key = (item.fingerprint, item.os_name or "", len(item.updates), len(item.advisory_updates))
        if self._sys_cache_key == key and self._sys_cache_val is not None:
            return self._sys_cache_val
        fp = item.fingerprint or compute_system_fingerprint(item.updates)
        labels = format_system_version_labels(item.os_name or "", item.updates, fingerprint=fp)
        meta = compute_system_metadata(item.updates, item.advisory_updates)
        sources = count_by_source(item.updates)
        advisory_sources = count_by_source(item.advisory_updates)
        self._sys_cache_key = key
        self._sys_cache_val = (fp, labels, meta, sources, advisory_sources)
        return self._sys_cache_val

    async def async_added_to_hass(self) -> None:
        """Restore last known versions across HA restarts and device standby."""
        await super().async_added_to_hass()
        last = await self.async_get_last_state()
        if last is None:
            return
        attrs = dict(last.attributes or {})
        inst = attrs.get("installed_version")
        lat = attrs.get("latest_version")
        if isinstance(inst, str) and inst.strip():
            self._restored_installed = inst.strip()
        if isinstance(lat, str) and lat.strip():
            self._restored_latest = lat.strip()
        for key in (
            "source",
            "package_name",
            "phase",
            "status_message",
            "install_method",
            "last_error",
            "last_checked",
            "release_summary",
            "release_url",
        ):
            if key in attrs and attrs[key] is not None:
                self._restored_attrs[key] = attrs[key]

    @property
    def _item(self) -> UpdateStoreItem | None:
        return self.coordinator.data.updates.get(self._item_id)

    @property
    def available(self) -> bool:
        item = self._item
        if item is not None:
            if (
                item.last_error
                and not item.installed_version
                and not item.latest_version
                and not self._restored_installed
                and not self._restored_latest
            ):
                return False
            return True
        return (
            self._restored_installed is not None
            or self._restored_latest is not None
        )

    @property
    def name(self) -> str:
        item = self._item
        return item.name if item else self._item_id

    @property
    def _has_structured_updates(self) -> bool:
        item = self._item
        return bool(item and (item.updates or item.advisory_updates))

    @property
    def installed_version(self) -> str | None:
        item = self._item
        if item and (item.updates or item.advisory_updates):
            return self._get_system_meta(item)[1][0]
        val = item.installed_version if item else self._restored_installed
        if val and str(val).strip():
            return str(val).strip()
        return self._restored_installed

    @property
    def latest_version(self) -> str | None:
        item = self._item
        if item is None:
            return self._restored_latest or self._restored_installed
        if item.updates or item.advisory_updates:
            return self._get_system_meta(item)[1][1]
        inst = self.installed_version
        if not item.update_available:
            return inst or item.latest_version
        return item.latest_version or inst

    def version_is_newer(self, latest_version: str, installed_version: str) -> bool:
        """Ignore Android flavor/ABI suffixes when comparing release versions."""
        if self._has_structured_updates:
            return super().version_is_newer(latest_version, installed_version)
        return super().version_is_newer(
            strip_android_flavor_suffix(latest_version),
            strip_android_flavor_suffix(installed_version),
        )

    @property
    def in_progress(self) -> bool:
        item = self._item
        return bool(item and item.in_progress)

    @property
    def update_percentage(self) -> int | None:
        item = self._item
        if item is None or not item.in_progress:
            return None
        return item.progress

    @property
    def release_summary(self) -> str | None:
        item = self._item
        if item is not None:
            return truncate_release_summary(item.release_summary or item.release_notes)
        val = self._restored_attrs.get("release_summary")
        return truncate_release_summary(str(val)) if val is not None else None

    @property
    def release_url(self) -> str | None:
        item = self._item
        if item is not None:
            return item.release_url
        val = self._restored_attrs.get("release_url")
        return str(val) if val is not None else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        item = self._item
        if item is None:
            return {
                "managed_by": "cevlon",
                "store_id": self._item_id,
                "source": self._restored_attrs.get("source"),
                "provider_id": self._restored_attrs.get("provider_id"),
                "category": self._restored_attrs.get("category"),
                "category_label": self._restored_attrs.get("category_label"),
                "package_name": self._restored_attrs.get("package_name"),
                "phase": self._restored_attrs.get("phase"),
                "status_message": self._restored_attrs.get("status_message"),
                "install_method": self._restored_attrs.get("install_method"),
                "last_error": self._restored_attrs.get("last_error"),
                "last_checked": self._restored_attrs.get("last_checked"),
                "cached": True,
            }
        attrs: dict[str, Any] = {
            "managed_by": "cevlon",
            "store_id": item.item_id,
            "source": item.source,
            "provider_id": item.provider_id,
            "category": item.category,
            "category_label": item.category_label,
            "package_name": item.package_name,
            "phase": item.phase,
            "status_message": item.status_message,
            "install_method": item.install_method,
            "last_error": item.last_error,
            "last_checked": item.last_checked,
            "cached": not super().available,
        }
        if item.updates or item.advisory_updates or item.warnings:
            fp, _labels, meta, sources, advisory_sources = self._get_system_meta(item)
            attrs.update(
                {
                    "os_name": item.os_name or "",
                    "fingerprint": fp,
                    "pending_count": len(item.updates),
                    "actionable_count": len(item.updates),
                    "advisory_count": len(item.advisory_updates),
                    "major_count": meta["major_count"],
                    "reboot_required": item.reboot_required or meta["reboot_required"],
                    "confirm_required": item.confirm_required or meta["confirm_required"],
                    "sources": sources,
                    "advisory_sources": advisory_sources,
                    "warnings": list(item.warnings),
                    "updates": item.updates,
                    "advisory_updates": item.advisory_updates,
                }
            )
        return attrs

    async def async_release_notes(self) -> str | None:
        item = self._item
        if item is None:
            return None
        if item.updates or item.advisory_updates or item.warnings:
            return render_system_changelog_markdown(
                (*item.updates, *item.advisory_updates),
                warnings=item.warnings,
                os_name=item.os_name or "",
            )
        notes = item.release_notes or item.release_summary
        if is_stub_changelog(notes) and self.hass is not None:
            gh_ref = extract_github_release_ref(item.release_url, notes)
            if gh_ref is not None:
                fetched = await async_fetch_github_release_notes(
                    self.hass, gh_ref[0], gh_ref[1]
                )
                if fetched:
                    return fetched
        return notes

    async def async_install(
        self, version: str | None, backup: bool, **kwargs: Any
    ) -> None:
        companion = self.coordinator.hub.companion
        if companion is not None and companion.token:
            try:
                resp = await companion.async_install_update(self._item_id, version)
            except CannotConnect:
                resp = None
            else:
                if isinstance(resp, dict) and resp.get("ok") is False:
                    raise HomeAssistantError(
                        str(resp.get("error") or "Update install failed")
                    )
                await self.coordinator.async_request_refresh()
                return
        mqtt = getattr(self.coordinator.hub, "mqtt", None)
        if mqtt is not None and mqtt.connected:
            await mqtt.async_install_update(self._item_id)
            await self.coordinator.async_request_refresh()
            return
        raise CannotConnect("Companion or MQTT transport required to install updates")


class MediaHubExtensionUpdateEntity(UpdateEntity):
    """Represents a Media Hub extension with update check & approve/install support."""

    _attr_supported_features = UpdateEntityFeature.INSTALL

    def __init__(self, coordinator: Any, ext_id: str) -> None:
        self._coord = coordinator
        self._ext_id = ext_id
        self._attr_unique_id = (
            f"media_hub_ext_update_{coordinator.config_entry.entry_id}_{ext_id}"
        )
        self._attr_has_entity_name = True

    def _raw(self) -> dict[str, Any] | None:
        ext_data = (self._coord.data or {}).get("extensions") or {}
        for item in ext_data.get("extensions") or []:
            if str(item.get("id") or "") == self._ext_id:
                return item
        return None

    @property
    def available(self) -> bool:
        return self._coord.last_update_success and self._raw() is not None

    @property
    def name(self) -> str:
        raw = self._raw()
        label = str((raw or {}).get("name") or self._ext_id)
        return f"{label} Extension Update"

    @property
    def installed_version(self) -> str | None:
        raw = self._raw()
        return str(raw.get("version")) if raw and raw.get("version") else None

    @property
    def latest_version(self) -> str | None:
        raw = self._raw()
        if not raw:
            return None
        pend = raw.get("pending_update")
        if isinstance(pend, dict) and pend.get("version"):
            return str(pend["version"])
        return self.installed_version

    @property
    def device_info(self) -> DeviceInfo:
        return DeviceInfo(
            identifiers={(DOMAIN, self._coord.config_entry.entry_id)},
            name=self._coord.config_entry.title,
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self._coord.async_add_listener(self.async_write_ha_state))

    async def async_install(
        self, version: str | None, backup: bool, **kwargs: Any
    ) -> None:
        if self._coord.client is None:
            raise HomeAssistantError("Media Hub client unavailable")
        await self._coord.client.approve_extension_update(self._ext_id)
        await self._coord.async_request_refresh()
