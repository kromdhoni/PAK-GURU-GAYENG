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
  BookOpen,
  Bug,
  CheckCircle2,
  Cpu,
  Sparkles,
} from "lucide-react";
import bug1947Data from "../data/bug1947Data.json";
import { FONT_MONO, FONT_SANS } from "../lib/fonts";
import { SfxCue } from "../lib/sfx";
import { Captions } from "../components/Captions";
import { Bug1947DioramaStage } from "./bug-1947-diorama/Bug1947DioramaStage";

const AMBER = "#F59E0B";
const EMERALD = "#10B981";
const CORAL = "#EF4444";

const DioramaTag: React.FC<{ label: string; accent?: string }> = ({
  label,
  accent = AMBER,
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

const SceneOverlay: React.FC<{ id: string }> = ({ id }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 15 } });

  if (id === "hook") {
    return (
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <DioramaTag label="DIORAMA 3D • KISAH NYATA 1947" accent={AMBER} />
        <div
          style={{
            opacity: s,
            transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
            padding: "18px 28px",
            borderRadius: 26,
            background: "rgba(15, 23, 42, 0.86)",
            border: "2px solid rgba(251, 191, 36, 0.6)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 52, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.1 }}>
            KENAPA ERROR DISEBUT
          </div>
          <div style={{ fontSize: 64, fontWeight: 900, color: "#FBBF24", lineHeight: 1.08 }}>
            &quot;BUG&quot; KOMPUTER? 🦋
          </div>
        </div>
      </div>
    );
  }

  if (id === "setup_1947") {
    return (
      <div style={{ position: "absolute", top: 170, left: 52, right: 52, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
        <SfxCue name="pop" from={8} volume={0.22} />
        <DioramaTag label="9 SEPT 1947 • HARVARD MARK II" accent={AMBER} />
        <div
          style={{
            padding: "14px 24px",
            borderRadius: 20,
            background: "rgba(15, 23, 42, 0.85)",
            color: "#F8FAFC",
            fontSize: 32,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Cpu size={32} color="#FBBF24" />
          Komputer Sebesar 1 Ruangan!
        </div>
      </div>
    );
  }

  if (id === "incident") {
    return (
      <div style={{ position: "absolute", top: 170, left: 52, right: 52, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
        <SfxCue name="click" from={16} volume={0.26} />
        <DioramaTag label="PANEL F • RELAY #70 ERROR!" accent={CORAL} />
        <div
          style={{
            padding: "14px 24px",
            borderRadius: 20,
            background: "rgba(127, 29, 29, 0.9)",
            border: "2px solid #F87171",
            color: "#FEF2F2",
            fontSize: 32,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <AlertTriangle size={32} color="#FCA5A5" />
          Komputer Raksasa Macet Total!
        </div>
      </div>
    );
  }

  if (id === "discovery") {
    return (
      <div style={{ position: "absolute", top: 170, left: 52, right: 52, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
        <SfxCue name="ding" from={12} volume={0.32} />
        <DioramaTag label="TERTANGKAP BASAH! 🦋" accent={AMBER} />
        <div
          style={{
            padding: "14px 24px",
            borderRadius: 20,
            background: "rgba(15, 23, 42, 0.88)",
            border: "2px solid #FBBF24",
            color: "#FEF3C7",
            fontSize: 32,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Bug size={32} color="#FBBF24" />
          Ngengat Asli Terjepit di Relay #70!
        </div>
      </div>
    );
  }

  if (id === "logbook") {
    return (
      <div style={{ position: "absolute", top: 170, left: 52, right: 52, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
        <SfxCue name="pop" from={12} volume={0.24} />
        <DioramaTag label="ARSIP MUSEUM SMITHSONIAN" accent={EMERALD} />
        <div
          style={{
            padding: "16px 24px",
            borderRadius: 22,
            background: "rgba(15, 23, 42, 0.88)",
            border: "2px solid #34D399",
            color: "#ECFDF5",
            fontSize: 28,
            fontWeight: 800,
            fontFamily: FONT_MONO,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <BookOpen size={30} color="#34D399" />
          &quot;First actual case of bug being found.&quot;
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "absolute", top: 170, left: 52, right: 52, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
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
          NEXT MAU KISAH DIORAMA 3D APA LAGI?
        </div>
        <div style={{ fontSize: 46, fontWeight: 900, color: "#FFFFFF" }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: "#BAE6FD" }}>
          <CheckCircle2 size={26} color="#34D399" />
          Follow untuk Kisah Nyata Teknologi 3D!
        </div>
      </div>
    </div>
  );
};

export const Bug1947Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });

  const sceneFrame = (id: string) => {
    const found = bug1947Data.scenes.find((s) => s.id === id);
    return found ? Math.round((found.globalStartMs / 1000) * fps) : 0;
  };

  const setupFrame = sceneFrame("setup_1947");
  const incidentFrame = sceneFrame("incident");
  const discoveryFrame = sceneFrame("discovery");
  const logbookFrame = sceneFrame("logbook");
  const ctaFrame = sceneFrame("cta");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FDE68A",
        fontFamily: FONT_SANS,
        color: "#0F172A",
        overflow: "hidden",
      }}
    >
      {/* Continuous Warm 3D Harvard Lab Diorama with Paper-Cutout Pak Guru Gayeng */}
      <Bug1947DioramaStage
        setupFrame={setupFrame}
        incidentFrame={incidentFrame}
        discoveryFrame={discoveryFrame}
        logbookFrame={logbookFrame}
        ctaFrame={ctaFrame}
      />

      {/* Persistent Watermark + Progress Bar (Opsi B) */}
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
          <span style={{ fontSize: 22, fontWeight: 800, color: "#FBBF24", letterSpacing: 1.2 }}>
            DIORAMA 3D • BUG 1947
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
              background: "linear-gradient(90deg, #F59E0B, #EF4444, #10B981)",
            }}
          />
        </div>
      </div>

      {/* Smooth Transition Whoosh SFX */}
      <SfxCue name="whoosh" from={Math.max(0, setupFrame - 4)} volume={0.18} />
      <SfxCue name="whoosh" from={Math.max(0, incidentFrame - 4)} volume={0.18} />
      <SfxCue name="whoosh" from={Math.max(0, discoveryFrame - 4)} volume={0.18} />
      <SfxCue name="whoosh" from={Math.max(0, logbookFrame - 4)} volume={0.18} />
      <SfxCue name="whoosh" from={Math.max(0, ctaFrame - 4)} volume={0.18} />

      {/* Synced Audio + Scene Tags + Dynamic TikTok Captions */}
      {bug1947Data.scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);
        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            <SceneOverlay id={scene.id} />
            <Captions words={scene.words} accentColor="#F59E0B" />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
