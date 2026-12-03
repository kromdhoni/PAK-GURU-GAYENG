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
  CheckCircle2,
  Cloud,
  Globe,
  HardDrive,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PakGuruMascot } from "../components/PakGuruMascot";
import cloud3dData from "../data/cloud3dData.json";
import { FONT_MONO, FONT_SANS } from "../lib/fonts";
import { SfxCue } from "../lib/sfx";
import { Captions } from "../components/Captions";
import { Cloud3DStage } from "./cloud-3d/Cloud3DStage";

const EMERALD = "#34D399";
const MINT = "#6EE7B7";
const CYAN = "#38BDF8";
const TEXT_MAIN = "#F1F5F9";
const TEXT_MUTED = "#9CB3A8";

const TopLabel: React.FC<{ label: string; color?: string }> = ({
  label,
  color = CYAN,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  return (
    <div
      style={{
        transform: `scale(${s})`,
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 26px",
        borderRadius: 999,
        background: "rgba(10, 17, 26, 0.82)",
        border: `1.5px solid ${color}88`,
        color,
        fontSize: 24,
        fontWeight: 800,
        letterSpacing: 1.5,
        textTransform: "uppercase",
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: color,
        }}
      />
      {label}
    </div>
  );
};

/* Scene 2D HUD Overlays (designed to frame the live 3D object cleanly!) */
const HookOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 15 } });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: "165px 56px 405px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <TopLabel label="EDISI 3D • PAK GURU GAYENG" color={CYAN} />
        <div
          style={{
            opacity: s,
            transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px)`,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.06 }}>
            CLOUD COMPUTING
          </div>
          <div style={{ fontSize: 52, fontWeight: 800, color: MINT, marginTop: 4 }}>
            BUKAN DI AWAN?! ☁️
          </div>
        </div>
      </div>

      <PakGuruMascot
        mode="hero"
        pose="curious"
        size={295}
        delayFrames={10}
        accentColor={CYAN}
      />
    </div>
  );
};

const RevealOverlay: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      padding: "165px 56px 410px",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "space-between",
    }}
  >
    <SfxCue name="ding" from={12} volume={0.3} />
    <PakGuruMascot
      mode="corner"
      pose="explain"
      size={146}
      accentColor={EMERALD}
      style={{ position: "absolute", top: 155, right: 52 }}
    />
    <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 740 }}>
      <TopLabel label="BENTUK ASLINYA • 3D SERVER" color={EMERALD} />
      <div style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.1 }}>
        Rak Server Data Center 24/7
      </div>
    </div>

    <div
      style={{
        alignSelf: "center",
        padding: "16px 30px",
        borderRadius: 20,
        background: "rgba(10, 17, 26, 0.85)",
        border: `1.5px solid ${EMERALD}77`,
        display: "flex",
        alignItems: "center",
        gap: 14,
        fontSize: 26,
        fontWeight: 800,
        color: MINT,
        fontFamily: FONT_MONO,
      }}
    >
      <Server size={30} color={EMERALD} />
      STATUS: ONLINE 24 JAM NON-STOP ⚡
    </div>
  </div>
);

const HowOverlay: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      padding: "165px 56px 410px",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "space-between",
    }}
  >
    <SfxCue name="pop" from={10} volume={0.24} />
    <PakGuruMascot
      mode="corner"
      pose="smile"
      size={146}
      accentColor={CYAN}
      style={{ position: "absolute", top: 155, right: 52 }}
    />
    <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 740 }}>
      <TopLabel label="CARA KERJA CLOUD" color={CYAN} />
      <div style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.1 }}>
        Upload dari HP → Simpan di Server
      </div>
    </div>

    <div
      style={{
        alignSelf: "center",
        padding: "16px 30px",
        borderRadius: 20,
        background: "rgba(10, 17, 26, 0.85)",
        border: `1.5px solid ${CYAN}77`,
        display: "flex",
        alignItems: "center",
        gap: 14,
        fontSize: 26,
        fontWeight: 800,
        color: "#BAE6FD",
      }}
    >
      <Cloud size={30} color={CYAN} />
      Foto &amp; File Terkirim Aman via Internet
    </div>
  </div>
);

const BenefitsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { icon: Globe, text: "Akses dari HP / Laptop Mana Saja", delay: 10 },
    { icon: HardDrive, text: "Memori HP Jadi Jauh Lebih Lega", delay: 55 },
    { icon: ShieldCheck, text: "HP Rusak / Hilang, File Tetap Aman!", delay: 105 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: "165px 56px 405px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue name="pop" from={10} volume={0.22} />
      <SfxCue name="pop" from={55} volume={0.22} />
      <SfxCue name="pop" from={105} volume={0.22} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <TopLabel label="3 KEUNTUNGAN CLOUD" color={EMERALD} />
        <PakGuruMascot mode="corner" pose="explain" size={140} accentColor={EMERALD} />
      </div>

      {/* 3 Compact Cards sitting cleanly below the elevated 3D Server Rack */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {items.map((item) => {
          const s = spring({ frame: frame - item.delay, fps, config: { damping: 14 } });
          const Icon = item.icon;
          return (
            <div
              key={item.text}
              style={{
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px)`,
                padding: "22px 26px",
                borderRadius: 24,
                background: "rgba(12, 22, 30, 0.9)",
                border: `1.5px solid ${EMERALD}66`,
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <Icon size={38} color={EMERALD} />
              <span style={{ fontSize: 30, fontWeight: 800, color: TEXT_MAIN }}>
                {item.text}
              </span>
            </div>
          );
        })}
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
        padding: "160px 56px 400px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 20,
      }}
    >
      <SfxCue name="pop" from={12} volume={0.24} />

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
          background: "rgba(12, 22, 30, 0.92)",
          border: `2px solid ${EMERALD}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 800, color: MINT }}>
          <Sparkles size={26} color={EMERALD} />
          SUKA ANIMASI 3D SEPERTI INI? KOMEN!
        </div>
        <div style={{ fontSize: 48, fontWeight: 800, color: TEXT_MAIN }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: TEXT_MUTED }}>
          <CheckCircle2 size={26} color={EMERALD} />
          Follow untuk Edukasi Teknologi 3D Seru!
        </div>
      </div>
    </div>
  );
};

export const Cloud3DVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });

  const sceneFrame = (id: string) => {
    const found = cloud3dData.scenes.find((s) => s.id === id);
    return found ? Math.round((found.globalStartMs / 1000) * fps) : 0;
  };

  const revealStartFrame = sceneFrame("reveal");
  const howStartFrame = sceneFrame("how");
  const benefitsStartFrame = sceneFrame("benefits");
  const ctaStartFrame = sceneFrame("cta");

  const renderOverlay = (id: string) => {
    switch (id) {
      case "hook":
        return <HookOverlay />;
      case "reveal":
        return <RevealOverlay />;
      case "how":
        return <HowOverlay />;
      case "benefits":
        return <BenefitsOverlay />;
      case "cta":
        return <CtaOverlay />;
      default:
        return null;
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060D14",
        fontFamily: FONT_SANS,
        color: TEXT_MAIN,
        overflow: "hidden",
      }}
    >
      {/* Continuous Live 3D Three.js World */}
      <Cloud3DStage
        revealStartFrame={revealStartFrame}
        howStartFrame={howStartFrame}
        benefitsStartFrame={benefitsStartFrame}
        ctaStartFrame={ctaStartFrame}
      />

      {/* Top HUD Bar */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 56,
          right: 56,
          zIndex: 30,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 24, fontWeight: 800, color: "#E2E8F0", letterSpacing: 1.4 }}>
            @PAKGURUGAYENG
          </span>
          <span style={{ fontSize: 24, fontWeight: 800, color: MINT, letterSpacing: 1.2 }}>
            3D TECH #01 • CLOUD COMPUTING
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 99,
            background: "rgba(56,189,248,0.16)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${overallProgress * 100}%`,
              height: "100%",
              borderRadius: 99,
              background: "linear-gradient(90deg, #38BDF8, #34D399)",
            }}
          />
        </div>
      </div>

      {/* Transition Whoosh SFX */}
      <SfxCue name="whoosh" from={Math.max(0, revealStartFrame - 4)} volume={0.2} />
      <SfxCue name="whoosh" from={Math.max(0, howStartFrame - 4)} volume={0.2} />
      <SfxCue name="whoosh" from={Math.max(0, benefitsStartFrame - 4)} volume={0.2} />
      <SfxCue name="whoosh" from={Math.max(0, ctaStartFrame - 4)} volume={0.2} />

      {/* Synced Overlays + Audio + Captions */}
      {cloud3dData.scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);
        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            {renderOverlay(scene.id)}
            <Captions words={scene.words} accentColor={EMERALD} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
