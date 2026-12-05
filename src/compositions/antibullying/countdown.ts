export type CountdownNumber = 3 | 2 | 1 | 0;

/**
 * Which numeral of the 3-2-1 countdown is showing.
 * One numeral per `fps` frames, held at 3 until `startFrame` and clamped at 0.
 */
export const countdownNumber = (
  frame: number,
  startFrame: number,
  fps: number,
): CountdownNumber => {
  const elapsed = Math.max(0, frame - startFrame) / fps;
  const value = 3 - Math.floor(elapsed);
  return Math.min(3, Math.max(0, value)) as CountdownNumber;
};
