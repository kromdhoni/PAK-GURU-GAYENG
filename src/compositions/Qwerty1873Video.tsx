import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Keyboard,
  Sparkles,
  Timer,
} from "lucide-react";
import qwerty1873Data from "../data/qwerty1873Data.json";
import { FONT_MONO, FONT_SANS } from "../lib/fonts";
import { SfxCue } from "../lib/sfx";
import { Captions } from "../components/Captions";
import { Qwerty3DStage } from "./qwerty-1873/Qwerty3DStage";

const EMERALD = "#10B981";
const AMBER = "#F59E0B";
const CORAL = "#EF4444";
const CYAN = "#38BDF8";

const TOP_ROW = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const TYPEWRITER_WORD = "TYPEWRITER";

const StagePill: React.FC<{ label: string; accent?: string }> = ({
  label,
  accent = EMERALD,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15, stiffness: 150 } });
  return (
    <div
      style={{
        transform: `scale(${s})`,
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 26px",
        borderRadius: 999,
        background: "rgba(15, 23, 42, 0.88)",
        border: `2px solid ${accent}`,
        color: "#F8FAFC",
        fontSize: 24,
        fontWeight: 800,
        letterSpacing: 1.4,
        textTransform: "uppercase",
      }}
    >
      <span
        style={{
          width: 11,
          height: 11,
          borderRadius: "50%",
          backgroundColor: accent,
        }}
      />
      {label}
    </div>
  );
};

