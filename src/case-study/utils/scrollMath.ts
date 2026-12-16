/**
 * Pure math helpers for scroll progress, element-in-viewport travel, and parallax offsets.
 */

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes normalized document scroll progress in [0, 1].
 */
export function computeDocumentScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const maxScroll = scrollHeight - viewportHeight;
  if (maxScroll <= 0) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

/**
 * Computes normalized progress in [0, 1] as an element travels through the viewport:
 * - 0 when the element's top enters the bottom of the viewport (top === viewportHeight)
 * - 1 when the element's bottom exits the top of the viewport (bottom === 0)
 */
export function computeElementViewportProgress(
  elementTop: number,
  elementHeight: number,
  viewportHeight: number
): number {
  const totalTravel = viewportHeight + Math.max(0, elementHeight);
  if (totalTravel <= 0) return 0;
  const traveled = viewportHeight - elementTop;
  return clamp(traveled / totalTravel, 0, 1);
}

/**
 * Maps normalized progress [0, 1] centered at 0.5 to a signed parallax pixel offset
 * in [-maxOffsetPx, +maxOffsetPx].
 */
export function computeParallaxOffset(progress: number, maxOffsetPx: number): number {
  const p = clamp(progress, 0, 1);
  return (p - 0.5) * 2 * maxOffsetPx;
}

/**
 * Maps normalized progress [0, 1] to a subtle scale curve peaking at viewport center (0.5).
 */
export function computeCenterScale(
  progress: number,
  edgeScale = 0.97,
  centerScale = 1
): number {
  const p = clamp(progress, 0, 1);
  const distFromCenter = Math.abs(p - 0.5) * 2; // 0 at center, 1 at edges
  return centerScale - distFromCenter * (centerScale - edgeScale);
}
