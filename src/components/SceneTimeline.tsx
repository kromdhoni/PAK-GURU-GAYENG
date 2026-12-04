import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { Captions } from "./Captions";
import type { WordTiming } from "../lib/captions";
import { theme } from "../lib/theme";

export type SceneDef = {
  id: string;
  audioFile: string;
  durationMs: number;
  globalStartMs: number;
  words: WordTiming[];
};

export type SceneTimelineProps = {
  scenes: SceneDef[];
  renderScene: (id: string) => React.ReactNode;
  accent: string | ((id: string) => string);
  defaultAccent?: string; // default theme.cyan
};

export const SceneTimeline: React.FC<SceneTimelineProps> = ({
  scenes,
  renderScene,
  accent,
  defaultAccent = theme.cyan,
}) => {
  const { fps } = useVideoConfig();

  return (
    <>
      {scenes.map((scene) => {
        const from = Math.round((scene.globalStartMs / 1000) * fps);
        const duration = Math.round((scene.durationMs / 1000) * fps);
        const resolvedAccent =
          typeof accent === "function" ? accent(scene.id) : accent;
        const accentColor = resolvedAccent ?? defaultAccent;

        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <Audio src={staticFile(scene.audioFile)} />
            {renderScene(scene.id)}
            <Captions words={scene.words} accentColor={accentColor} />
          </Sequence>
        );
      })}
    </>
  );
};
