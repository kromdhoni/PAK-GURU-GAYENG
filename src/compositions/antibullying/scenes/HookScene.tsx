import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions, type WordTiming } from "../../../components/Captions";
import { PakGuruMascot } from "../../../components/PakGuruMascot";
import { FONT_DISPLAY, FONT_SANS } from "../../../lib/fonts";
import { SfxCue } from "../../../lib/sfx";
import { theme } from "../../../lib/theme";
import { CommentCard } from "../components/CommentCard";

export type HookSceneProps = { words: WordTiming[] };

/** Scene 1: one cruel comment floats in while Pak Guru warns about three seconds. */
export const HookScene: React.FC<HookSceneProps> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beatFrame = (text: string, fallbackMs: number): number => {
    const ms =
      words.find((w) => w.text.toLowerCase() === text)?.startMs ?? fallbackMs;
    return Math.round((ms / 1000) * fps);
  };

  const headline = spring({
    frame: frame - 2,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 32%, #16243A 0%, #0B1320 56%, #050814 100%)",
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
          gap: 30,
        }}
      >
        <SfxCue name="pop" from={beatFrame("komentar", 388)} />
        <SfxCue name="whoosh" from={beatFrame("sebelum", 3440)} />
        <SfxCue name="click" from={beatFrame("tiga", 4869)} />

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
          3 DETIK • SEBELUM KIRIM
        </div>

        <div
          style={{
            textAlign: "center",
            opacity: headline,
            scale: 0.9 + headline * 0.1,
            translate: `0px ${(1 - headline) * 26}px`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.05,
              color: theme.textMain,
            }}
          >
            SATU KOMENTAR
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.05,
              color: theme.rose,
            }}
          >
            BIKIN DIAM.
          </div>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.2,
            textAlign: "center",
            color: theme.textMuted,
          }}
        >
          Sebelum kamu kirim, tunggu tiga detik.
        </div>

        <CommentCard />

        <PakGuruMascot
          mode="hero"
          pose="curious"
          size={350}
          delayFrames={8}
          accentColor={theme.amber}
        />

        <div
          style={{
            padding: "12px 36px",
            borderRadius: 999,
            background: `${theme.emerald}1C`,
            border: `2px solid ${theme.emerald}`,
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 800,
            color: theme.emerald,
          }}
        >
          TUNGGU 3 DETIK
        </div>
      </div>

      <Captions words={words} />
    </div>
  );
};
