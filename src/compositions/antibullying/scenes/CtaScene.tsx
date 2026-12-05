import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions, type WordTiming } from "../../../components/Captions";
import { PakGuruMascot } from "../../../components/PakGuruMascot";
import { FONT_DISPLAY, FONT_SANS } from "../../../lib/fonts";
import { SfxCue } from "../../../lib/sfx";
import { theme } from "../../../lib/theme";

export type CtaSceneProps = { words: WordTiming[] };

const ACTIONS = [
  { label: "SIMPAN VIDEO", color: theme.cyan },
  { label: "TAG TEMAN", color: theme.emerald },
] as const;

/** Scene 6: final card with Pak Guru and the two takeaways. */
export const CtaScene: React.FC<CtaSceneProps> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beatFrame = (text: string, fallbackMs: number): number => {
    const ms =
      words.find((w) => w.text.toLowerCase() === text)?.startMs ?? fallbackMs;
    return Math.round((ms / 1000) * fps);
  };

  const card = spring({
    frame: frame - 6,
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 30%, #15283B 0%, #0B1320 58%, #050814 100%)",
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
        <SfxCue name="pop" from={beatFrame("tiga", 912)} />
        <SfxCue name="ding" from={beatFrame("mengingatnya", 4992)} />
        <SfxCue name="pop" from={beatFrame("pak", 6389)} />

        <div
          style={{
            padding: "12px 32px",
            borderRadius: 999,
            border: `2px solid ${theme.cyan}`,
            background: `${theme.cyan}18`,
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 800,
            color: theme.cyan,
          }}
        >
          #STOPBULLYING
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.05,
            textAlign: "center",
            color: theme.textMain,
          }}
        >
          3 DETIK
          <br />
          <span style={{ color: theme.cyan }}>SEBELUM KIRIM.</span>
        </div>

        <div
          style={{
            width: 920,
            padding: "28px 36px",
            borderRadius: 32,
            background: "rgba(17,28,43,0.94)",
            border: `2px solid ${theme.cyan}66`,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: card,
            translate: `0px ${(1 - card) * 28}px`,
          }}
        >
          {ACTIONS.map((action) => (
            <div
              key={action.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                fontFamily: FONT_SANS,
                fontSize: 48,
                fontWeight: 800,
                color: action.color,
              }}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: action.color,
                }}
              />
              {action.label}
            </div>
          ))}
        </div>

        <PakGuruMascot
          mode="hero"
          pose="cta"
          size={340}
          delayFrames={4}
          accentColor={theme.cyan}
        />

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 48,
            fontWeight: 800,
            letterSpacing: 1,
            color: theme.textMain,
          }}
        >
          PAK GURU GAYENG
        </div>
      </div>

      <Captions words={words} />
    </div>
  );
};
