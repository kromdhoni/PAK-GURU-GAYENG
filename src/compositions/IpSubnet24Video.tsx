import React from "react";
import ipSubnet24Data from "../data/ipSubnet24Data.json";
import { FONT_SANS } from "../lib/fonts";
import { VideoShell } from "../components/VideoShell";
import { TransitionSceneTimeline } from "../components/TransitionSceneTimeline";
import {
  IpAnatomyScene,
  IpConflictScene,
  IpCtaScene,
  IpHookScene,
  IpQuizScene,
  IpRange254Scene,
} from "./ip-subnet-24/IpSubnet24Scenes";

export const IP24_TRANSITION_FRAMES = 10;

const renderIp24Scene = (id: string) => {
  switch (id) {
    case "hook":
      return <IpHookScene />;
    case "anatomy":
      return <IpAnatomyScene />;
    case "conflict":
      return <IpConflictScene />;
    case "range_254":
      return <IpRange254Scene />;
    case "quiz":
      return <IpQuizScene />;
    case "cta":
      return <IpCtaScene />;
    default:
      return null;
  }
};

export const IpSubnet24Video: React.FC = () => (
  <VideoShell
    background="#081014"
    fontFamily={FONT_SANS}
    color="#F1F5F9"
    glowTop={{
      background:
        "radial-gradient(circle, rgba(52,211,153,0.16) 0%, rgba(56,189,248,0.08) 44%, rgba(8,16,20,0) 70%)",
      top: -220,
      width: 960,
      height: 960,
    }}
    glowBottom={{
      background:
        "radial-gradient(circle, rgba(56,189,248,0.14) 0%, rgba(168,85,247,0.06) 44%, rgba(8,16,20,0) 70%)",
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
          MATERI TJKT • IP &amp; SUBNET /24
        </span>
      ),
      progress: "linear-gradient(90deg, #38BDF8, #34D399, #FBBF24)",
      track: "rgba(110,231,183,0.12)",
    }}
  >
    <TransitionSceneTimeline
      scenes={ipSubnet24Data.scenes}
      transitionFrames={IP24_TRANSITION_FRAMES}
      renderScene={renderIp24Scene}
      accent="#34D399"
      whoosh={{ volume: 0.18 }}
    />
  </VideoShell>
);
