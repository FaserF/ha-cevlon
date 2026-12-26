import type { AmbientWallpaper } from "../../types";

export const DEFAULT_LIVE_TIMEOUT_MINUTES = 15;

export function isVideoWallpaper(wp?: AmbientWallpaper): boolean {
  if (!wp) return false;
  if (wp.media_type === "video") return true;
  const clean = wp.url.toLowerCase().split("?")[0];
  return clean.endsWith(".mp4") || clean.endsWith(".webm");
}

export function isLiveVideoAllowed(
  wp: AmbientWallpaper | undefined,
  liveTypeEnabled: boolean,
  liveTimedOut: boolean,
  failedUrls: ReadonlySet<string>,
  documentHidden: boolean
): boolean {
  if (!wp || !liveTypeEnabled || liveTimedOut || documentHidden) return false;
  if (!isVideoWallpaper(wp)) return false;
  return !failedUrls.has(wp.url);
}

export function staticOnlyPool(pool: AmbientWallpaper[]): AmbientWallpaper[] {
  const statics = pool.filter((w) => !isVideoWallpaper(w));
  return statics.length ? statics : pool;
}

/**
 * Darker energy-saving idle dim curve:
 * - Night clock: 0.72
 * - Deep idle (>= 10 min): smoothly ramps up to max(baseDim, 0.58) -> up to 0.75
 * - Normal idle: respects configured baseDim (default 0.35..0.58)
 */
export function computeIdleDimOpacity(
  baseDim: number,
  elapsedMinutes: number,
  isNight: boolean,
  hostControlsDim = false
): number {
  const clampedBase = Math.min(0.95, Math.max(0.08, baseDim));
  if (hostControlsDim) return clampedBase;
  if (isNight) return Math.max(clampedBase, 0.62);
  if (elapsedMinutes < 10) return clampedBase;
  const rampTarget = Math.max(clampedBase, 0.58);
  const progress = Math.min(1, (elapsedMinutes - 10) / 20);
  return Number((clampedBase + (rampTarget - clampedBase) * progress).toFixed(2));
}
