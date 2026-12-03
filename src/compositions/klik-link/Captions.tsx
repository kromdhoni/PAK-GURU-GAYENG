import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export type WordTiming = {
  text: string;
  startMs: number;
  endMs: number;
};

interface CaptionsProps {
  words: WordTiming[];
  accentColor?: string;
}

const WORDS_PER_CHUNK = 4;

export const Captions: React.FC<CaptionsProps> = ({
  words,
  accentColor = "#38BDF8",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  if (!words.length) return null;

  // Find active word index
  let activeIndex = words.findIndex(
    (w) => currentMs >= w.startMs && currentMs <= w.endMs
  );
  if (activeIndex === -1) {
    // Keep showing the most recent spoken word between small gaps
    for (let i = words.length - 1; i >= 0; i--) {
      if (currentMs >= words[i].startMs) {
        activeIndex = i;
        break;
      }
    }
  }
  if (activeIndex === -1) activeIndex = 0;

  const chunkIndex = Math.floor(activeIndex / WORDS_PER_CHUNK);
  const chunkStart = chunkIndex * WORDS_PER_CHUNK;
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
          transform: `scale(${0.92 + pop * 0.08})`,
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
                padding: isActive ? "4px 16px" : "4px 4px",
                borderRadius: 14,
                backgroundColor: isActive ? accentColor : "transparent",
                color: isActive ? "#050814" : isSpoken ? "#E2E8F0" : "#94A3B8",
                transform: isActive ? "scale(1.08)" : "scale(1)",
                transition: "none",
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
