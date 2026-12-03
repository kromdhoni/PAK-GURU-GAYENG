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
  Cable,
  CheckCircle2,
  Gauge,
  Radio,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { PakGuruMascot } from "../components/PakGuruMascot";
import sinyal5gData from "../data/sinyal5gData.json";
import { FONT_MONO, FONT_SANS } from "../lib/fonts";
import { SfxCue } from "../lib/sfx";
import { Captions } from "../components/Captions";
import { City5G3DStage } from "./sinyal-5g-3d/City5G3DStage";

const SKY_DARK = "#0F172A";
const CYAN = "#38BDF8";
const EMERALD = "#10B981";
const AMBER = "#F59E0B";

/* Crisp High-Contrast Pill designed to read effortlessly over bright 3D sky */
const BrightBadge: React.FC<{ label: string; accent?: string }> = ({
  label,
  accent = CYAN,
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
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.25)",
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

const HookOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 15 } });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: "165px 54px 400px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <BrightBadge label="FULL 3D • PAK GURU GAYENG" accent={AMBER} />
        <div
          style={{
            opacity: s,
            transform: `translateY(${interpolate(s, [0, 1], [26, 0])}px)`,
            textAlign: "center",
            padding: "20px 30px",
            borderRadius: 28,
            background: "rgba(15, 23, 42, 0.84)",
            border: "2px solid rgba(255, 255, 255, 0.22)",
            boxShadow: "0 18px 40px rgba(15, 23, 42, 0.28)",
          }}
        >
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1, color: "#FFFFFF" }}>
            BAGAIMANA SINYAL
          </div>
          <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.08, color: "#38BDF8" }}>
            4G / 5G SAMPAI KE HP?
          </div>
        </div>
      </div>

      <PakGuruMascot
        mode="hero"
        pose="curious"
        size={290}
        delayFrames={10}
        accentColor={CYAN}
      />
    </div>
  );
};

const HpToBtsOverlay: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      padding: "165px 54px 410px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    }}
  >
    <SfxCue name="pop" from={10} volume={0.24} />
    <PakGuruMascot
      mode="corner"
      pose="explain"
      size={148}
      accentColor={CYAN}
      style={{ position: "absolute", top: 155, right: 50 }}
    />
    <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
      <BrightBadge label="TAHAP 01 • HP → MENARA BTS" accent={CYAN} />
      <div
        style={{
          padding: "16px 26px",
          borderRadius: 22,
          background: "rgba(15, 23, 42, 0.85)",
          color: "#F8FAFC",
          fontSize: 38,
          fontWeight: 800,
          maxWidth: 720,
          lineHeight: 1.15,
        }}
      >
        Antena HP Kirim Gelombang Radio ke Menara BTS
      </div>
    </div>

    <div
      style={{
        alignSelf: "center",
        padding: "16px 28px",
        borderRadius: 20,
        background: "rgba(15, 23, 42, 0.88)",
        border: `2px solid ${CYAN}`,
        display: "flex",
        alignItems: "center",
        gap: 14,
        color: "#E0F2FE",
        fontSize: 26,
        fontWeight: 800,
      }}
    >
      <Smartphone size={30} color={CYAN} />
      HP ━━▶ <Radio size={30} color="#FACC15" /> Menara BTS
    </div>
  </div>
);

const BtsToCoreOverlay: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      padding: "165px 54px 410px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    }}
  >
    <SfxCue name="pop" from={10} volume={0.24} />
    <PakGuruMascot
      mode="corner"
      pose="smile"
      size={148}
      accentColor={AMBER}
      style={{ position: "absolute", top: 155, right: 50 }}
    />
    <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
      <BrightBadge label="TAHAP 02 • FIBER OPTIK BAWAH TANAH" accent={AMBER} />
      <div
        style={{
          padding: "16px 26px",
          borderRadius: 22,
          background: "rgba(15, 23, 42, 0.85)",
          color: "#F8FAFC",
          fontSize: 38,
          fontWeight: 800,
          maxWidth: 720,
          lineHeight: 1.15,
        }}
      >
        Meluncur via Fiber Optik ke Pusat Operator
      </div>
    </div>

    <div
      style={{
        alignSelf: "center",
        padding: "16px 28px",
        borderRadius: 20,
        background: "rgba(15, 23, 42, 0.88)",
        border: `2px solid ${AMBER}`,
        display: "flex",
        alignItems: "center",
        gap: 14,
        color: "#FEF3C7",
        fontSize: 26,
        fontWeight: 800,
      }}
    >
      <Cable size={30} color={AMBER} />
      BTS ━━▶ Data Center Operator ━━▶ Internet 🌍
    </div>
  </div>
);

