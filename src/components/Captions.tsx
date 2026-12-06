import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { findActiveWordIndex, getChunkStart, wordPop, type WordTiming } from "../lib/captions";
import { theme } from "../lib/theme";

export type { WordTiming };

interface CaptionsProps {
  words: WordTiming[];
  accentColor?: string;
}

const WORDS_PER_CHUNK = 4;

export const Captions: React.FC<CaptionsProps> = ({
  words,
  accentColor = theme.cyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  if (!words.length) return null;

  // Find active word index (exact match → most recent started word → 0)
  const activeIndex = findActiveWordIndex(words, currentMs);

  const chunkStart = getChunkStart(activeIndex, WORDS_PER_CHUNK);
  const chunkWords = words.slice(chunkStart, chunkStart + WORDS_PER_CHUNK);

  const chunkStartFrame = Math.floor((chunkWords[0].startMs / 1000) * fps);
  const pop = spring({
    frame: Math.max(0, frame - chunkStartFrame),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 240,
        left: 56,
        right: 56,
        display: "flex",
        justifyContent: "center",
        zIndex: 20,
      }}
    >
      <div
        style={{
          scale: 0.92 + pop * 0.08,
          translate: `0px ${(1 - pop) * 18}px`,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "12px 16px",
          padding: "22px 32px",
          borderRadius: 28,
          background: "rgba(7, 10, 20, 0.9)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.55)",
        }}
      >
        {chunkWords.map((word, idx) => {
          const globalIdx = chunkStart + idx;
          const isActive = globalIdx === activeIndex;
          const isSpoken = globalIdx < activeIndex;

          return (
            <span
              key={`${globalIdx}-${word.text}`}
              style={{
                fontSize: 46,
                fontWeight: 900,
                lineHeight: 1.2,
                letterSpacing: -0.5,
                padding: "4px 12px",
                borderRadius: 14,
                backgroundColor: isActive ? accentColor : "transparent",
                color: isActive ? theme.bgDeep : isSpoken ? theme.textFaint : theme.textMuted,
                scale: isActive
                  ? 1 + wordPop(frame, Math.floor((word.startMs / 1000) * fps), fps) * 0.08
                  : 1,
                WebkitTextStroke: isActive ? "0px transparent" : "1px rgba(5,8,20,0.85)",
                textShadow: isActive
                  ? "none"
                  : "0 4px 12px rgba(0, 0, 0, 0.6)",
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
