import React from "react";
import { Audio, staticFile, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Captions } from "./Captions";
import type { WordTiming } from "../lib/captions";
import { SfxCue } from "../lib/sfx";
import { theme } from "../lib/theme";

export type TransitionScene = {
  id: string;
  audioFile: string;
  durationMs: number;
  words: WordTiming[];
};

export type TransitionSceneTimelineProps = {
  scenes: TransitionScene[];
  transitionFrames?: number; // default 10
  renderScene: (id: string) => React.ReactNode;
  accent: string | ((id: string) => string);
  whoosh?: { volume: number } | null; // default { volume: 0.18 }; null = no SFX
};

const DEFAULT_TRANSITION_FRAMES = 10;
const DEFAULT_WHOOSH = { volume: 0.18 };

export const TransitionSceneTimeline: React.FC<TransitionSceneTimelineProps> = ({
  scenes,
  transitionFrames = DEFAULT_TRANSITION_FRAMES,
  renderScene,
  accent,
  whoosh = DEFAULT_WHOOSH,
}) => {
  const { fps } = useVideoConfig();

  // Transition-trigger frames for whoosh SFX (identical to the old cursor
  // math: cursor += dur - transitionFrames for idx < n - 1).
  const whooshFrames: number[] = [];
  if (whoosh !== null) {
    let cursor = 0;
    scenes.forEach((scene, idx) => {
      const dur = Math.round((scene.durationMs / 1000) * fps);
      if (idx < scenes.length - 1) {
        cursor += dur - transitionFrames;
        whooshFrames.push(cursor);
      }
    });
  }

  return (
    <>
      {/* Transition Whoosh SFX */}
      {whoosh !== null &&
        whooshFrames.map((f) => (
          <SfxCue key={f} name="whoosh" from={f} volume={whoosh.volume} />
        ))}

      {/* Smooth Cinematic Scene Transitions */}
      <TransitionSeries>
        {scenes.map((scene, idx) => {
          const duration = Math.round((scene.durationMs / 1000) * fps);
          const isLast = idx === scenes.length - 1;
          const presentation =
            idx % 2 === 0 ? slide({ direction: "from-right" }) : fade();
          const accentColor =
            (typeof accent === "function" ? accent(scene.id) : accent) ??
            theme.cyan;

          return (
            <React.Fragment key={scene.id}>
              <TransitionSeries.Sequence durationInFrames={duration}>
                <Audio src={staticFile(scene.audioFile)} />
                {renderScene(scene.id)}
                <Captions words={scene.words} accentColor={accentColor} />
              </TransitionSeries.Sequence>
              {!isLast && (
                <TransitionSeries.Transition
                  presentation={presentation}
                  timing={linearTiming({ durationInFrames: transitionFrames })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </>
  );
};
