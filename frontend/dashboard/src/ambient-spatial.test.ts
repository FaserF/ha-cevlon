import { describe, expect, it } from "vitest";
import { normalizeSpatialMode, resolveEffectiveSpatialState } from "./ambient-spatial";

describe("ambient-spatial", () => {
  it("normalizes mode aliases and defaults to subtle", () => {
    expect(normalizeSpatialMode("off")).toBe("off");
    expect(normalizeSpatialMode("NONE")).toBe("off");
    expect(normalizeSpatialMode("cinema")).toBe("cinema");
    expect(normalizeSpatialMode("cinematic")).toBe("cinema");
    expect(normalizeSpatialMode(undefined)).toBe("subtle");
    expect(normalizeSpatialMode("unknown")).toBe("subtle");
  });

  it("flattens on off and reducedMotion, and attenuates smoothly for night/dim", () => {
    expect(resolveEffectiveSpatialState({ configuredMode: "off", scenario: "ambient", dimOpacity: 0.1 })).toEqual({
      mode: "off",
      intensity: 0,
    });
    expect(
      resolveEffectiveSpatialState({ configuredMode: "subtle", scenario: "ambient", dimOpacity: 0.1, reducedMotion: true }),
    ).toEqual({ mode: "off", intensity: 0 });
    expect(resolveEffectiveSpatialState({ configuredMode: "cinema", scenario: "night-clock", dimOpacity: 0.95 })).toEqual({
      mode: "cinema",
      intensity: 0.18,
    });
    expect(
      resolveEffectiveSpatialState({
        configuredMode: "cinema",
        bridge: { mode: "cinema", nightFlat: true },
        scenario: "ambient",
        dimOpacity: 0.95,
      }),
    ).toEqual({ mode: "cinema", intensity: 0.18 });
    expect(resolveEffectiveSpatialState({ configuredMode: "cinema", scenario: "ambient", dimOpacity: 0.9 })).toEqual({
      mode: "cinema",
      intensity: 0.25,
    });
  });

  it("attenuates intensity continuously with dimFactor and honors bridge overrides", () => {
    expect(resolveEffectiveSpatialState({ configuredMode: "subtle", scenario: "ambient", dimOpacity: 0.1 })).toEqual({
      mode: "subtle",
      intensity: 0.9,
    });
    const mid = resolveEffectiveSpatialState({
      configuredMode: "subtle",
      bridge: { mode: "cinema", dimFactor: 0.7 },
      scenario: "media",
      dimOpacity: 0.1,
    });
    expect(mid.mode).toBe("cinema");
    expect(mid.intensity).toBeCloseTo(0.7, 2);
  });
});
