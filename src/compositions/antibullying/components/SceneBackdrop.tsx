import React, { useMemo } from "react";
import { noise } from "@remotion/effects/noise";
import { paper } from "@remotion/effects/paper";
import { vignette } from "@remotion/effects/vignette";
import { HtmlInCanvas, useCurrentFrame } from "remotion";
import { backdropPalette, orbOffset, type SceneTone } from "./backdropPalette";

export type SceneBackdropProps = { tone: SceneTone };

const WIDTH = 1080;
const HEIGHT = 1920;

export const SceneBackdrop: React.FC<SceneBackdropProps> = ({ tone }) => {
  const frame = useCurrentFrame();
  const palette = backdropPalette(tone);

  // Effects stay on the backdrop only: text and the character rig render outside
  // this HtmlInCanvas so they remain pixel-sharp at 1080px.
  const effects = useMemo(
    () => [
      paper({ amount: 0.12, roughness: 0.3, fiber: 0.2, contrast: 0.25 }),
      vignette({ amount: 0.35, radius: 0.7 }),
      noise({ amount: 0.035, seed: 7 }),
    ],
    [],
  );

  const orbs = [0, 1].map((index) => {
    const { x, y } = orbOffset(frame, index);
    return {
      left: index === 0 ? "18%" : "62%",
      top: index === 0 ? "26%" : "58%",
      color: index === 0 ? palette.glowA : palette.glowB,
      translate: `${x}px ${y}px`,
    };
  });

  return (
    <HtmlInCanvas width={WIDTH} height={HEIGHT} effects={effects}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 38%, ${palette.glowA}22 0%, ${palette.base} 58%, #050814 100%)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
            opacity: 0.28,
          }}
        />
        {orbs.map((orb, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              left: orb.left,
              top: orb.top,
              width: 620,
              height: 620,
              marginLeft: -310,
              marginTop: -310,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${orb.color}33 0%, ${orb.color}0A 46%, transparent 70%)`,
              translate: orb.translate,
            }}
          />
        ))}
      </div>
    </HtmlInCanvas>
  );
};
