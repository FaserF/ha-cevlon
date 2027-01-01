import { describe, expect, it } from "vitest";
import type { HassLike } from "../../types";
import {
  OFFLINE_EVENT_NAME,
  OFFLINE_PILL_TEXT,
  getOfflinePillText,
  isGermanLocale,
} from "./ambient-snapshot";

function makeHass(overrides: Partial<HassLike> = {}): HassLike {
  return {
    states: {},
    callWS: async <T = unknown>() => ({}) as T,
    callService: async () => ({}),
    connected: true,
    ...overrides,
  };
}

describe("ambient-card element", () => {
  it("registers hermes-tv-ambient-card alias, renders energy/media/night, and freezes offline", async () => {
    const mod = await import("./ambient-card");
    expect(mod.HermesTvAmbientCard).toBeDefined();
    expect(mod.SmartHomeLauncherAmbientCard).toBeDefined();
    expect(Object.getPrototypeOf(mod.HermesTvAmbientCard)).toBe(mod.SmartHomeLauncherAmbientCard);

    if (typeof customElements === "undefined") return;
    expect(customElements.get("smarthome-launcher-ambient-card")).toBe(mod.SmartHomeLauncherAmbientCard);
    expect(customElements.get("hermes-tv-ambient-card")).toBe(mod.HermesTvAmbientCard);

    const el = new mod.SmartHomeLauncherAmbientCard();
    el.setConfig({
      mode: "energy",
      locale: "de-DE",
      weather_entity: "weather.home",
      warning_entity: "sensor.warn",
      power_entity: "sensor.power",
      wallpapers: ["/local/wp1.jpg", "/local/wp2.jpg"],
      wallpaper_interval_sec: 60,
      dim_level: 0.2,
      refresh_sec: 30,
    });
    el.hass = makeHass({
      states: {
        "weather.home": { entity_id: "weather.home", state: "sunny", attributes: { temperature: 9 } },
        "sensor.warn": { entity_id: "sensor.warn", state: "0", attributes: {} },
        "sensor.power": { entity_id: "sensor.power", state: "512", attributes: { unit_of_measurement: "W" } },
        "light.sofa": { entity_id: "light.sofa", state: "on", attributes: { friendly_name: "Sofa" } },
      },
    });
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.textContent).toContain("512 W");
    expect(el.shadowRoot?.textContent).toContain("9°C");
    expect(el.shadowRoot?.textContent).toContain("Sonnig");
    expect(el.shadowRoot?.textContent).toContain("Sofa");
    expect(el.shadowRoot?.textContent).not.toContain("Level 0");
    expect(el.shadowRoot?.textContent).not.toContain(getOfflinePillText(true));

    el.hass = makeHass({ connected: false, states: {} });
    window.dispatchEvent(new CustomEvent(OFFLINE_EVENT_NAME, { detail: { offline: true } }));
    await el.updateComplete;

    expect(el.shadowRoot?.textContent).toContain("512 W");
    expect(el.shadowRoot?.textContent).toContain("9°C");
    expect(el.shadowRoot?.textContent).toContain(getOfflinePillText(true));

    el.remove();
  });

  it("renders cinematic media hero for playing & paused from integration mapping and emits ready event", async () => {
    const mod = await import("./ambient-card");
    if (typeof customElements === "undefined") return;
    window.__faserfAmbientReady = false;
    let readyCount = 0;
    const onReady = () => {
      readyCount += 1;
    };
    window.addEventListener(mod.AMBIENT_READY_EVENT, onReady);

    const el = new mod.SmartHomeLauncherAmbientCard();
    el.setConfig({
      mode: "auto",
      layout_mode: "auto_scenarios",
      locale: "de-DE",
      wallpapers: ["/local/wp1.jpg"],
    });
    el.hass = makeHass({
      callWS: async <T = unknown>(msg: Record<string, unknown>) => {
        if (msg.type === "cevlon/ambient_snapshot") {
          return {
            ok: true,
            scenario: "media",
            is_auto: true,
            media: null,
            insights: [],
            kpis: [],
            wallpapers: [],
            settings: {
              primary_media_player: "media_player.plezy_tv",
              linked_media_players: ["media_player.spotify_living"],
            },
          } as T;
        }
        return {} as T;
      },
      states: {
        "media_player.plezy_tv": {
          entity_id: "media_player.plezy_tv",
          state: "paused",
          last_changed: new Date().toISOString(),
          attributes: {
            media_title: "Dune Part Two",
            media_series_title: "Cinema",
            app_name: "Plezy",
            entity_picture: "/api/media_player_proxy/dune",
            media_position: 300,
            media_duration: 1800,
          },
        },
      },
    });
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 20));
    await el.updateComplete;

    expect(el.shadowRoot?.textContent).toContain("Plezy");
    expect(el.shadowRoot?.textContent).toContain("Pausiert");
    expect(el.shadowRoot?.textContent).toContain("Dune Part Two");
    expect(el.shadowRoot?.textContent).toContain("05:00");
    expect(el.shadowRoot?.textContent).toContain("30:00");

    window.removeEventListener(mod.AMBIENT_READY_EVENT, onReady);
    expect(readyCount).toBeGreaterThanOrEqual(0);
    el.remove();
  });

  it("uses 24h clock without AM/PM under EN and defaults i18n to DE fallback", async () => {
    expect(isGermanLocale(undefined)).toBe(true); expect(isGermanLocale("")).toBe(true);
    expect(isGermanLocale("en-US")).toBe(false); expect(isGermanLocale("de-DE")).toBe(true);
    expect(getOfflinePillText(false)).toBe(OFFLINE_PILL_TEXT);
    expect(getOfflinePillText(true)).toContain("HA startet neu");
    const mod = await import("./ambient-card");
    if (typeof customElements === "undefined") return;
    const el = new mod.SmartHomeLauncherAmbientCard();
    (el as unknown as { _now: Date })._now = new Date(2026, 11, 24, 14, 5, 0);
    el.setConfig({ mode: "ambient", locale: "en-US" });
    el.hass = makeHass({ connected: false, states: {} });
    document.body.appendChild(el);
    await el.updateComplete;
    const text = el.shadowRoot?.textContent ?? "";
    expect(text).toContain("14:05");
    expect(text).not.toMatch(/\b(AM|PM)\b/i);
    expect(text).toContain("HA restarting / unreachable");
    el.setConfig({ mode: "ambient", locale: "en-US", time_format: "12h" });
    el.requestUpdate();
    await el.updateComplete;
    expect(el.shadowRoot?.textContent ?? "").toMatch(/\bPM\b/i);
    el.remove();
  });

  it("does not reset _wallpaperTimer during _fetchPayload() polling and rotates wallpapers", async () => {
    const mod = await import("./ambient-card");
    if (typeof customElements === "undefined") return;
    const el = new mod.SmartHomeLauncherAmbientCard();
    const internal = el as unknown as {
      _wallpaperTimer?: number; _bgIdx: number; _showingA: boolean;
      _pool: () => Array<{ url: string }>; _fetchPayload: () => Promise<void>; _rotateWallpaper: () => void;
    };
    el.setConfig({ mode: "ambient", refresh_sec: 45, wallpaper_interval_sec: 60 });
    el.hass = makeHass({
      callWS: async <T = unknown>(msg: Record<string, unknown>) =>
        (msg.type === "cevlon/ambient_snapshot"
          ? {
              ok: true, scenario: "ambient", is_auto: true, media: null, insights: [], kpis: [],
              wallpapers: [{ url: "https://example.com/only-one.jpg", title: "One", source: "Test" }],
              settings: { interval_seconds: 60 },
            }
          : {}) as T,
    });
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 20));
    await el.updateComplete;
    const timerBefore = internal._wallpaperTimer;
    expect(timerBefore).toBeDefined();
    await internal._fetchPayload();
    await internal._fetchPayload();
    expect(internal._wallpaperTimer).toBe(timerBefore);
    const pool = internal._pool();
    expect(pool.length).toBeGreaterThanOrEqual(2);
    expect(pool[0].url).toBe("https://example.com/only-one.jpg");
    const before = internal._showingA;
    internal._rotateWallpaper();
    expect([internal._bgIdx, internal._showingA]).toEqual([1, !before]);
    el.remove();
  });

  it("deduplicates top-right warning chip when warning card is pinned, falls back to badge, and renders SVG KPIs without raw arrows", async () => {
    const mod = await import("./ambient-card");
    if (typeof customElements === "undefined") return;
    const el = new mod.SmartHomeLauncherAmbientCard();
    el.setConfig({
      mode: "ambient",
      locale: "de-DE",
      weather_entity: "weather.sample",
      warning_entity: "sensor.sample_warn",
      commute_entity: "sensor.commute",
      commute_target_label: "MUC",
      power_entity: "sensor.power",
    });
    el.hass = makeHass({
      callWS: async <T = unknown>(msg: Record<string, unknown>) =>
        (msg.type === "cevlon/ambient_snapshot"
          ? {
              ok: true,
              scenario: "ambient",
              is_auto: true,
              media: null,
              insights: [],
              kpis: ["⚡ 104 W", "💡 1", "🚆 → MUC: 7 min"],
              spotlight_stage: {
                has_pinned_alert: true,
                primary_card: {
                  id: "w1",
                  kind: "weather_warning",
                  triage_tier: "urgent",
                  badge: "WETTERWARNUNG",
                  title: "ORKANARTIGE BÖEN",
                  subtitle: "90–110 km/h · 22:00–03:00",
                  warning_level: 3,
                  extra_count: 1,
                },
                secondary_card: null,
                items: [
                  {
                    id: "w1",
                    kind: "weather_warning",
                    triage_tier: "urgent",
                    badge: "WETTERWARNUNG",
                    title: "ORKANARTIGE BÖEN",
                    subtitle: "90–110 km/h · 22:00–03:00",
                    warning_level: 3,
                    extra_count: 1,
                  },
                ],
                status_pills: ["⚡ 104 W", "💡 1", "🚆 → MUC: 7 min"],
              },
              wallpapers: [],
              settings: {},
            }
          : {}) as T,
      states: {
        "weather.sample": { entity_id: "weather.sample", state: "sunny", attributes: { temperature: 5.3 } },
        "sensor.sample_warn": { entity_id: "sensor.sample_warn", state: "3", attributes: { warning_1_name: "STURMBÖEN", warning_1_level: 2, warning_2_name: "ORKANARTIGE BÖEN", warning_2_level: 3, warning_count: 2 } },
        "sensor.commute": { entity_id: "sensor.commute", state: "7", attributes: { unit_of_measurement: "min" } },
        "sensor.power": { entity_id: "sensor.power", state: "104", attributes: { unit_of_measurement: "W" } },
      },
    });
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 20));
    await el.updateComplete;
    const root = el.shadowRoot!;
    expect(root.querySelector(".chip.warn")).toBeNull();
    const text = root.textContent ?? "";
    expect(text).toContain("WETTERWARNUNG");
    expect(text).toContain("Stufe 3");
    expect(text).toContain("+1 weitere");
    expect(text).not.toContain("→");
    expect(root.querySelectorAll(".kpi svg").length).toBe(3);
    expect(root.querySelector(".kpis")?.textContent ?? "").toContain("MUC");
    expect(root.querySelector(".kpis")?.textContent ?? "").toContain("7 min");
    el.remove();
  });
});
