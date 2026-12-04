import React from "react";
import kabelCrossoverData from "../data/kabelCrossoverData.json";
import { FONT_SANS } from "../lib/fonts";
import { VideoShell } from "../components/VideoShell";
import { TransitionSceneTimeline } from "../components/TransitionSceneTimeline";
import {
  CrossoverCtaScene,
  CrossoverFungsiScene,
  CrossoverHookScene,
  CrossoverTesterScene,
  UrutanT568AScene,
} from "./kabel-crossover/KabelCrossoverScenes";

export const CROSSOVER_TRANSITION_FRAMES = 10;

const renderCrossoverScene = (id: string) => {
  switch (id) {
    case "hook":
      return <CrossoverHookScene />;
    case "fungsi":
      return <CrossoverFungsiScene />;
    case "urutan_a":
      return <UrutanT568AScene />;
    case "tester":
      return <CrossoverTesterScene />;
    case "cta":
      return <CrossoverCtaScene />;
    default:
      return null;
  }
};

export const KabelCrossoverVideo: React.FC = () => (
  <VideoShell
    background="#081016"
    fontFamily={FONT_SANS}
    color="#F1F5F9"
    glowTop={{
      background:
        "radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(52,211,153,0.08) 44%, rgba(8,16,22,0) 70%)",
      top: -220,
      width: 960,
      height: 960,
    }}
    glowBottom={{
      background:
        "radial-gradient(circle, rgba(52,211,153,0.14) 0%, rgba(56,189,248,0.06) 44%, rgba(8,16,22,0) 70%)",
      bottom: -240,
      width: 920,
      height: 920,
    }}
    glowMotion={{ period: 28, amplitude: 26 }}
    grid={{ lineColor: "rgba(56,189,248,0.03)", size: 72 }}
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
            color: "#38BDF8",
            letterSpacing: 1.2,
          }}
        >
          PRAKTIK TJKT • KABEL CROSSOVER
        </span>
      ),
      progress: "linear-gradient(90deg, #38BDF8, #34D399, #FBBF24)",
      track: "rgba(56,189,248,0.12)",
    }}
  >
    <TransitionSceneTimeline
      scenes={kabelCrossoverData.scenes}
      transitionFrames={CROSSOVER_TRANSITION_FRAMES}
      renderScene={renderCrossoverScene}
      accent="#38BDF8"
      whoosh={{ volume: 0.18 }}
    />
  </VideoShell>
);
