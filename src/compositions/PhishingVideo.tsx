import React from "react";
import phishingData from "../data/phishingData.json";
import { FONT_SANS } from "../lib/fonts";
import { VideoShell } from "../components/VideoShell";
import { TransitionSceneTimeline } from "../components/TransitionSceneTimeline";
import {
  PhishingCheck1Scene,
  PhishingCheck2Scene,
  PhishingCheck3Scene,
  PhishingCtaScene,
  PhishingHookScene,
  PhishingQuizScene,
} from "./phishing/PhishingScenes";

export const TRANSITION_FRAMES = 10;

const renderPhishingScene = (id: string) => {
  switch (id) {
    case "hook":
      return <PhishingHookScene />;
    case "check1":
      return <PhishingCheck1Scene />;
    case "check2":
      return <PhishingCheck2Scene />;
    case "check3":
      return <PhishingCheck3Scene />;
    case "quiz":
      return <PhishingQuizScene />;
    case "cta":
      return <PhishingCtaScene />;
    default:
      return null;
  }
};

export const PhishingVideo: React.FC = () => (
  <VideoShell
    background="#0A110E"
    fontFamily={FONT_SANS}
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
    glowMotion={{ period: 28, amplitude: 26 }}
    grid={{ lineColor: "rgba(110,231,183,0.03)", size: 72 }}
    hud={{
      left: (
        <span
          style={{
            fontSize: 24,
            fontWeight: 800,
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
          TIPS TECH #02 • ANTI PHISHING
        </span>
      ),
      progress: "linear-gradient(90deg, #10B981, #34D399, #6EE7B7)",
      track: "rgba(110,231,183,0.12)",
    }}
  >
    <TransitionSceneTimeline
      scenes={phishingData.scenes}
      transitionFrames={TRANSITION_FRAMES}
      renderScene={renderPhishingScene}
      accent="#34D399"
      whoosh={{ volume: 0.18 }}
    />
  </VideoShell>
);
