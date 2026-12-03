import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Sparkles, Zap, Film } from "lucide-react";

const CARDS = [
  {
    icon: Zap,
    title: "Animasi Spring Halus",
    desc: "Gerakan luwes 9:16 siap FYP",
    accent: "#38BDF8",
  },
  {
    icon: Sparkles,
    title: "Kinetic Typography",
    desc: "Teks sinkron dengan narasi & beat",
    accent: "#A855F7",
  },
  {
    icon: Film,
    title: "Render MP4 1080x1920",
    desc: "Langsung export kualitas tajam",
    accent: "#34D399",
  },
];

export const TikTokStarter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  const titleProgress = spring({
    frame: frame - 12,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const titleY = interpolate(titleProgress, [0, 1], [60, 0]);
  const titleOpacity = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowPulse = interpolate(
    Math.sin(frame / 18),
    [-1, 1],
    [0.25, 0.45]
  );

  const outroOpacity = interpolate(frame, [215, 240], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#07090F",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        color: "#F8FAFC",
        overflow: "hidden",
        opacity: outroOpacity,
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: "50%",
          width: 900,
          height: 900,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(168,85,247,0.2) 45%, rgba(7,9,15,0) 70%)",
          opacity: glowPulse,
          filter: "blur(40px)",
        }}
      />

      {/* Subtle Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Main Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          padding: "120px 72px",
          gap: 48,
        }}
      >
        {/* Top Badge */}
        <div
          style={{
            transform: `scale(${badgeScale})`,
            padding: "14px 32px",
            borderRadius: 999,
            background: "rgba(56, 189, 248, 0.14)",
            border: "1px solid rgba(56, 189, 248, 0.45)",
            color: "#7DD3FC",
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Remotion Studio Ready
        </div>

        {/* Main Headline */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            textAlign: "center",
            lineHeight: 1.08,
          }}
        >
          <div style={{ fontSize: 92, fontWeight: 900, letterSpacing: -2 }}>
            MOTION GRAPHIC
          </div>
          <div
            style={{
              fontSize: 92,
              fontWeight: 900,
              letterSpacing: -2,
              background: "linear-gradient(90deg, #38BDF8, #A855F7, #34D399)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ALA TIKTOK
          </div>
        </div>

        {/* Animated Feature Cards */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            marginTop: 24,
          }}
        >
          {CARDS.map((card, index) => {
            const delay = 40 + index * 22;
            const progress = spring({
              frame: frame - delay,
              fps,
              config: { damping: 14, stiffness: 140 },
            });
            const translateX = interpolate(progress, [0, 1], [-80, 0]);
            const opacity = interpolate(frame, [delay, delay + 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                style={{
                  opacity,
                  transform: `translateX(${translateX}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  padding: "32px 36px",
                  borderRadius: 28,
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 22,
                    background: `${card.accent}22`,
                    border: `1px solid ${card.accent}66`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={42} color={card.accent} strokeWidth={2.2} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontSize: 38, fontWeight: 800 }}>
                    {card.title}
                  </div>
                  <div style={{ fontSize: 28, color: "#94A3B8" }}>
                    {card.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
