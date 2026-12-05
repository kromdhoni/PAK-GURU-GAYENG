import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Captions, type WordTiming } from "../../../components/Captions";
import { FONT_DISPLAY, FONT_SANS } from "../../../lib/fonts";
import { SfxCue } from "../../../lib/sfx";
import { theme } from "../../../lib/theme";
import { ChoiceButtons } from "../components/ChoiceButtons";
import { CharacterRig } from "../rig/CharacterRig";

export type ActionSceneProps = { words: WordTiming[] };

/** Scene 5: Dina straightens up as Lapor lights up. */
export const ActionScene: React.FC<ActionSceneProps> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beatFrame = (text: string, fallbackMs: number): number => {
    const ms =
      words.find((w) => w.text.toLowerCase() === text)?.startMs ?? fallbackMs;
    return Math.round((ms / 1000) * fps);
  };

  const laporFrame = beatFrame("lapor", 106);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 38%, #123329 0%, #0B1320 58%, #050814 100%)",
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
          gap: 28,
        }}
      >
        <SfxCue name="ding" from={laporFrame} />
        <SfxCue name="click" from={beatFrame("blokir", 831)} />
        <SfxCue name="pop" from={beatFrame("korban", 2840)} />
        <SfxCue name="whoosh" from={beatFrame("memutus", 5583)} />

        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 1.06,
            color: theme.textMain,
          }}
        >
          SATU TINDAKAN
          <br />
          <span style={{ color: theme.emerald }}>CUKUP.</span>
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
          Lapor, blokir, kirim pesan ramah.
        </div>

        <div
          style={{
            width: 400,
            height: 520,
            opacity: Math.min(1, Math.max(0.25, (frame - laporFrame + 20) / 20)),
          }}
        >
          <CharacterRig
            pose="brave"
            fromFrame={laporFrame}
            accentColor={theme.emerald}
          />
        </div>

        <ChoiceButtons activeIndex={2} />
      </div>

      <Captions words={words} />
    </div>
  );
};
