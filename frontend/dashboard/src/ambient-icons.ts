import { type TemplateResult, svg } from "lit";

export type AmbientIconName =
  | "energy"
  | "light"
  | "transit"
  | "media"
  | "warning"
  | "calendar"
  | "news"
  | "timer"
  | "camera"
  | "bot"
  | "check"
  | "bell"
  | "droplet"
  | "sparkles"
  | "sun"
  | "moon"
  | "cloud-sun"
  | "cloud"
  | "fog"
  | "rain"
  | "pouring"
  | "snow"
  | "thunder"
  | "wind"
  | "arrow-right";

export type KpiPillKind =
  | "energy"
  | "light"
  | "transit"
  | "media"
  | "bot"
  | "check"
  | "timer"
  | "default";

export interface ParsedKpiPill {
  kind: KpiPillKind;
  icon: AmbientIconName;
  label: string;
  target?: string;
  eta?: string;
  delayBadge?: string;
  cancelled?: boolean;
}

const PATHS: Record<AmbientIconName, TemplateResult> = {
  energy: svg`<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />`,
  light: svg`<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" />`,
  transit: svg`<rect width="16" height="16" x="4" y="3" rx="2" /><path d="M4 11h16" /><path d="M12 3v8" /><path d="m8 19-2 3" /><path d="m18 22-2-3" /><circle cx="8" cy="15" r=".7" /><circle cx="16" cy="15" r=".7" />`,
  media: svg`<path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />`,
  warning: svg`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" />`,
  calendar: svg`<path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" />`,
  news: svg`<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" /><path d="M18 14h-8" /><path d="M15 18h-5" /><path d="M10 6h8v4h-8V6Z" />`,
  timer: svg`<line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" />`,
  camera: svg`<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" /><circle cx="12" cy="13" r="3" />`,
  bot: svg`<path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" />`,
  check: svg`<circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />`,
  bell: svg`<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />`,
  droplet: svg`<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z" />`,
  sparkles: svg`<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />`,
  sun: svg`<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />`,
  moon: svg`<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />`,
  "cloud-sun": svg`<path d="M12 2v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="M20 12h2" /><path d="m19.07 4.93-1.41 1.41" /><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" /><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />`,
  cloud: svg`<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />`,
  fog: svg`<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M16 17H7" /><path d="M17 21H9" />`,
  rain: svg`<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M16 14v6" /><path d="M8 14v6" /><path d="M12 16v6" />`,
  pouring: svg`<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="m9.2 22 3-7" /><path d="m9 13-3 7" /><path d="m17 13-3 7" />`,
  snow: svg`<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M8 15h.01" /><path d="M8 19h.01" /><path d="M12 17h.01" /><path d="M12 21h.01" /><path d="M16 15h.01" /><path d="M16 19h.01" />`,
  thunder: svg`<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" /><path d="m13 12-3 5h4l-3 5" />`,
  wind: svg`<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" /><path d="M9.6 4.6A2 2 0 1 1 11 8H2" /><path d="M12.6 19.4A2 2 0 1 0 14 16H2" />`,
  "arrow-right": svg`<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />`,
};

