import { describe, expect, it } from "vitest";
import type { HassLike } from "../../types";
import { cardIconName, parseKpiPill, stripLeadingEmoji, weatherIconName } from "./ambient-icons";
import { resolveWarningDetails } from "./ambient-warning";

describe("ambient-warning", () => {
  it("selects highest severity warning across warning_1..N and formats gusts/timeframe/desc", () => {
    const hass: HassLike = {
      connected: true,
      callWS: async <T = unknown>() => ({}) as T,
      callService: async () => ({}),
      states: {
        "sensor.sample_warn": {
          entity_id: "sensor.sample_warn",
          state: "3",
          attributes: {
            warning_count: 2,
            warning_1_name: "SCHWERE STURMBÖEN",
            warning_1_level: 2,
            warning_1_start: "2027-01-01T19:00:00Z",
            warning_1_end: "2027-01-02T06:00:00Z",
            warning_1_parameters: { gusts: "75-90 [km/h]" },
            warning_2_name: "ORKANARTIGE BÖEN",
            warning_2_level: 3,
            warning_2_start: "2027-01-01T21:00:00Z",
            warning_2_end: "2027-01-02T02:00:00Z",
            warning_2_description: "Es treten orkanartige Böen bis 110 km/h auf.",
            warning_2_parameters: { gusts: "90-110 [km/h]" },
          },
        },
      },
    };
    const res = resolveWarningDetails(hass, "sensor.sample_warn", true, new Date("2027-01-01T10:00:00Z"));
    expect(res.hasWarning).toBe(true);
    expect(res.warning).toBe("ORKANARTIGE BÖEN");
    expect(res.detail?.level).toBe(3);
    expect(res.detail?.extra_count).toBe(1);
    expect(res.detail?.gusts).toBe("90–110 km/h");
    expect(res.detail?.summary_line).toContain("90–110 km/h");
    expect(res.detail?.summary_line).toContain("110 km/h");
    expect(res.detail?.accent_hex).toBe("#F87171");
  });

  it("handles idle and wrapper sensor fallbacks", () => {
    const hass: HassLike = {
      connected: true,
      callWS: async <T = unknown>() => ({}) as T,
      callService: async () => ({}),
      states: {
        "sensor.idle": { entity_id: "sensor.idle", state: "0", attributes: {} },
        "sensor.wrap": {
          entity_id: "sensor.wrap",
          state: "STURMBÖEN",
          attributes: { level: 2, description: "Böen bis 85 km/h.", warning_count: 2 },
        },
      },
    };
    expect(resolveWarningDetails(hass, "sensor.idle", true).hasWarning).toBe(false);
    const wrap = resolveWarningDetails(hass, "sensor.wrap", true);
    expect(wrap.hasWarning).toBe(true);
    expect(wrap.detail?.name).toBe("STURMBÖEN");
    expect(wrap.detail?.extra_count).toBe(1);
    expect(wrap.detail?.summary_line).toContain("85 km/h");
  });
});

describe("ambient-icons", () => {
  it("strips emojis and bare arrows from legacy KPI strings", () => {
    expect(parseKpiPill("⚡ 104 W")).toMatchObject({ kind: "energy", icon: "energy", label: "104 W" });
    expect(parseKpiPill("💡 1")).toMatchObject({ kind: "light", icon: "light", label: "1" });
    expect(parseKpiPill("🚆 → MUC: 7 min")).toMatchObject({
      kind: "transit",
      icon: "transit",
      target: "MUC",
      eta: "7 min",
      label: "MUC · 7 min",
    });
    expect(parseKpiPill("🚆 → MUC: 7 min (+5)")).toMatchObject({
      kind: "transit",
      target: "MUC",
      eta: "7 min",
      delayBadge: "+5",
      cancelled: false,
    });
    expect(parseKpiPill("🚆 MUC · 7 min · Ausfall")).toMatchObject({
      kind: "transit",
      target: "MUC",
      eta: "7 min",
      cancelled: true,
    });
    expect(stripLeadingEmoji("⚠️ WETTERWARNUNG")).toBe("WETTERWARNUNG");
  });

  it("maps weather and card icon identifiers cleanly", () => {
    expect(weatherIconName("sunny")).toBe("sun");
    expect(weatherIconName("☀️")).toBe("sun");
    expect(weatherIconName("lightning-rainy")).toBe("thunder");
    expect(weatherIconName("rainy")).toBe("rain");
    expect(cardIconName("weather_warning", "WETTERWARNUNG", "⚠️")).toBe("warning");
    expect(cardIconName("calendar", "CALENDAR", "📅")).toBe("calendar");
    expect(cardIconName("live_appliance", "LIVE TIMER", "⏱️")).toBe("timer");
  });
});