const FourGvs5GOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardSpring = spring({ frame: frame - 18, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: "165px 54px 405px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue name="ding" from={16} volume={0.32} />
      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={148}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 155, right: 50 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <BrightBadge label="TAHAP 03 • BEDANYA 4G vs 5G" accent={EMERALD} />
      </div>

      {/* Crisp Comparison Card at bottom above captions */}
      <div
        style={{
          transform: `scale(${cardSpring})`,
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
        }}
      >
        <div
          style={{
            padding: "22px 24px",
            borderRadius: 24,
            background: "rgba(15, 23, 42, 0.88)",
            border: `2px solid ${CYAN}`,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 34, fontWeight: 900, color: CYAN, fontFamily: FONT_MONO }}>
            <Gauge size={32} color={CYAN} /> 4G LTE
          </div>
          <div style={{ fontSize: 24, color: "#E2E8F0", fontWeight: 700 }}>
            Cepat &amp; luas untuk streaming harian
          </div>
        </div>

        <div
          style={{
            padding: "22px 24px",
            borderRadius: 24,
            background: "rgba(6, 78, 59, 0.92)",
            border: "2.5px solid #34D399",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 34, fontWeight: 900, color: "#6EE7B7", fontFamily: FONT_MONO }}>
            <Zap size={32} color="#FACC15" /> 5G
          </div>
          <div style={{ fontSize: 24, color: "#ECFDF5", fontWeight: 700 }}>
            Jalur super lebar, berkali-kali lebih ngebut!
          </div>
        </div>
      </div>
    </div>
  );
};

const CtaOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 16, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: "160px 54px 400px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 18,
      }}
    >
      <SfxCue name="pop" from={10} volume={0.24} />

      <PakGuruMascot
        mode="hero"
        pose="cta"
        size={310}
        delayFrames={4}
        accentColor={EMERALD}
      />

      <div
        style={{
          transform: `scale(${s})`,
          opacity: s,
          width: "100%",
          padding: "24px 30px",
          borderRadius: 28,
          background: "rgba(15, 23, 42, 0.9)",
          border: `2.5px solid ${EMERALD}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          textAlign: "center",
          boxShadow: "0 18px 40px rgba(15, 23, 42, 0.3)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 800, color: "#FDE047" }}>
          <Sparkles size={26} color="#FACC15" />
          DI KOTAMU SUDAH DAPAT 5G BELUM? KOMEN!
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, color: "#FFFFFF" }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: "#BAE6FD" }}>
          <CheckCircle2 size={26} color="#34D399" />
          Follow untuk Edukasi Teknologi Full 3D!
        </div>
      </div>
    </div>
  );
};

export const Sinyal5G3DVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });

  const sceneFrame = (id: string) => {
    const found = sinyal5gData.scenes.find((s) => s.id === id);
    return found ? Math.round((found.globalStartMs / 1000) * fps) : 0;
  };

  const hpToBtsFrame = sceneFrame("hp_to_bts");
  const btsToCoreFrame = sceneFrame("bts_to_core");
  const fourGvs5GFrame = sceneFrame("4g_vs_5g");
  const ctaFrame = sceneFrame("cta");

  const renderOverlay = (id: string) => {
    switch (id) {
      case "hook":
        return <HookOverlay />;
      case "hp_to_bts":
        return <HpToBtsOverlay />;
      case "bts_to_core":
        return <BtsToCoreOverlay />;
      case "4g_vs_5g":
        return <FourGvs5GOverlay />;
      case "cta":
        return <CtaOverlay />;
      default:
        return null;
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#93C5FD",
        fontFamily: FONT_SANS,
        color: SKY_DARK,
        overflow: "hidden",
      }}
    >
      {/* Full-Screen Bright Miniature 3D City World */}
      <City5G3DStage
        hpToBtsFrame={hpToBtsFrame}
        btsToCoreFrame={btsToCoreFrame}
        fourGvs5GFrame={fourGvs5GFrame}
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
            background: "rgba(15, 23, 42, 0.82)",
            border: "1.5px solid rgba(255, 255, 255, 0.2)",
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: 1.4,
            }}
          >
            @PAKGURUGAYENG
          </span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#38BDF8",
              letterSpacing: 1.2,
            }}
          >
            FULL 3D • SINYAL 4G / 5G
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 99,
            background: "rgba(15, 23, 42, 0.35)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${overallProgress * 100}%`,
              height: "100%",
              borderRadius: 99,
              background: "linear-gradient(90deg, #0EA5E9, #10B981, #F59E0B)",
            }}
          />
        </div>
      </div>

      {/* Transition Whoosh SFX */}
      <SfxCue name="whoosh" from={Math.max(0, hpToBtsFrame - 4)} volume={0.2} />
      <SfxCue name="whoosh" from={Math.max(0, btsToCoreFrame - 4)} volume={0.2} />
      <SfxCue name="whoosh" from={Math.max(0, fourGvs5GFrame - 4)} volume={0.2} />
      <SfxCue name="whoosh" from={Math.max(0, ctaFrame - 4)} volume={0.2} />

      {/* Synced Overlays + Audio + High-Contrast Captions */}
      {sinyal5gData.scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);
        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            {renderOverlay(scene.id)}
            <Captions words={scene.words} accentColor="#38BDF8" />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
