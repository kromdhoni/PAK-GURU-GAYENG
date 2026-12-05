import React from "react";
import { evolvePath } from "@remotion/paths";
import { makeCircle } from "@remotion/shapes";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { countdownNumber } from "../countdown";
import { FONT_MONO } from "../../../lib/fonts";
import { theme } from "../../../lib/theme";

const RING = makeCircle({ radius: 180 });
const SIZE = 360;

export type CountdownRingProps = {
  /** Scene-local frame on which the first numeral lands. */
  startFrame: number;
};

/** Drawn 3-2-1 ring with a JetBrains Mono numeral in the middle. */
export const CountdownRing: React.FC<CountdownRingProps> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const value = countdownNumber(frame, startFrame, fps);
  const elapsed = Math.max(0, frame - startFrame);
  const phase = (elapsed % fps) / fps;
  const { strokeDasharray, strokeDashoffset } = evolvePath(phase, RING.path);

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: SIZE,
        height: SIZE,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: Math.max(0.2, enter),
        scale: 0.86 + enter * 0.14,
      }}
    >
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
      >
        <circle
          cx={180}
          cy={180}
          r={180}
          fill="none"
          stroke="rgba(248,250,252,0.12)"
          strokeWidth={10}
        />
        <path
          d={RING.path}
          fill="none"
          stroke={value === 0 ? theme.emerald : theme.amber}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 176,
          fontWeight: 800,
          lineHeight: 1,
          color: value === 0 ? theme.emerald : theme.textMain,
          textShadow: "0 8px 28px rgba(0,0,0,0.6)",
        }}
      >
        {value}
      </div>
    </div>
  );
};
