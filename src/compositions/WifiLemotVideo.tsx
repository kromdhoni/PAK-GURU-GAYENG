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
import wifiLemotData from "../data/wifiLemotData.json";
import { Captions } from "../components/Captions";
import {
  WifiBandsScene,
  WifiCtaScene,
  WifiHookScene,
  WifiTipsScene,
  WifiWallsScene,
} from "./wifi-lemot/WifiScenes";

const SCENE_ACCENTS: Record<string, string> = {
  hook: "#F43F5E",
  walls: "#F59E0B",
  bands: "#A855F7",
  tips: "#34D399",
  cta: "#38BDF8",
};

const renderWifiScene = (id: string) => {
  switch (id) {
    case "hook":
      return <WifiHookScene />;
    case "walls":
      return <WifiWallsScene />;
    case "bands":
      return <WifiBandsScene />;
    case "tips":
      return <WifiTipsScene />;
    case "cta":
      return <WifiCtaScene />;
    default:
      return null;
  }
};

export const WifiLemotVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });
  const glowFloat = Math.sin(frame / 24) * 36;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060913",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        color: "#F8FAFC",
        overflow: "hidden",
      }}
    >
      {/* Fast-Rendering Ambient Radial Glows (no CSS blur) */}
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
            "radial-gradient(circle, rgba(244,63,94,0.22) 0%, rgba(168,85,247,0.14) 42%, rgba(6,9,19,0) 70%)",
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
            "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(16,185,129,0.12) 42%, rgba(6,9,19,0) 70%)",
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
              color: "#38BDF8",
              letterSpacing: 1.2,
            }}
          >
            EPS 02 • WI-FI &amp; SINYAL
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
              background: "linear-gradient(90deg, #F43F5E, #A855F7, #34D399)",
            }}
          />
        </div>
      </div>

      {/* Synced Scenes + Audio + TikTok Captions */}
      {wifiLemotData.scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);
        const accent = SCENE_ACCENTS[scene.id] ?? "#38BDF8";

        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            {renderWifiScene(scene.id)}
            <Captions words={scene.words} accentColor={accent} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
