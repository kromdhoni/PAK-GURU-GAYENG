import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import klikLinkData from "../data/klikLinkData.json";
import { SceneTimeline } from "../components/SceneTimeline";
import { VideoShell } from "../components/VideoShell";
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
  const { durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });
  const simulatedMs = Math.min(980, Math.round(overallProgress * 980));

  return (
    <VideoShell
      background="#050814"
      fontFamily="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      color="#F8FAFC"
      glowTop={{
        background:
          "radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(168,85,247,0.14) 42%, rgba(5,8,20,0) 70%)",
        top: -220,
        width: 960,
        height: 960,
      }}
      glowBottom={{
        background:
          "radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(56,189,248,0.1) 42%, rgba(5,8,20,0) 70%)",
        bottom: -260,
        width: 900,
        height: 900,
      }}
      glowMotion={{ period: 24, amplitude: 40 }}
      grid={{ lineColor: "rgba(255,255,255,0.03)", size: 64 }}
      hud={{
        left: (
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
        ),
        right: (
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
        ),
        progress: "linear-gradient(90deg, #38BDF8, #A855F7, #34D399)",
        track: "rgba(255,255,255,0.1)",
      }}
    >
      {/* Synced Scenes + Audio + TikTok Captions */}
      <SceneTimeline
        scenes={klikLinkData.scenes}
        renderScene={renderSceneVisual}
        accent={(id) => SCENE_ACCENTS[id]}
        defaultAccent="#38BDF8"
      />
    </VideoShell>
  );
};