export function renderIcon(name: AmbientIconName, extraClass = ""): TemplateResult {
  const cls = extraClass ? `ico ico-${name} ${extraClass}` : `ico ico-${name}`;
  return svg`<svg class=${cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;
}

export function weatherIconName(conditionOrEmoji?: string | null): AmbientIconName {
  const s = (conditionOrEmoji ?? "").trim().toLowerCase();
  if (!s) return "cloud-sun";
  if (s.includes("clear-night") || s.includes("🌙")) return "moon";
  if (s.includes("lightning") || s.includes("thunder") || s.includes("⛈")) return "thunder";
  if (s.includes("pouring") || s.includes("heavy rain")) return "pouring";
  if (s.includes("snow") || s.includes("hail") || s.includes("sleet") || s.includes("🌨")) return "snow";
  if (s.includes("rain") || s.includes("🌧")) return "rain";
  if (s.includes("fog") || s.includes("mist") || s.includes("🌫")) return "fog";
  if (s.includes("wind") || s.includes("💨")) return "wind";
  if (s.includes("partly") || s.includes("⛅") || s.includes("🌤")) return "cloud-sun";
  if (s.includes("cloud") || s.includes("☁")) return "cloud";
  if (s.includes("sun") || s.includes("clear") || s.includes("☀")) return "sun";
  return "cloud-sun";
}

export function cardIconName(kind?: string, category?: string, iconHint?: string): AmbientIconName {
  const k = (kind ?? "").toLowerCase();
  const c = (category ?? "").toLowerCase();
  const h = (iconHint ?? "").trim().toLowerCase();
  if (h && h in PATHS) return h as AmbientIconName;
  if (k === "camera_alert" || h === "📷") return "camera";
  if (k === "weather_warning" || c.includes("warn") || c.includes("wetter") || c.includes("alert") || h.includes("⚠")) return "warning";
  if (k === "live_appliance" || c.includes("timer") || c.includes("küche") || h.includes("⏱")) return "timer";
  if (k === "calendar" || c.includes("calendar") || c.includes("termin") || h === "📅") return "calendar";
  if (k === "news" || c.includes("news") || h === "📰") return "news";
  if (k === "commute" || c.includes("commute") || c.includes("transit") || h === "🚆") return "transit";
  if (h === "🤖") return "bot";
  if (h === "🔔") return "bell";
  if (h === "🎵" || h === "🎬") return "media";
  if (h === "⚡") return "energy";
  if (h === "💡") return "light";
  return "sparkles";
}

const LEADING_EMOJI_RE = /^(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]+)\s*/u;

export function stripLeadingEmoji(raw: string): string {
  return raw.replace(LEADING_EMOJI_RE, "").trim();
}

export function parseKpiPill(raw: string): ParsedKpiPill {
  const text = (raw ?? "").trim();
  let kind: KpiPillKind = "default";
  let icon: AmbientIconName = "sparkles";

  if (text.startsWith("⚡")) { kind = "energy"; icon = "energy"; }
  else if (text.startsWith("💡")) { kind = "light"; icon = "light"; }
  else if (text.startsWith("🚆") || text.startsWith("→")) { kind = "transit"; icon = "transit"; }
  else if (text.startsWith("🎵") || text.startsWith("🎬")) { kind = "media"; icon = "media"; }
  else if (text.startsWith("🤖")) { kind = "bot"; icon = "bot"; }
  else if (text.startsWith("✅")) { kind = "check"; icon = "check"; }
  else if (text.startsWith("⏱") || text.startsWith("🍳")) { kind = "timer"; icon = "timer"; }

  const cleaned = stripLeadingEmoji(text).replace(/^→\s*/, "").trim();

  if (kind === "default") {
    if (/^\d+(?:[.,]\d+)?\s*(?:W|kW)$/i.test(cleaned)) { kind = "energy"; icon = "energy"; }
    else if (/\b(?:licht|lichter|light|lights)\b/i.test(cleaned)) { kind = "light"; icon = "light"; }
    else if (/\b(?:min|ausfall|cancelled)\b/i.test(cleaned) && (cleaned.includes(":") || cleaned.includes("·"))) {
      kind = "transit"; icon = "transit";
    } else if (/^AGY\b/i.test(cleaned)) { kind = "check"; icon = "check"; }
  }

  if (kind === "transit") {
    const cancelled = /\b(?:ausfall|cancelled)\b/i.test(cleaned);
    const delayMatch = cleaned.match(/\(\+(\d+)\)/);
    const delayBadge = delayMatch ? `+${delayMatch[1]}` : undefined;
    const withoutBadges = cleaned
      .replace(/\s*\(\+\d+\)/, "")
      .replace(/\s*·\s*(?:Ausfall|Cancelled)/i, "")
      .trim();
    const parts = withoutBadges.split(/\s*(?:·|:)\s*/).map((p) => p.trim()).filter(Boolean);
    if (parts.length >= 2) {
      return {
        kind,
        icon,
        label: `${parts[0]} · ${parts.slice(1).join(" · ")}`,
        target: parts[0],
        eta: parts.slice(1).join(" · "),
        delayBadge,
        cancelled,
      };
    }
    return { kind, icon, label: withoutBadges, delayBadge, cancelled };
  }

  return { kind, icon, label: cleaned || text };
}
