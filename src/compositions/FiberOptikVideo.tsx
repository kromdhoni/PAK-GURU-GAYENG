import React from "react";
import fiberOptikData from "../data/fiberOptikData.json";
import { SceneTimeline } from "../components/SceneTimeline";
import { VideoShell } from "../components/VideoShell";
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
  return (
    <VideoShell
      background="#050914"
      fontFamily="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      color="#F8FAFC"
      glowTop={{
        background:
          "radial-gradient(circle, rgba(56,189,248,0.24) 0%, rgba(250,204,21,0.1) 42%, rgba(5,9,20,0) 70%)",
        top: -220,
        width: 960,
        height: 960,
      }}
      glowBottom={{
        background:
          "radial-gradient(circle, rgba(168,85,247,0.2) 0%, rgba(52,211,153,0.12) 42%, rgba(5,9,20,0) 70%)",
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
              color: "#FACC15",
              letterSpacing: 1.2,
            }}
          >
            EPS 03 • FIBER OPTIK
          </span>
        ),
        progress: "linear-gradient(90deg, #38BDF8, #FACC15, #34D399)",
        track: "rgba(255,255,255,0.1)",
      }}
    >
      {/* Synced Scenes + Audio + TikTok Captions */}
      <SceneTimeline
        scenes={fiberOptikData.scenes}
        renderScene={renderFiberScene}
        accent={(id) => SCENE_ACCENTS[id]}
        defaultAccent="#38BDF8"
      />
    </VideoShell>
  );
};
