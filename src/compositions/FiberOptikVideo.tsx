import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import fiberOptikData from "../data/fiberOptikData.json";
import { Captions } from "../components/Captions";
import {
  FiberCompareScene,
  FiberCtaScene,
  FiberHookScene,
  FiberReflectionScene,
  FiberStructureScene,
} from "./fiber-optik/FiberScenes";

const SCENE_ACCENTS: Record<string, string> = {
  hook: "#38BDF8",
  structure: "#A855F7",
  reflection: "#FACC15",
  compare: "#34D399",
  cta: "#38BDF8",
};

const renderFiberScene = (id: string) => {
  switch (id) {
    case "hook":
      return <FiberHookScene />;
    case "structure":
      return <FiberStructureScene />;
    case "reflection":
      return <FiberReflectionScene />;
    case "compare":
      return <FiberCompareScene />;
    case "cta":
      return <FiberCtaScene />;
    default:
      return null;
  }
};

export const FiberOptikVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });
  const glowFloat = Math.sin(frame / 24) * 36;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050914",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        color: "#F8FAFC",
        overflow: "hidden",
      }}
    >
      {/* Fast-Rendering Ambient Radial Glows */}
      <div
        style={{
          position: "absolute",
          top: -220 + glowFloat,
          left: "50%",
          width: 960,
          height: 960,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56,189,248,0.24) 0%, rgba(250,204,21,0.1) 42%, rgba(5,9,20,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -240 - glowFloat,
          left: "50%",
          width: 920,
          height: 920,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(168,85,247,0.2) 0%, rgba(52,211,153,0.12) 42%, rgba(5,9,20,0) 70%)",
        }}
      />

      {/* Tech Grid Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Top HUD Branding Bar */}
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: "#E2E8F0",
              letterSpacing: 1.5,
            }}
          >
            @PAKGURUGAYENG
          </span>
          <span
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: "#FACC15",
              letterSpacing: 1.2,
            }}
          >
            EPS 03 • FIBER OPTIK
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 99,
            background: "rgba(255,255,255,0.1)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${overallProgress * 100}%`,
              height: "100%",
              borderRadius: 99,
              background: "linear-gradient(90deg, #38BDF8, #FACC15, #34D399)",
            }}
          />
        </div>
      </div>

      {/* Synced Scenes + Audio + TikTok Captions */}
      {fiberOptikData.scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);
        const accent = SCENE_ACCENTS[scene.id] ?? "#38BDF8";

        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            {renderFiberScene(scene.id)}
            <Captions words={scene.words} accentColor={accent} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
