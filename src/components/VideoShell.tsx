import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../lib/theme";

export type GlowSpec = {
  background: string;
  top?: number;
  bottom?: number;
  width: number;
  height: number;
};

export type VideoShellProps = {
  background: string;
  fontFamily?: string; // default theme.fontUI
  color?: string; // default theme.textMain
  glowTop: GlowSpec; // top = offset awal (mis. -220), glowFloat ditambahkan
  glowBottom: GlowSpec; // bottom = offset awal (mis. -240), glowFloat dikurangkan
  glowMotion?: { period: number; amplitude: number }; // default { period: 24, amplitude: 36 }
  grid?: { lineColor: string; size: number } | null;
  hud?: {
    left: React.ReactNode;
    right: React.ReactNode;
    progress: string;
    track?: string;
  };
  children: React.ReactNode;
};

const DEFAULT_GLOW_MOTION = { period: 24, amplitude: 36 };
const DEFAULT_HUD_TRACK = "rgba(255,255,255,0.1)";

const renderGlow = (
  spec: GlowSpec,
  kind: "top" | "bottom",
  glowFloat: number
): React.ReactElement => {
  const style: React.CSSProperties = {
    position: "absolute",
    left: "50%",
    width: spec.width,
    height: spec.height,
    transform: "translateX(-50%)",
    borderRadius: "50%",
    background: spec.background,
  };
  const hasExplicitOffset = spec.top !== undefined || spec.bottom !== undefined;
  if (spec.top !== undefined) style.top = spec.top + glowFloat;
  if (spec.bottom !== undefined) style.bottom = spec.bottom - glowFloat;
  if (!hasExplicitOffset) {
    if (kind === "top") style.top = -220 + glowFloat;
    else style.bottom = -240 - glowFloat;
  }
  return <div style={style} />;
};

export const VideoShell: React.FC<VideoShellProps> = ({
  background,
  fontFamily = theme.fontUI,
  color = theme.textMain,
  glowTop,
  glowBottom,
  glowMotion = DEFAULT_GLOW_MOTION,
  grid = null,
  hud,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });
  const glowFloat = Math.sin(frame / glowMotion.period) * glowMotion.amplitude;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: background,
        fontFamily,
        color,
        overflow: "hidden",
      }}
    >
      {/* Ambient Radial Glows */}
      {renderGlow(glowTop, "top", glowFloat)}
      {renderGlow(glowBottom, "bottom", glowFloat)}

      {/* Tech Grid Overlay */}
      {grid ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `linear-gradient(${grid.lineColor} 1px, transparent 1px), linear-gradient(90deg, ${grid.lineColor} 1px, transparent 1px)`,
            backgroundSize: `${grid.size}px ${grid.size}px`,
          }}
        />
      ) : null}

      {/* Top HUD Branding Bar */}
      {hud ? (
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
            {hud.left}
            {hud.right}
          </div>
          <div
            style={{
              width: "100%",
              height: 8,
              borderRadius: 99,
              background: hud.track ?? DEFAULT_HUD_TRACK,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${overallProgress * 100}%`,
                height: "100%",
                borderRadius: 99,
                background: hud.progress,
              }}
            />
          </div>
        </div>
      ) : null}

      {children}
    </AbsoluteFill>
  );
};
