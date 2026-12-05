import { dropShadow } from "@remotion/effects/drop-shadow";
import React, { useMemo } from "react";
import {
  Easing,
  HtmlInCanvas,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { breathOffset, eyeLeadFrame, isBlinking } from "./acting";
import {
  ArmPart,
  BrowPart,
  EyePart,
  HairPart,
  HandPart,
  HeadPart,
  MouthPart,
  RootPart,
  ShadowPart,
  TorsoPart,
} from "./parts";
import {
  POSES,
  resolvePose,
  type PartTransform,
  type PoseName,
} from "./poses";

const RIG_WIDTH = 400;
const RIG_HEIGHT = 520;
const DEFAULT_ACCENT = "#FF7A45";
const SPRING_CONFIG = { damping: 14, stiffness: 170 } as const;

const HEAD_ORIGIN = "200px 136px";
const TORSO_ORIGIN = "200px 320px";
const SHOULDER_ORIGIN = "266px 244px";
const HAND_ORIGIN = "318px 376px";
const FOOT_ORIGIN = "200px 480px";

/** A layer's pose becomes the CSS shorthand properties HtmlInCanvas captures. */
const Layer: React.FC<{
  part: PartTransform;
  origin: string;
  squashY?: number;
  children: React.ReactNode;
}> = ({ part, origin, squashY = 1, children }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      top: 0,
      width: RIG_WIDTH,
      height: RIG_HEIGHT,
      transformOrigin: origin,
      translate: `${part.x}px ${part.y}px`,
      rotate: `${part.rotate}deg`,
      scale: squashY === 1 ? part.scale : `${part.scale} ${squashY}`,
    }}
  >
    {children}
  </div>
);

const StaticLayer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", inset: 0 }}>{children}</div>
);

export type CharacterRigProps = {
  /** Pose to move into; `fromFrame` is the scene-local frame the move starts. */
  pose: PoseName;
  fromFrame: number;
  /** Hoodie strings, hair clip and sleeve cuff. */
  accentColor?: string;
};

/**
 * Dina, the bullied student. Bima is deliberately absent: his silhouette is
 * drawn separately in the ripple scene.
 */
export const CharacterRig: React.FC<CharacterRigProps> = ({
  pose,
  fromFrame,
  accentColor = DEFAULT_ACCENT,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - fromFrame,
    fps,
    config: SPRING_CONFIG,
  });
  // Eyes arrive at the new target EYE_LEAD_FRAMES before the head does.
  const eyeProgress = spring({
    frame: frame - eyeLeadFrame(fromFrame),
    fps,
    config: SPRING_CONFIG,
  });

  const acting = resolvePose(POSES.neutral, POSES[pose], progress);
  const eyeActing = resolvePose(POSES.neutral, POSES[pose], eyeProgress);

  const breath = breathOffset(frame, fps);
  const breathScale = interpolate(breath, [-3, 3], [0.985, 1.015], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const root: PartTransform = {
    ...acting.root,
    y: acting.root.y + breath,
    scale: acting.root.scale * breathScale,
  };
  const blinkSquash = isBlinking(frame) ? 0.08 : 1;

  const effects = useMemo(
    () => [
      dropShadow({
        radius: 10,
        offsetX: 4,
        offsetY: 8,
        opacity: 0.3,
        color: "#101425",
      }),
    ],
    [],
  );

  return (
    <HtmlInCanvas width={RIG_WIDTH} height={RIG_HEIGHT} effects={effects}>
      <Layer part={root} origin={FOOT_ORIGIN}>
        <StaticLayer>
          <ShadowPart />
        </StaticLayer>
        <Layer part={acting.head} origin={HEAD_ORIGIN}>
          <HairPart layer="back" accentColor={accentColor} />
        </Layer>
        <StaticLayer>
          <RootPart />
        </StaticLayer>
        <Layer part={acting.torso} origin={TORSO_ORIGIN}>
          <TorsoPart accentColor={accentColor} />
        </Layer>
        <StaticLayer>
          <ArmPart side="back" accentColor={accentColor} />
        </StaticLayer>

        <Layer part={acting.head} origin={HEAD_ORIGIN}>
          <StaticLayer>
            <HeadPart />
            <HairPart accentColor={accentColor} />
          </StaticLayer>
          <Layer part={acting.browL} origin="172px 110px">
            <BrowPart side="L" />
          </Layer>
          <Layer part={acting.browR} origin="228px 110px">
            <BrowPart side="R" />
          </Layer>
          <Layer part={eyeActing.eyeL} origin="172px 142px" squashY={blinkSquash}>
            <EyePart side="L" />
          </Layer>
          <Layer part={eyeActing.eyeR} origin="228px 140px" squashY={blinkSquash}>
            <EyePart side="R" />
          </Layer>
          <Layer part={acting.mouth} origin="200px 172px">
            <MouthPart />
          </Layer>
        </Layer>

        <Layer part={acting.armFront} origin={SHOULDER_ORIGIN}>
          <ArmPart side="front" accentColor={accentColor} />
          <Layer part={acting.hand} origin={HAND_ORIGIN}>
            <HandPart />
          </Layer>
        </Layer>
      </Layer>
    </HtmlInCanvas>
  );
};
