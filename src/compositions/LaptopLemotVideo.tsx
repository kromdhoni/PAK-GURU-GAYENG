import React from "react";
import laptopLemotData from "../data/laptopLemotData.json";
import { SceneTimeline } from "../components/SceneTimeline";
import { VideoShell } from "../components/VideoShell";
import {
  LaptopCtaScene,
  LaptopHookScene,
  Trick1DriverScene,
  Trick2TempScene,
  Trick3StartupScene,
} from "./laptop-lemot/LaptopScenes";

const renderLaptopScene = (id: string) => {
  switch (id) {
    case "hook":
      return <LaptopHookScene />;
    case "trick1":
      return <Trick1DriverScene />;
    case "trick2":
      return <Trick2TempScene />;
    case "trick3":
      return <Trick3StartupScene />;
    case "cta":
      return <LaptopCtaScene />;
    default:
      return null;
  }
};

export const LaptopLemotVideo: React.FC = () => {
  return (
    <VideoShell
      background="#0A110E"
      fontFamily="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      color="#F1F5F9"
      glowTop={{
        background:
          "radial-gradient(circle, rgba(52,211,153,0.16) 0%, rgba(16,185,129,0.08) 44%, rgba(10,17,14,0) 70%)",
        top: -220,
        width: 960,
        height: 960,
      }}
      glowBottom={{
        background:
          "radial-gradient(circle, rgba(110,231,183,0.14) 0%, rgba(52,211,153,0.06) 44%, rgba(10,17,14,0) 70%)",
        bottom: -240,
        width: 920,
        height: 920,
      }}
      glowMotion={{ period: 28, amplitude: 28 }}
      grid={{ lineColor: "rgba(110,231,183,0.03)", size: 72 }}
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
              color: "#6EE7B7",
              letterSpacing: 1.2,
            }}
          >
            TIPS TECH #01 • LAPTOP NGEBUT
          </span>
        ),
        progress: "linear-gradient(90deg, #10B981, #34D399, #6EE7B7)",
        track: "rgba(110,231,183,0.12)",
      }}
    >
      {/* Synced Scenes + Audio + Eye-Friendly Soft Emerald Captions */}
      <SceneTimeline
        scenes={laptopLemotData.scenes}
        renderScene={renderLaptopScene}
        accent="#34D399"
      />
    </VideoShell>
  );
};
