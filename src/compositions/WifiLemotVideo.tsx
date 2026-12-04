import React from "react";
import wifiLemotData from "../data/wifiLemotData.json";
import { SceneTimeline } from "../components/SceneTimeline";
import { VideoShell } from "../components/VideoShell";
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
  return (
    <VideoShell
      background="#060913"
      fontFamily="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      color="#F8FAFC"
      glowTop={{
        background:
          "radial-gradient(circle, rgba(244,63,94,0.22) 0%, rgba(168,85,247,0.14) 42%, rgba(6,9,19,0) 70%)",
        top: -220,
        width: 960,
        height: 960,
      }}
      glowBottom={{
        background:
          "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(16,185,129,0.12) 42%, rgba(6,9,19,0) 70%)",
        bottom: -240,
        width: 920,
        height: 920,
      }}
      glowMotion={{ period: 24, amplitude: 36 }}
      grid={{ lineColor: "rgba(255,255,255,0.03)", size: 64 }}
      hud={{
        left: (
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
        ),
        right: (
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
        ),
        progress: "linear-gradient(90deg, #F43F5E, #A855F7, #34D399)",
        track: "rgba(255,255,255,0.1)",
      }}
    >
      {/* Synced Scenes + Audio + TikTok Captions */}
      <SceneTimeline
        scenes={wifiLemotData.scenes}
        renderScene={renderWifiScene}
        accent={(id) => SCENE_ACCENTS[id]}
        defaultAccent="#38BDF8"
      />
    </VideoShell>
  );
};
