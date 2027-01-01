import type { AmbientWarningDetail, HassLike } from "../../types";

const WEEKDAYS_DE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"] as const;
const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const IDLE_STATES = new Set(["0", "none", "off", "level 0", "unknown", "unavailable", ""]);

function parseIntSafe(raw: unknown): number {
  const num = Number(String(raw ?? "").trim());
  return Number.isFinite(num) ? Math.max(0, Math.round(num)) : 0;
}

function parseDate(raw: unknown): Date | null {
  if (!raw) return null;
  const d = raw instanceof Date ? raw : new Date(String(raw).trim());
  return Number.isNaN(d.getTime()) ? null : d;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function fmtTime(d: Date): string {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatTimeframe(startRaw: unknown, endRaw: unknown, now: Date, isDe: boolean): string {
  const start = parseDate(startRaw);
  const end = parseDate(endRaw);
  if (!start && !end) return "";
  const days = isDe ? WEEKDAYS_DE : WEEKDAYS_EN;
  if (start && end) {
    if (sameDay(start, now) && sameDay(end, now)) return `${fmtTime(start)}–${fmtTime(end)}`;
    if (sameDay(start, end)) return `${days[start.getDay()]} ${fmtTime(start)}–${fmtTime(end)}`;
    return `${days[start.getDay()]} ${fmtTime(start)}–${days[end.getDay()]} ${fmtTime(end)}`;
  }
  if (start) {
    const dayPrefix = sameDay(start, now) ? "" : `${days[start.getDay()]} `;
    return `${isDe ? "ab" : "from"} ${dayPrefix}${fmtTime(start)}`;
  }
  const dayPrefix = sameDay(end!, now) ? "" : `${days[end!.getDay()]} `;
  return `${isDe ? "bis" : "until"} ${dayPrefix}${fmtTime(end!)}`;
}

function formatGusts(params: unknown): string {
  if (!params || typeof params !== "object") return "";
  const rec = params as Record<string, unknown>;
  const raw = String(rec.gusts ?? rec.wind_gusts ?? "").trim();
  if (!raw) return "";
  const m = raw.match(/(\d+)\s*-\s*(\d+)\s*\[?\s*(km\/h|m\/s|kn)\s*\]?/i);
  if (m) return `${m[1]}–${m[2]} ${m[3]}`;
  return raw.replace(/[[\]]/g, "").trim();
}

function conciseDescription(raw: unknown, maxLen = 148): string {
  const text = String(raw ?? "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  const dot = text.indexOf(". ");
  if (dot >= 28 && dot <= maxLen) return text.slice(0, dot + 1);
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:-]+$/, "")}…`;
}

function accentForLevel(level: number): string {
  if (level >= 3) return "#F87171";
  if (level === 2) return "#FB923C";
  return "#FBBF24";
}

interface Candidate {
  name: string;
  headline: string;
  level: number;
  start: unknown;
  end: unknown;
  description: unknown;
  color: string;
  params: unknown;
}

export function resolveWarningDetails(
  hass: HassLike | undefined,
  entityId: string | undefined,
  isDe: boolean,
  now: Date = new Date()
): { warning?: string; hasWarning: boolean; detail?: AmbientWarningDetail } {
  if (!entityId || !hass?.states) return { hasWarning: false };
  const st = hass.states[entityId];
  if (!st || st.state === "unknown" || st.state === "unavailable") return { hasWarning: false };

  const attrs = (st.attributes ?? {}) as Record<string, unknown>;
  const rawCount = parseIntSafe(attrs.warning_count);
  const upper = Math.max(rawCount, 5);
  const candidates: Candidate[] = [];

  for (let i = 1; i <= upper; i++) {
    const p = `warning_${i}_`;
    const nested = attrs[`warning_${i}`];
    const nd = nested && typeof nested === "object" ? (nested as Record<string, unknown>) : {};
    const name = String(attrs[`${p}name`] ?? nd.event ?? "").trim();
    const headline = String(attrs[`${p}headline`] ?? nd.headline ?? "").trim();
    if (!name && !headline) continue;
    const levelRaw = attrs[`${p}level`] ?? nd.level;
    candidates.push({
      name: name || headline,
      headline: headline || name,
      level: parseIntSafe(levelRaw),
      start: attrs[`${p}start`] ?? nd.start_time,
      end: attrs[`${p}end`] ?? nd.end_time,
      description: attrs[`${p}description`] ?? nd.description,
      color: String(attrs[`${p}color`] ?? "").trim(),
      params: attrs[`${p}parameters`],
    });
  }

  if (candidates.length > 0) {
    candidates.sort((a, b) => {
      if (b.level !== a.level) return b.level - a.level;
      const ta = parseDate(a.start)?.getTime() ?? Number.MAX_SAFE_INTEGER;
      const tb = parseDate(b.start)?.getTime() ?? Number.MAX_SAFE_INTEGER;
      return ta - tb;
    });
    const top = candidates[0];
    const count = Math.max(candidates.length, rawCount);
    const timeframe = formatTimeframe(top.start, top.end, now, isDe);
    const gusts = formatGusts(top.params);
    const description = conciseDescription(top.description);
    const accent = accentForLevel(top.level);
    const summaryLine = [gusts, timeframe, description].filter(Boolean).join(" · ");
    return {
      warning: top.name,
      hasWarning: true,
      detail: {
        name: top.name,
        headline: top.headline,
        level: top.level,
        timeframe,
        gusts,
        description,
        color: top.color || accent,
        accent_hex: accent,
        count,
        extra_count: Math.max(0, count - 1),
        summary_line: summaryLine,
      },
    };
  }

  const raw = st.state.trim();
  if (IDLE_STATES.has(raw.toLowerCase())) return { hasWarning: false };
  const headline = String(attrs.headline ?? "").trim();
  const description = conciseDescription(attrs.description);
  let level = parseIntSafe(attrs.level);
  let name = raw;
  if (/^\d+$/.test(raw)) {
    const num = Number(raw);
    if (num <= 0) return { hasWarning: false };
    level = Math.max(level, num);
    name = headline || (isDe ? `Wetterwarnung (Stufe ${num})` : `Weather warning (Level ${num})`);
  }
  const count = Math.max(1, rawCount);
  const accent = accentForLevel(level);
  return {
    warning: name,
    hasWarning: true,
    detail: {
      name,
      headline: headline || name,
      level,
      timeframe: "",
      gusts: "",
      description,
      color: accent,
      accent_hex: accent,
      count,
      extra_count: Math.max(0, count - 1),
      summary_line: description,
    },
  };
}
