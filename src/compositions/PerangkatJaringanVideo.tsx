import React from "react";
import perangkatJaringanData from "../data/perangkatJaringanData.json";
import { SceneTimeline } from "../components/SceneTimeline";
import { VideoShell } from "../components/VideoShell";
import {
  ApScene,
  HubSwitchScene,
  NetCtaScene,
  NetHookScene,
  QuizScene,
  RouterScene,
} from "./perangkat-jaringan/NetDevScenes";

const SCENE_ACCENTS: Record<string, string> = {
  hook: "#38BDF8",
  hub_switch: "#34D399",
  router: "#F59E0B",
  ap: "#38BDF8",
  quiz: "#FACC15",
  cta: "#34D399",
};

const renderNetDevScene = (id: string) => {
  switch (id) {
    case "hook":
      return <NetHookScene />;
    case "hub_switch":
      return <HubSwitchScene />;
    case "router":
      return <RouterScene />;
    case "ap":
      return <ApScene />;
    case "quiz":
      return <QuizScene />;
    case "cta":
      return <NetCtaScene />;
    default:
      return null;
  }
};

export const PerangkatJaringanVideo: React.FC = () => {
  return (
    <VideoShell
      background="#050914"
      fontFamily="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      color="#F8FAFC"
      glowTop={{
        background:
          "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(16,185,129,0.12) 42%, rgba(5,9,20,0) 70%)",
        top: -220,
        width: 960,
        height: 960,
      }}
      glowBottom={{
        background:
          "radial-gradient(circle, rgba(245,158,11,0.18) 0%, rgba(244,63,94,0.1) 42%, rgba(5,9,20,0) 70%)",
        bottom: -240,
        width: 920,
        height: 920,
      }}
      glowMotion={{ period: 24, amplitude: 34 }}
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
              color: "#34D399",
              letterSpacing: 1.2,
            }}
          >
            EPS 04 • PERANGKAT JARINGAN
          </span>
        ),
        progress:
          "linear-gradient(90deg, #F43F5E, #F59E0B, #34D399, #38BDF8)",
        track: "rgba(255,255,255,0.1)",
      }}
    >
      {/* Synced Scenes + Audio + TikTok Captions */}
      <SceneTimeline
        scenes={perangkatJaringanData.scenes}
        renderScene={renderNetDevScene}
        accent={(id) => SCENE_ACCENTS[id]}
        defaultAccent="#38BDF8"
      />
    </VideoShell>
  );
};
