import React from "react";
import wifiHackData from "../data/wifiHackData.json";
import { FONT_SANS } from "../lib/fonts";
import { VideoShell } from "../components/VideoShell";
import { TransitionSceneTimeline } from "../components/TransitionSceneTimeline";
import {
  WifiCtaScene,
  WifiEvilTwinScene,
  WifiHookScene,
  WifiMitmScene,
  WifiQuizScene,
  WifiTipsScene,
} from "./wifi-hack/WifiHackScenes";

export const WIFIHACK_TRANSITION_FRAMES = 10;

const renderWifiHackScene = (id: string) => {
  switch (id) {
    case "hook":
      return <WifiHookScene />;
    case "evil_twin":
      return <WifiEvilTwinScene />;
    case "mitm":
      return <WifiMitmScene />;
    case "quiz":
      return <WifiQuizScene />;
    case "tips":
      return <WifiTipsScene />;
    case "cta":
      return <WifiCtaScene />;
    default:
      return null;
  }
};

export const WifiHackVideo: React.FC = () => (
  <VideoShell
    background="#090F17"
    fontFamily={FONT_SANS}
    color="#F1F5F9"
    glowTop={{
      background:
        "radial-gradient(circle, rgba(244,63,94,0.14) 0%, rgba(56,189,248,0.08) 44%, rgba(9,15,23,0) 70%)",
      top: -220,
      width: 960,
      height: 960,
    }}
    glowBottom={{
      background:
        "radial-gradient(circle, rgba(52,211,153,0.13) 0%, rgba(56,189,248,0.06) 44%, rgba(9,15,23,0) 70%)",
      bottom: -240,
      width: 920,
      height: 920,
    }}
    glowMotion={{ period: 28, amplitude: 26 }}
    grid={{ lineColor: "rgba(148,163,184,0.035)", size: 72 }}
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
            color: "#FB7185",
            letterSpacing: 1.2,
          }}
        >
          KEAMANAN SIBER • WI-FI KAFE
        </span>
      ),
      progress: "linear-gradient(90deg, #FB7185, #FBBF24, #34D399)",
      track: "rgba(148,163,184,0.16)",
    }}
  >
    <TransitionSceneTimeline
      scenes={wifiHackData.scenes}
      transitionFrames={WIFIHACK_TRANSITION_FRAMES}
      renderScene={renderWifiHackScene}
      accent="#FB7185"
      whoosh={{ volume: 0.18 }}
    />
  </VideoShell>
);
