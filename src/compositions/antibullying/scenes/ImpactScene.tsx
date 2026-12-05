import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions, type WordTiming } from "../../../components/Captions";
import { FONT_DISPLAY, FONT_SANS } from "../../../lib/fonts";
import { SfxCue } from "../../../lib/sfx";
import { theme } from "../../../lib/theme";
import { CommentCard } from "../components/CommentCard";
import { CharacterRig } from "../rig/CharacterRig";

export type ImpactSceneProps = { words: WordTiming[] };

const WATCHERS = [0, 1, 2, 3, 4, 5, 6];

/** Scene 2: Dina reads the comment; the rig shifts to `hurt` on "Matanya". */
export const ImpactScene: React.FC<ImpactSceneProps> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beatFrame = (text: string, fallbackMs: number): number => {
    const ms =
      words.find((w) => w.text.toLowerCase() === text)?.startMs ?? fallbackMs;
    return Math.round((ms / 1000) * fps);
  };

  const hurtFrom = beatFrame("matanya", 2882);
  const phone = spring({
    frame: frame - 8,
    fps,
    config: { damping: 15, stiffness: 160 },
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 42%, #20182C 0%, #0B1320 58%, #050814 100%)",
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
          gap: 24,
        }}
      >
        <SfxCue name="click" from={beatFrame("membaca", 365)} />
        <SfxCue name="pop" from={hurtFrom} />
        <SfxCue name="whoosh" from={beatFrame("menatap", 7971)} />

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
          DIA MEMBACA
          <br />
          <span style={{ color: theme.rose }}>KOMENTAR ITU.</span>
        </div>

        <div
          style={{
            position: "relative",
            width: 760,
            height: 300,
            borderRadius: 36,
            background: "#111C2B",
            border: `3px solid ${theme.rose}66`,
            boxShadow: "0 22px 50px rgba(0,0,0,0.45)",
            opacity: Math.max(0.2, phone),
            scale: 0.92 + phone * 0.08,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 30,
              top: 18,
              fontFamily: FONT_SANS,
              fontSize: 44,
              fontWeight: 800,
              color: theme.textMuted,
            }}
          >
            KOMENTAR BARU
          </div>
          <div
            style={{
              position: "absolute",
              left: 24,
              top: 78,
              width: 820,
              height: 176,
              scale: 0.82,
              transformOrigin: "top left",
            }}
          >
            <CommentCard />
          </div>
        </div>

        {/* Silent onlookers — eyes, never an angry face. */}
        <div style={{ display: "flex", gap: 18, height: 40 }}>
          {WATCHERS.map((watcher) => (
            <div
              key={watcher}
              style={{
                width: 58,
                height: 36,
                borderRadius: "50%",
                border: `3px solid ${theme.amber}`,
                background: "#0B1320",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                scale: 0.9 + 0.1 * Math.sin((frame + watcher * 9) / 12),
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: theme.amber,
                  translate: `${Math.sin((frame + watcher * 7) / 15) * 6}px 0px`,
                }}
              />
            </div>
          ))}
        </div>

        <div
          style={{
            width: 400,
            height: 520,
            fontFamily: FONT_SANS,
          }}
        >
          <CharacterRig
            pose="hurt"
            fromFrame={hurtFrom}
            accentColor={theme.rose}
          />
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 46,
            fontWeight: 700,
            lineHeight: 1.2,
            textAlign: "center",
            color: theme.textMuted,
          }}
        >
          Satu baris teks. Semua orang menatap.
        </div>
      </div>

      <Captions words={words} />
    </div>
  );
};
