import React, { useMemo } from "react";
import { glow } from "@remotion/effects/glow";
import { Rect } from "@remotion/shapes";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS } from "../../../lib/fonts";
import { theme } from "../../../lib/theme";

const BUTTONS = [
  { label: "Kirim", color: theme.red },
  { label: "Hapus", color: theme.amber },
  { label: "Lapor", color: theme.emerald },
] as const;

const WIDTH = 920;
const HEIGHT = 124;

export type ChoiceButtonsProps = {
  /** Index of the button currently being talked about; -1 for none. */
  activeIndex: number;
};

/** Three stacked choices; the active one carries the effects glow. */
export const ChoiceButtons: React.FC<ChoiceButtonsProps> = ({ activeIndex }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glowEffects = useMemo(
    () => [glow({ radius: 24, intensity: 1.5, threshold: 0.12 })],
    [],
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {BUTTONS.map((button, index) => {
        const enter = spring({
          frame: frame - 6 - index * 10,
          fps,
          config: { damping: 14, stiffness: 170 },
        });
        const active = index === activeIndex;

        return (
          <div
            key={button.label}
            style={{
              position: "relative",
              width: WIDTH,
              height: HEIGHT,
              opacity: Math.max(0.18, enter),
              scale: active ? 1.03 : 1,
              translate: `${(1 - enter) * -30}px 0px`,
            }}
          >
            {active ? (
              <Rect
                width={WIDTH + 56}
                height={HEIGHT + 56}
                cornerRadius={44}
                fill={button.color}
                effects={glowEffects}
                style={{ position: "absolute", left: -28, top: -28, opacity: 0.7 }}
              />
            ) : null}
            <div
              style={{
                position: "absolute",
                inset: 8,
                borderRadius: 30,
                background: "rgba(7,10,20,0.94)",
                border: `3px solid ${button.color}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: active ? `0 0 36px ${button.color}88` : "none",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 54,
                  fontWeight: 800,
                  color: active ? theme.textMain : theme.textMuted,
                }}
              >
                {button.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
