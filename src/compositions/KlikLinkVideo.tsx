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
import klikLinkData from "../data/klikLinkData.json";
import { Captions } from "../components/Captions";
import {
  DnsScene,
  HookScene,
  HttpsScene,
  RenderScene,
  ServerScene,
} from "./klik-link/Scenes";

const SCENE_ACCENTS: Record<string, string> = {
  hook: "#38BDF8",
  dns: "#F59E0B",
  https: "#34D399",
  server: "#A855F7",
  render: "#38BDF8",
};

const renderSceneVisual = (id: string) => {
  switch (id) {
    case "hook":
      return <HookScene />;
    case "dns":
      return <DnsScene />;
    case "https":
      return <HttpsScene />;
    case "server":
      return <ServerScene />;
    case "render":
      return <RenderScene />;
    default:
      return null;
  }
};

export const KlikLinkVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });
  const simulatedMs = Math.min(980, Math.round(overallProgress * 980));

  const glowFloat = Math.sin(frame / 24) * 40;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050814",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        color: "#F8FAFC",
        overflow: "hidden",
      }}
    >
      {/* Ambient Cyber Glows */}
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
            "radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(168,85,247,0.14) 42%, rgba(5,8,20,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -260 - glowFloat,
          left: "50%",
          width: 900,
          height: 900,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(56,189,248,0.1) 42%, rgba(5,8,20,0) 70%)",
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

      {/* Top HUD Progress Bar */}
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
              fontWeight: 800,
              color: "#94A3B8",
              letterSpacing: 1.5,
            }}
          >
            TJKT • CARA KERJA INTERNET
          </span>
          <span
            style={{
              fontSize: 26,
              fontWeight: 900,
              color: "#38BDF8",
              fontFamily: "Consolas, monospace",
            }}
          >
            {String(simulatedMs).padStart(3, "0")} ms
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
              background: "linear-gradient(90deg, #38BDF8, #A855F7, #34D399)",
            }}
          />
        </div>
      </div>

      {/* Synced Scenes + Audio + TikTok Captions */}
      {klikLinkData.scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);
        const accent = SCENE_ACCENTS[scene.id] ?? "#38BDF8";

        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            {renderSceneVisual(scene.id)}
            <Captions words={scene.words} accentColor={accent} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
