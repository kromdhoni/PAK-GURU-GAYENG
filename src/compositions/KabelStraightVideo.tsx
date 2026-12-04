import React from "react";
import kabelStraightData from "../data/kabelStraightData.json";
import { FONT_SANS } from "../lib/fonts";
import { VideoShell } from "../components/VideoShell";
import { TransitionSceneTimeline } from "../components/TransitionSceneTimeline";
import {
  AlatScene,
  CrimpingScene,
  LanTesterScene,
  StraightCtaScene,
  StraightHookScene,
  UrutanT568BScene,
} from "./kabel-straight/KabelStraightScenes";

export const STRAIGHT_TRANSITION_FRAMES = 10;

const renderStraightScene = (id: string) => {
  switch (id) {
    case "hook":
      return <StraightHookScene />;
    case "alat":
      return <AlatScene />;
    case "urutan":
      return <UrutanT568BScene />;
    case "crimping":
      return <CrimpingScene />;
    case "tester":
      return <LanTesterScene />;
    case "cta":
      return <StraightCtaScene />;
    default:
      return null;
  }
};

export const KabelStraightVideo: React.FC = () => (
  <VideoShell
    background="#0A110E"
    fontFamily={FONT_SANS}
    color="#F1F5F9"
    glowTop={{
      background:
        "radial-gradient(circle, rgba(52,211,153,0.16) 0%, rgba(56,189,248,0.08) 44%, rgba(10,17,14,0) 70%)",
      top: -220,
      width: 960,
      height: 960,
    }}
    glowBottom={{
      background:
        "radial-gradient(circle, rgba(56,189,248,0.14) 0%, rgba(52,211,153,0.06) 44%, rgba(10,17,14,0) 70%)",
      bottom: -240,
      width: 920,
      height: 920,
    }}
    glowMotion={{ period: 28, amplitude: 26 }}
    grid={{ lineColor: "rgba(110,231,183,0.03)", size: 72 }}
    hud={{
      left: (
        <span
          style={{
            fontSize: 24,
            fontWeight: 900,
            color: "#E2E8F0",
            letterSpacing: 1.4,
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
          PRAKTIK TJKT • KABEL STRAIGHT
        </span>
      ),
      progress: "linear-gradient(90deg, #10B981, #34D399, #38BDF8)",
      track: "rgba(110,231,183,0.12)",
    }}
  >
    <TransitionSceneTimeline
      scenes={kabelStraightData.scenes}
      transitionFrames={STRAIGHT_TRANSITION_FRAMES}
      renderScene={renderStraightScene}
      accent="#34D399"
      whoosh={{ volume: 0.18 }}
    />
  </VideoShell>
);