const SceneOverlay: React.FC<{ id: string }> = ({ id }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 15 } });

  if (id === "hook") {
    return (
      <div
        style={{
          position: "absolute",
          top: 168,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <StagePill label="FULL 3D INTERAKTIF • 1873" accent={AMBER} />
        <div
          style={{
            opacity: s,
            transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
            padding: "18px 28px",
            borderRadius: 26,
            background: "rgba(15, 23, 42, 0.86)",
            border: "2px solid rgba(251, 191, 36, 0.65)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 50, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.1 }}>
            KENAPA KEYBOARD ITU
          </div>
          <div style={{ fontSize: 64, fontWeight: 900, color: "#FBBF24", lineHeight: 1.08, fontFamily: FONT_MONO }}>
            QWERTY, BUKAN ABCDE?
          </div>
        </div>
      </div>
    );
  }

  if (id === "jam_1873") {
    return (
      <div style={{ position: "absolute", top: 168, left: 52, right: 52, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
        <SfxCue name="click" from={20} volume={0.25} />
        <SfxCue name="click" from={44} volume={0.25} />
        <SfxCue name="pop" from={85} volume={0.3} />
        <StagePill label="1873 • MASALAH MESIN KETIK" accent={CORAL} />
        <div
          style={{
            padding: "14px 24px",
            borderRadius: 20,
            background: "rgba(127, 29, 29, 0.9)",
            border: "2px solid #F87171",
            color: "#FEF2F2",
            fontSize: 30,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <AlertTriangle size={32} color="#FCA5A5" />
          Urutan ABCDE → Batang Besi Bertabrakan!
        </div>
      </div>
    );
  }

  if (id === "qwerty_fix") {
    return (
      <div style={{ position: "absolute", top: 168, left: 52, right: 52, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
        <SfxCue name="click" from={22} volume={0.24} />
        <SfxCue name="click" from={38} volume={0.24} />
        <SfxCue name="ding" from={95} volume={0.3} />
        <StagePill label="SOLUSI CHRISTOPHER SHOLES" accent={EMERALD} />
        <div
          style={{
            padding: "14px 24px",
            borderRadius: 20,
            background: "rgba(6, 78, 59, 0.9)",
            border: "2px solid #34D399",
            color: "#ECFDF5",
            fontSize: 30,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Keyboard size={32} color="#6EE7B7" />
          Huruf Dipisah → Anti Nyangkut (QWERTY)!
        </div>
      </div>
    );
  }

  if (id === "quiz") {
    const currentMs = (frame / fps) * 1000;
    // Exact sync with qwerty1873Data.json:
    // "Tiga" = 8161ms, "dua" = 8920ms, "satu" = 9612ms, "Betul" = 10930ms (frame 328)
    const isRevealed = currentMs >= 10850;
    const countdown =
      currentMs < 8100
        ? "SIAP?"
        : currentMs < 8880
          ? "3"
          : currentMs < 9580
            ? "2"
            : currentMs < 10850
              ? "1"
              : "BETUL! ✓";

    const options = [
      { key: "A", label: "Biar terlihat keren", correct: false },
      { key: "B", label: "Mencegah mesin ketik macet", correct: true },
    ];

    return (
      <div
        style={{
          position: "absolute",
          top: 164,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        <SfxCue name="click" from={245} volume={0.28} />
        <SfxCue name="click" from={268} volume={0.28} />
        <SfxCue name="click" from={288} volume={0.28} />
        <SfxCue name="ding" from={327} volume={0.38} />

        <StagePill label="⚡ TEBAK CEPAT 3 DETIK!" accent={AMBER} />

        <div
          style={{
            width: "100%",
            padding: "20px 26px",
            borderRadius: 24,
            background: "rgba(15, 23, 42, 0.9)",
            border: `2px solid ${AMBER}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#FFFFFF", fontSize: 30, fontWeight: 800 }}>
            <HelpCircle size={34} color={AMBER} />
            Tujuan awal QWERTY?
          </div>
          <div
            style={{
              padding: "10px 24px",
              borderRadius: 999,
              background: isRevealed ? EMERALD : "rgba(245, 158, 11, 0.2)",
              border: `2px solid ${isRevealed ? "#6EE7B7" : AMBER}`,
              color: isRevealed ? "#04101A" : "#FDE68A",
              fontSize: 30,
              fontWeight: 900,
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexShrink: 0,
            }}
          >
            <Timer size={28} />
            {countdown}
          </div>
        </div>

        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
          {options.map((opt) => {
            const hi = isRevealed && opt.correct;
            const dim = isRevealed && !opt.correct;
            return (
              <div
                key={opt.key}
                style={{
                  opacity: dim ? 0.4 : 1,
                  padding: "18px 24px",
                  borderRadius: 20,
                  background: hi ? "rgba(6, 78, 59, 0.94)" : "rgba(15, 23, 42, 0.88)",
                  border: `2.5px solid ${hi ? "#34D399" : "rgba(255,255,255,0.2)"}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: hi ? "#34D399" : "rgba(255,255,255,0.14)",
                      color: hi ? "#04101A" : "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 26,
                      fontWeight: 900,
                    }}
                  >
                    {opt.key}
                  </span>
                  <span style={{ fontSize: 30, fontWeight: 800, color: "#FFFFFF" }}>
                    {opt.label}
                  </span>
                </div>
                {hi && <CheckCircle2 size={38} color="#34D399" />}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (id === "challenge") {
    const typedCount = Math.min(
      TYPEWRITER_WORD.length,
      Math.max(1, Math.floor(frame / 14) + 1)
    );
    const currentLetter = TYPEWRITER_WORD[typedCount - 1];

    return (
      <div
        style={{
          position: "absolute",
          top: 164,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <SfxCue name="click" from={14} volume={0.25} />
        <SfxCue name="click" from={42} volume={0.25} />
        <SfxCue name="click" from={70} volume={0.25} />
        <SfxCue name="ding" from={125} volume={0.32} />

        <StagePill label="🔥 TANTANGAN CEK KEYBOARD HP!" accent={CYAN} />

        <div
          style={{
            width: "100%",
            padding: "22px 24px",
            borderRadius: 24,
            background: "rgba(15, 23, 42, 0.9)",
            border: `2px solid ${CYAN}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ fontSize: 44, fontWeight: 900, fontFamily: FONT_MONO, color: "#FACC15", letterSpacing: 6 }}>
            {TYPEWRITER_WORD.slice(0, typedCount)}
          </div>
          {/* Live Top Row Highlight Strip */}
          <div style={{ display: "flex", gap: 8, width: "100%", justifyContent: "center" }}>
            {TOP_ROW.map((k) => {
              const active = k === currentLetter;
              const inWord = TYPEWRITER_WORD.includes(k);
              return (
                <div
                  key={k}
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 14,
                    background: active
                      ? "#FACC15"
                      : inWord
                        ? "rgba(52, 211, 153, 0.28)"
                        : "rgba(255,255,255,0.08)",
                    border: `2px solid ${active ? "#FEF08A" : inWord ? "#34D399" : "rgba(255,255,255,0.15)"}`,
                    color: active ? "#04101A" : "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 34,
                    fontWeight: 900,
                    fontFamily: FONT_MONO,
                  }}
                >
                  {k}
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: 24, color: "#BAE6FD", fontWeight: 700 }}>
            Semua hurufnya ada di BARIS PALING ATAS! ✨
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "absolute", top: 168, left: 52, right: 52, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <SfxCue name="pop" from={8} volume={0.24} />
      <div
        style={{
          transform: `scale(${s})`,
          width: "100%",
          padding: "22px 28px",
          borderRadius: 26,
          background: "rgba(15, 23, 42, 0.9)",
          border: `2.5px solid ${EMERALD}`,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 800, color: "#FDE047" }}>
          <Sparkles size={26} color="#FACC15" />
          TES KETIK &quot;TYPEWRITER&quot; DI KOMENTAR!
        </div>
        <div style={{ fontSize: 46, fontWeight: 900, color: "#FFFFFF" }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: "#BAE6FD" }}>
          <CheckCircle2 size={26} color="#34D399" />
          Follow untuk Kisah Teknologi Full 3D!
        </div>
      </div>
    </div>
  );
};

export const Qwerty1873Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });

  const sceneFrame = (id: string) => {
    const found = qwerty1873Data.scenes.find((s) => s.id === id);
    return found ? Math.round((found.globalStartMs / 1000) * fps) : 0;
  };

  const jamFrame = sceneFrame("jam_1873");
  const fixFrame = sceneFrame("qwerty_fix");
  const quizFrame = sceneFrame("quiz");
  const challengeFrame = sceneFrame("challenge");
  const ctaFrame = sceneFrame("cta");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#BAE6FD",
        fontFamily: FONT_SANS,
        color: "#0F172A",
        overflow: "hidden",
      }}
    >
      {/* Full 3D Bright 1873 Workshop + Animated Typewriter + Paper-Cutout Pak Guru Gayeng */}
      <Qwerty3DStage
        jamFrame={jamFrame}
        fixFrame={fixFrame}
        quizFrame={quizFrame}
        challengeFrame={challengeFrame}
        ctaFrame={ctaFrame}
      />

      {/* Persistent Top Watermark + Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 68,
          left: 52,
          right: 52,
          zIndex: 30,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 22px",
            borderRadius: 18,
            background: "rgba(15, 23, 42, 0.84)",
            border: "1.5px solid rgba(255, 255, 255, 0.2)",
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 900, color: "#FFFFFF", letterSpacing: 1.4 }}>
            @PAKGURUGAYENG
          </span>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#34D399", letterSpacing: 1.2 }}>
            FULL 3D • QWERTY 1873
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 99,
            background: "rgba(15, 23, 42, 0.3)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${overallProgress * 100}%`,
              height: "100%",
              borderRadius: 99,
              background: "linear-gradient(90deg, #F59E0B, #10B981, #38BDF8)",
            }}
          />
        </div>
      </div>

      {/* Smooth Transition Whoosh SFX */}
      <SfxCue name="whoosh" from={Math.max(0, jamFrame - 4)} volume={0.18} />
      <SfxCue name="whoosh" from={Math.max(0, fixFrame - 4)} volume={0.18} />
      <SfxCue name="whoosh" from={Math.max(0, quizFrame - 4)} volume={0.18} />
      <SfxCue name="whoosh" from={Math.max(0, challengeFrame - 4)} volume={0.18} />
      <SfxCue name="whoosh" from={Math.max(0, ctaFrame - 4)} volume={0.18} />

      {/* Synced Audio + Interactive Overlays + Dynamic Captions */}
      {qwerty1873Data.scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);
        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            <SceneOverlay id={scene.id} />
            <Captions words={scene.words} accentColor="#10B981" />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
