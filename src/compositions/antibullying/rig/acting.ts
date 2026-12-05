/** Eyes snap to a new target this many frames before the head follows. */
export const EYE_LEAD_FRAMES = 4;
/** One blink cycle, in frames (~2.5 s at 30 fps). */
export const BLINK_INTERVAL_FRAMES = 75;
/** Blink closed-window length, in frames. */
export const BLINK_DURATION_FRAMES = 5;
/** Frames an action is held after landing on its emphasized word. */
export const HOLD_FRAMES = 10;

/** True during the narrow, periodic blink window of a given frame. */
export const isBlinking = (frame: number, offset = 0): boolean => {
  const phase =
    (((frame - offset) % BLINK_INTERVAL_FRAMES) + BLINK_INTERVAL_FRAMES) %
    BLINK_INTERVAL_FRAMES;
  return phase < BLINK_DURATION_FRAMES;
};

/** Frame on which the eyes lead the head, never before frame 0. */
export const eyeLeadFrame = (frame: number): number =>
  Math.max(0, frame - EYE_LEAD_FRAMES);

/** Idle breathing at 0.6 Hz, ±3 px, starting at zero. */
export const breathOffset = (frame: number, fps: number): number =>
  Math.sin((frame / fps) * 2 * Math.PI * 0.6) * 3;
