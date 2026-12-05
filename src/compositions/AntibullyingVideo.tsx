import React from "react";
import { Audio, staticFile, useVideoConfig } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import type { WordTiming } from "../components/Captions";
import { VideoShell } from "../components/VideoShell";
import antibullyingData from "../data/antibullyingData.json";
import { FONT_SANS } from "../lib/fonts";
import { theme } from "../lib/theme";
import { ActionScene } from "./antibullying/scenes/ActionScene";
import { ChoiceScene } from "./antibullying/scenes/ChoiceScene";
import { CtaScene } from "./antibullying/scenes/CtaScene";
import { HookScene } from "./antibullying/scenes/HookScene";
import { ImpactScene } from "./antibullying/scenes/ImpactScene";
import { RippleScene } from "./antibullying/scenes/RippleScene";

export const TRANSITION_FRAMES = 10;

const MOTION_BLUR = { shutterAngle: 180, samples: 8 } as const;

type SceneComponent = React.FC<{ words: WordTiming[] }>;
type SceneId = "hook" | "impact" | "choice" | "ripple" | "action" | "cta";

const SCENE_COMPONENTS: Record<SceneId, SceneComponent> = {
  hook: HookScene,
  impact: ImpactScene,
  choice: ChoiceScene,
  ripple: RippleScene,
  action: ActionScene,
  cta: CtaScene,
};

/**
 * Six-scene anti-bullying short. Scenes own their captions and backgrounds;
 * this composition only sequences them with their VO and the HUD progress bar.
 */
export const AntibullyingVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const scenes = antibullyingData.scenes;

  return (
    <VideoShell
      background={theme.bgDeep}
      fontFamily={FONT_SANS}
      color={theme.textMain}
      glowTop={{
        background:
          "radial-gradient(circle, rgba(52,211,153,0.14) 0%, rgba(16,185,129,0.06) 44%, rgba(5,8,20,0) 70%)",
        top: -220,
        width: 960,
        height: 960,
      }}
      glowBottom={{
        background:
          "radial-gradient(circle, rgba(251,113,133,0.12) 0%, rgba(244,63,94,0.05) 44%, rgba(5,8,20,0) 70%)",
        bottom: -240,
        width: 920,
        height: 920,
      }}
      hud={{
        left: (
          <span
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: theme.textFaint,
              letterSpacing: 1.4,
            }}
          >
            @PAKGURUGAYENG
          </span>
        ),
        right: (
          <span
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: theme.emerald,
              letterSpacing: 1.2,
            }}
          >
            3 DETIK • SEBELUM KIRIM
          </span>
        ),
        progress: "linear-gradient(90deg, #10B981, #34D399, #6EE7B7)",
        track: "rgba(110,231,183,0.12)",
      }}
    >
      <TransitionSeries>
        {scenes.map((scene, idx) => {
          const Scene = SCENE_COMPONENTS[scene.id as SceneId];
          const duration = Math.round((scene.durationMs / 1000) * fps);

          const transition =
            idx >= scenes.length - 1 ? null : idx % 2 === 0 ? (
              <TransitionSeries.Transition
                timing={springTiming({ durationInFrames: TRANSITION_FRAMES })}
                presentation={slide({ direction: "from-right" })}
                motionBlur={MOTION_BLUR}
              />
            ) : (
              <TransitionSeries.Transition
                timing={springTiming({ durationInFrames: TRANSITION_FRAMES })}
                presentation={wipe({ direction: "from-bottom" })}
                motionBlur={MOTION_BLUR}
              />
            );

          return (
            <React.Fragment key={scene.id}>
              <TransitionSeries.Sequence durationInFrames={duration}>
                <Audio src={staticFile(scene.audioFile)} />
                <Scene words={scene.words} />
              </TransitionSeries.Sequence>
              {transition}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </VideoShell>
  );
};
