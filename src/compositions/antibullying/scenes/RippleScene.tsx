import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Captions, type WordTiming } from "../../../components/Captions";
import { FONT_DISPLAY, FONT_SANS } from "../../../lib/fonts";
import { SfxCue } from "../../../lib/sfx";
import { theme } from "../../../lib/theme";
import { CommentCard } from "../components/CommentCard";
import { CharacterRig } from "../rig/CharacterRig";

export type RippleSceneProps = { words: WordTiming[] };

/** Bima is drawn once as a faceless dark silhouette — never as an angry rig. */
const BimaSilhouette: React.FC = () => (
  <svg
    width={360}
    height={520}
    viewBox="0 0 360 520"
    style={{ position: "absolute", right: 40, top: 430, opacity: 0.95 }}
  >
    <circle
      cx={180}
      cy={140}
      r={92}
      fill="#070B14"
      stroke="#1B2638"
      strokeWidth={3}
    />
    <path
      d="M10 520 C10 350 78 268 180 268 C282 268 350 350 350 520 Z"
      fill="#070B14"
      stroke="#1B2638"
      strokeWidth={3}
    />
  </svg>
);

const CARD_POSITIONS = [
  { left: 0, top: 0 },
  { left: 360, top: 110 },
  { left: 40, top: 270 },
  { left: 340, top: 400 },
] as const;

/** Scene 4: one comment multiplies; Dina shrinks under the pile. */
export const RippleScene: React.FC<RippleSceneProps> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beatFrame = (text: string, fallbackMs: number): number => {
    const ms =
      words.find((w) => w.text.toLowerCase() === text)?.startMs ?? fallbackMs;
    return Math.round((ms / 1000) * fps);
  };

  const spreadFrom = beatFrame("menyebar", 3719);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 62% 34%, #241A2B 0%, #0B1320 60%, #050814 100%)",
      }}
    >
      <SfxCue name="whoosh" from={spreadFrom} />
      <SfxCue name="pop" from={beatFrame("menggandakan", 4478)} />
      <SfxCue name="pop" from={beatFrame("pulang", 6197)} />

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 140,
          fontFamily: FONT_DISPLAY,
          fontSize: 88,
          fontWeight: 800,
          lineHeight: 1.05,
          color: theme.textMain,
        }}
      >
        KOMENTAR ITU
        <br />
        <span style={{ color: theme.rose }}>MENYEBAR.</span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 350,
          fontFamily: FONT_SANS,
          fontSize: 46,
          fontWeight: 700,
          color: theme.textMuted,
        }}
      >
        Nggak berhenti di satu orang.
      </div>

      <BimaSilhouette />

      <div
        style={{
          position: "absolute",
          left: 80,
          top: 540,
          width: 920,
          height: 560,
        }}
      >
        {CARD_POSITIONS.map((position, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              left: position.left,
              top: position.top,
              scale: 0.94 + Math.min(index, 3) * 0.02,
              rotate: index % 2 === 0 ? "-2deg" : "2deg",
            }}
          >
            <CommentCard variant="multi" index={index} />
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 100,
          top: 1180,
          width: 400,
          height: 520,
          scale: 0.5,
          transformOrigin: "top left",
          opacity: Math.min(1, Math.max(0, (frame - spreadFrom) / 30)),
        }}
      >
        <CharacterRig
          pose="hurt"
          fromFrame={spreadFrom}
          accentColor={theme.rose}
        />
      </div>

      <Captions words={words} />
    </div>
  );
};
