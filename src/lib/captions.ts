export type WordTiming = {
  text: string;
  startMs: number;
  endMs: number;
};

/**
 * Pin the active word at `currentMs`:
 * 1. exact match (startMs <= currentMs <= endMs) wins;
 * 2. otherwise fall back to the most recently started word (keeps the last
 *    spoken word showing during small gaps);
 * 3. otherwise (before the first word) → 0.
 */
export const findActiveWordIndex = (
  words: WordTiming[],
  currentMs: number
): number => {
  let activeIndex = words.findIndex(
    (w) => currentMs >= w.startMs && currentMs <= w.endMs
  );
  if (activeIndex === -1) {
    for (let i = words.length - 1; i >= 0; i--) {
      if (currentMs >= words[i].startMs) {
        activeIndex = i;
        break;
      }
    }
  }
  if (activeIndex === -1) activeIndex = 0;
  return activeIndex;
};

/** First index of the chunk of `wordsPerChunk` words containing `activeIndex`. */
export const getChunkStart = (
  activeIndex: number,
  wordsPerChunk: number
): number => Math.floor(activeIndex / wordsPerChunk) * wordsPerChunk;

/** Ease-out 0→1 ramp for an active word, driven only by frame time. */
export const wordPop = (
  frame: number,
  startFrame: number,
  fps: number
): number => {
  const t = Math.min(1, Math.max(0, (frame - startFrame) / (0.35 * fps)));
  return 1 - Math.pow(1 - t, 3);
};
