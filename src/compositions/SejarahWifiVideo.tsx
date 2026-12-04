import React from "react";
import sejarahWifiData from "../data/sejarahWifiData.json";
import { FONT_SANS } from "../lib/fonts";
import { VideoShell } from "../components/VideoShell";
import { TransitionSceneTimeline } from "../components/TransitionSceneTimeline";
import {
  ArpanetScene,
  HistoryCtaScene,
  HistoryHookScene,
  TimelineScene,
  WifiBlackholeScene,
  WwwScene,
} from "./sejarah-wifi/HistoryScenes";

export const HISTORY_TRANSITION_FRAMES = 10;

const renderHistoryScene = (id: string) => {
  switch (id) {
    case "hook":
      return <HistoryHookScene />;
    case "arpanet":
      return <ArpanetScene />;
    case "www":
      return <WwwScene />;
    case "wifi_blackhole":
      return <WifiBlackholeScene />;
    case "timeline":
      return <TimelineScene />;
    case "cta":
      return <HistoryCtaScene />;
    default:
      return null;
  }
};

export const SejarahWifiVideo: React.FC = () => (
  <VideoShell
    background="#070D14"
    fontFamily={FONT_SANS}
    color="#F1F5F9"
    glowTop={{
      background:
        "radial-gradient(circle, rgba(251,191,36,0.14) 0%, rgba(56,189,248,0.08) 44%, rgba(7,13,20,0) 70%)",
      top: -220,
      width: 960,
      height: 960,
    }}
    glowBottom={{
      background:
        "radial-gradient(circle, rgba(52,211,153,0.14) 0%, rgba(56,189,248,0.06) 44%, rgba(7,13,20,0) 70%)",
      bottom: -240,
      width: 920,
      height: 920,
    }}
    glowMotion={{ period: 28, amplitude: 26 }}
    grid={{ lineColor: "rgba(255,255,255,0.028)", size: 72 }}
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
            color: "#FBBF24",
            letterSpacing: 1.2,
          }}
        >
          KISAH TECH #01 • SEJARAH WI-FI
        </span>
      ),
      progress: "linear-gradient(90deg, #FBBF24, #38BDF8, #34D399)",
      track: "rgba(251,191,36,0.12)",
    }}
  >
    <TransitionSceneTimeline
      scenes={sejarahWifiData.scenes}
      transitionFrames={HISTORY_TRANSITION_FRAMES}
      renderScene={renderHistoryScene}
      accent="#FBBF24"
      whoosh={{ volume: 0.18 }}
    />
  </VideoShell>
);
