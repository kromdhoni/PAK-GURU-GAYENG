import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import phishingData from "../data/phishingData.json";
import { FONT_SANS } from "../lib/fonts";
import { SfxCue } from "../lib/sfx";
import { Captions } from "../components/Captions";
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

export const PhishingVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });
  const glowFloat = Math.sin(frame / 28) * 26;

  // Compute transition trigger frames for whoosh SFX
  const whooshFrames: number[] = [];
  let cursor = 0;
  phishingData.scenes.forEach((s, idx) => {
    const dur = Math.round((s.durationMs / 1000) * fps);
    if (idx < phishingData.scenes.length - 1) {
      cursor += dur - TRANSITION_FRAMES;
      whooshFrames.push(cursor);
    }
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0A110E",
        fontFamily: FONT_SANS,
        color: "#F1F5F9",
        overflow: "hidden",
      }}
    >
      {/* Soft Emerald Eye-Friendly Ambient Glows */}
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

      {/* Soft Forest Grid */}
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
              fontWeight: 800,
              color: "#E2E8F0",
              letterSpacing: 1.4,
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
            TIPS TECH #02 • ANTI PHISHING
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

      {/* Transition Whoosh SFX */}
      {whooshFrames.map((f) => (
        <SfxCue key={f} name="whoosh" from={f} volume={0.18} />
      ))}

      {/* Smooth Cinematic Scene Transitions */}
      <TransitionSeries>
        {phishingData.scenes.map((scene, idx) => {
          const duration = Math.round((scene.durationMs / 1000) * fps);
          const isLast = idx === phishingData.scenes.length - 1;
          const presentation =
            idx % 2 === 0 ? slide({ direction: "from-right" }) : fade();

          return (
            <React.Fragment key={scene.id}>
              <TransitionSeries.Sequence durationInFrames={duration}>
                <Audio src={staticFile(scene.audioFile)} />
                {renderPhishingScene(scene.id)}
                <Captions words={scene.words} accentColor="#34D399" />
              </TransitionSeries.Sequence>
              {!isLast && (
                <TransitionSeries.Transition
                  presentation={presentation}
                  timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
