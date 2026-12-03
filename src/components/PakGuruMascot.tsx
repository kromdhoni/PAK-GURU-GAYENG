import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type MascotPose = "smile" | "curious" | "explain" | "cta";

const POSE_FILES: Record<MascotPose, string> = {
  smile: "mascot/pak-guru-smile.png",
  curious: "mascot/pak-guru-curious.png",
  explain: "mascot/pak-guru-explain.png",
  cta: "mascot/pak-guru-cta.png",
};

interface PakGuruMascotProps {
  /** "hero" = karakter transparan menyatu langsung dengan scene, "corner" = mini avatar bulat di pojok */
  mode?: "hero" | "corner";
  pose?: MascotPose;
  size?: number;
  delayFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

export const PakGuruMascot: React.FC<PakGuruMascotProps> = ({
  mode = "hero",
  pose = "smile",
  size,
  delayFrames = 0,
  accentColor = "#38BDF8",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const floatY = Math.sin(frame / 14) * (mode === "hero" ? 8 : 4);
  const resolvedSize = size ?? (mode === "hero" ? 360 : 156);
  const src = staticFile(POSE_FILES[pose]);

  if (mode === "corner") {
    return (
      <div
        style={{
          transform: `scale(${enter}) translateY(${floatY}px)`,
          width: resolvedSize,
          height: resolvedSize,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}38 0%, rgba(12,20,38,0.92) 72%)`,
          border: `3.5px solid ${accentColor}`,
          boxShadow: `0 12px 30px rgba(0, 0, 0, 0.55), 0 0 22px ${accentColor}44`,
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          ...style,
        }}
      >
        <Img
          src={src}
          style={{
            width: pose === "explain" ? "118%" : "96%",
            height: "auto",
            objectFit: "contain",
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        transform: `scale(${0.82 + enter * 0.18}) translateY(${interpolate(enter, [0, 1], [40, 0]) + floatY}px)`,
        opacity: enter,
        width: resolvedSize,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        ...style,
      }}
    >
      {/* Subtle radial glow behind character so he blends naturally into dark background */}
      <div
        style={{
          position: "absolute",
          inset: "-12%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}33 0%, rgba(5,9,20,0) 68%)`,
          pointerEvents: "none",
        }}
      />
      <Img
        src={src}
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          height: "auto",
          objectFit: "contain",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 82%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
        }}
      />
    </div>
  );
};
