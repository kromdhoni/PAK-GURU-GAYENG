import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import perangkatJaringanData from "../data/perangkatJaringanData.json";
import { Captions } from "../components/Captions";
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
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });
  const glowFloat = Math.sin(frame / 24) * 34;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050914",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        color: "#F8FAFC",
        overflow: "hidden",
      }}
    >
      {/* Fast Ambient Radial Glows */}
      <div
        style={{
          position: "absolute",
          top: -220 + glowFloat,
          left: "50%",
          width: 960,
          height: 960,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(16,185,129,0.12) 42%, rgba(5,9,20,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -240 - glowFloat,
          left: "50%",
          width: 920,
          height: 920,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245,158,11,0.18) 0%, rgba(244,63,94,0.1) 42%, rgba(5,9,20,0) 70%)",
        }}
      />

      {/* Tech Grid Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Top HUD Branding Bar */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 56,
          right: 56,
          zIndex: 30,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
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
        </div>
        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 99,
            background: "rgba(255,255,255,0.1)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${overallProgress * 100}%`,
              height: "100%",
              borderRadius: 99,
              background:
                "linear-gradient(90deg, #F43F5E, #F59E0B, #34D399, #38BDF8)",
            }}
          />
        </div>
      </div>

      {/* Synced Scenes + Audio + TikTok Captions */}
      {perangkatJaringanData.scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);
        const accent = SCENE_ACCENTS[scene.id] ?? "#38BDF8";

        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            {renderNetDevScene(scene.id)}
            <Captions words={scene.words} accentColor={accent} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
