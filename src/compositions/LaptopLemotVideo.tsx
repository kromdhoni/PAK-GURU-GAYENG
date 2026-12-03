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
import laptopLemotData from "../data/laptopLemotData.json";
import { Captions } from "../components/Captions";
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
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });
  const glowFloat = Math.sin(frame / 28) * 28;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0A110E",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        color: "#F1F5F9",
        overflow: "hidden",
      }}
    >
      {/* Calm Soft Emerald Ambient Glows (Eye-Friendly) */}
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
            "radial-gradient(circle, rgba(52,211,153,0.16) 0%, rgba(16,185,129,0.08) 44%, rgba(10,17,14,0) 70%)",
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
            "radial-gradient(circle, rgba(110,231,183,0.14) 0%, rgba(52,211,153,0.06) 44%, rgba(10,17,14,0) 70%)",
        }}
      />

      {/* Ultra-Subtle Soft Forest Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(110,231,183,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,183,0.03) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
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
              color: "#6EE7B7",
              letterSpacing: 1.2,
            }}
          >
            TIPS TECH #01 • LAPTOP NGEBUT
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 99,
            background: "rgba(110,231,183,0.12)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${overallProgress * 100}%`,
              height: "100%",
              borderRadius: 99,
              background: "linear-gradient(90deg, #10B981, #34D399, #6EE7B7)",
            }}
          />
        </div>
      </div>

      {/* Synced Scenes + Audio + Eye-Friendly Soft Emerald Captions */}
      {laptopLemotData.scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);

        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            {renderLaptopScene(scene.id)}
            <Captions words={scene.words} accentColor="#34D399" />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
