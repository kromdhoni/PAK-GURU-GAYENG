/**
 * Duration helpers shared by Root.tsx when computing composition lengths.
 * These preserve the historical formulas used across all 16 data-driven
 * compositions, including the named +12 frame tail.
 */

/** Historical +12 frame tail appended to scene-based durations. */
export const SCENE_TAIL_FRAMES = 12;

/** Convert a total duration in milliseconds to whole frames (rounded up). */
export const durationFromTotalMs = (
  totalDurationMs: number,
  fps: number
): number => Math.ceil((totalDurationMs / 1000) * fps);

/**
 * Sum per-scene frames (each rounded), subtract transition overlaps between
 * consecutive scenes, and add the historical tail.
 */
export const durationFromScenesWithTransitions = (
  scenes: ReadonlyArray<{ durationMs: number }>,
  transitionFrames: number,
  fps: number
): number =>
  scenes.reduce((sum, s) => sum + Math.round((s.durationMs / 1000) * fps), 0) -
  (scenes.length - 1) * transitionFrames +
  SCENE_TAIL_FRAMES;
