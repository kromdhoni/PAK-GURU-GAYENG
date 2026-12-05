import React, { useMemo } from "react";
import { dropShadow } from "@remotion/effects/drop-shadow";
import { Callout, Spark } from "@remotion/shapes";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS } from "../../../lib/fonts";
import { theme } from "../../../lib/theme";

export type CommentCardVariant = "single" | "multi";

export type CommentCardProps = {
  /** Verbatim bully comment; every occurrence uses the same copy. */
  text?: string;
  variant?: CommentCardVariant;
  /** Stagger offset for cards that multiply on screen. */
  index?: number;
};

const DEFAULT_TEXT = "Haha, bodoh banget sih.";

const SIZES: Record<CommentCardVariant, {
  width: number;
  height: number;
  fontSize: number;
  spark: number;
}> = {
  single: { width: 820, height: 176, fontSize: 54, spark: 48 },
  multi: { width: 520, height: 132, fontSize: 44, spark: 34 },
};

const POINTER = 34;

/** One hateful comment bubble, with a small spark accent on the corner. */
export const CommentCard: React.FC<CommentCardProps> = ({
  text = DEFAULT_TEXT,
  variant = "single",
  index = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const size = SIZES[variant];

  const enter = spring({
    frame: frame - index * 7,
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const shadows = useMemo(
    () => [
      dropShadow({
        radius: variant === "single" ? 14 : 9,
        offsetX: 4,
        offsetY: 8,
        opacity: 0.45,
        color: "#04060F",
      }),
    ],
    [variant],
  );

  return (
    <div
      style={{
        position: "relative",
        width: size.width,
        height: size.height,
        opacity: enter,
        scale: 0.82 + enter * 0.18,
        translate: `${(1 - enter) * -32}px ${(1 - enter) * 18}px`,
      }}
    >
      <Callout
        width={size.width - POINTER}
        height={size.height}
        cornerRadius={26}
        pointerDirection="left"
        pointerLength={variant === "single" ? 30 : 22}
        pointerBaseWidth={variant === "single" ? 52 : 38}
        pointerPosition={0.5}
        fill="#16223A"
        stroke={theme.rose}
        strokeWidth={3}
        effects={shadows}
        style={{ position: "absolute", left: POINTER, top: 0 }}
      />
      <Spark
        width={size.spark}
        height={size.spark}
        cornerRadius={6}
        edgeRoundness={0.9}
        fill={theme.amber}
        effects={shadows}
        style={{
          position: "absolute",
          right: -size.spark * 0.35,
          top: -size.spark * 0.45,
          scale: 0.7 + enter * 0.3,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: POINTER + 28,
          right: 18,
          top: 0,
          bottom: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          fontFamily: FONT_SANS,
          fontSize: size.fontSize,
          fontWeight: 800,
          lineHeight: 1.18,
          color: theme.textMain,
          textShadow: "0 4px 14px rgba(0,0,0,0.55)",
        }}
      >
        {text}
      </div>
    </div>
  );
};
