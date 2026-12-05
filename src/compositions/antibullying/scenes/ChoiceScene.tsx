import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Captions, type WordTiming } from "../../../components/Captions";
import { FONT_DISPLAY, FONT_SANS } from "../../../lib/fonts";
import { SfxCue } from "../../../lib/sfx";
import { theme } from "../../../lib/theme";
import { ChoiceButtons } from "../components/ChoiceButtons";
import { CountdownRing } from "../components/CountdownRing";

export type ChoiceSceneProps = { words: WordTiming[] };

/** Scene 3: the 3-2-1 ring draws, then Kirim / Hapus / Lapor appear in sync. */
export const ChoiceScene: React.FC<ChoiceSceneProps> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beatFrame = (text: string, fallbackMs: number): number => {
    const ms =
      words.find((w) => w.text.toLowerCase() === text)?.startMs ?? fallbackMs;
    return Math.round((ms / 1000) * fps);
  };

  const thirdFrame = beatFrame("ketiga", 443);
  const kirimFrame = beatFrame("kirim", 2575);
  const hapusFrame = beatFrame("hapus", 3256);
  const laporFrame = beatFrame("lapor", 4227);

  const activeIndex =
    frame >= laporFrame ? 2 : frame >= hapusFrame ? 1 : frame >= kirimFrame ? 0 : -1;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 30%, #1A2238 0%, #0B1320 60%, #050814 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "130px 80px 470px",
          boxSizing: "border-box",
          gap: 26,
        }}
      >
        <SfxCue name="click" from={kirimFrame} />
        <SfxCue name="click" from={hapusFrame} />
        <SfxCue name="click" from={laporFrame} />
        <SfxCue name="ding" from={beatFrame("berhenti", 7324)} />

        <div
          style={{
            padding: "12px 32px",
            borderRadius: 999,
            border: `2px solid ${theme.amber}`,
            background: `${theme.amber}18`,
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 800,
            color: theme.amber,
          }}
        >
          BERHENTI SEJENAK
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 1.04,
            textAlign: "center",
            color: theme.textMain,
          }}
        >
          TIGA PILIHAN
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 46,
            fontWeight: 700,
            textAlign: "center",
            color: theme.textMuted,
          }}
        >
          Di detik ketiga, kamu punya tiga pilihan.
        </div>

        <CountdownRing startFrame={thirdFrame} />

        <ChoiceButtons activeIndex={activeIndex} />
      </div>

      <Captions words={words} />
    </div>
  );
};
