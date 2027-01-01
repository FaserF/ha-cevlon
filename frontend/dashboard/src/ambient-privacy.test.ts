import { describe, expect, it } from "vitest";
import { isBlockedOnTv, isSensitiveFinanceText } from "./ambient-privacy";
import { buildInsightCards, type AmbientSnapshot } from "./ambient-snapshot";

describe("ambient-privacy", () => {
  it("blocks banking, finance, IBAN, and window-contact entries while keeping home KPIs", () => {
    expect(isSensitiveFinanceText("DE89 3704 0044 0532 0130 00")).toBe(true);
    expect(isSensitiveFinanceText("Sparkasse Girokonto")).toBe(true);
    expect(isSensitiveFinanceText("49,99 € abgebucht")).toBe(true);
    expect(isSensitiveFinanceText("Status", { badge: "FINANCE HUB" })).toBe(true);
    expect(isSensitiveFinanceText("91 W")).toBe(false);
    expect(isSensitiveFinanceText("MUC · 7 min")).toBe(false);

    expect(isBlockedOnTv({ title: "Fenster offen: Fenster Sensor", subtitle: "Lüftung aktiv" })).toBe(true);
    expect(isBlockedOnTv({ title: "MCP Windows Mcp Online", subtitle: "Online" })).toBe(false);
    expect(isBlockedOnTv({ title: "Oracle VM Warnhinweise (SABnzbd)", subtitle: "Speicher 44,6/190 GB frei · Idle" })).toBe(false);
  });

  it("filters blocked cards out of buildInsightCards", () => {
    const snap: AmbientSnapshot = {
      hasWarning: false,
      calendarEvents: [
        { category: "CALENDAR", icon: "📅", title: "Banktermin", subtitle: "14:00", isAllDay: false, sortMs: 1 },
        { category: "CALENDAR", icon: "📅", title: "Zahnarzt", subtitle: "16:00", isAllDay: false, sortMs: 2 },
      ],
      media: null,
      activeLights: [],
      lightsCount: 0,
      scenario: "ambient",
      isAuto: true,
      updatedAt: 0,
    };
    const cards = buildInsightCards(
      snap,
      {
        ok: true,
        insights: [
          { category: "SMART HOME ALERT", title: "Fenster offen: Küche", subtitle: "Lüftung aktiv" },
          { category: "NOTICE", title: "Trade Republic Depot", subtitle: "+2%" },
          { category: "SMART HOME ALERT", title: "Oracle VM Warnhinweise (SABnzbd)", subtitle: "Speicher 44,6/190 GB frei" },
        ],
      },
      true,
    );
    expect(cards.map((c) => c.title).sort()).toEqual(["Oracle VM Warnhinweise (SABnzbd)", "Zahnarzt"]);
  });
});
