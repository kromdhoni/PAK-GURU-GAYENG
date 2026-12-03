import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export type SfxName = "pop" | "click" | "whoosh" | "ding";

const SFX_FILES: Record<SfxName, string> = {
  pop: "sfx/pop.wav",
  click: "sfx/click.wav",
  whoosh: "sfx/whoosh.wav",
  ding: "sfx/ding.wav",
};

interface SfxCueProps {
  name: SfxName;
  from: number;
  volume?: number;
}

export const SfxCue: React.FC<SfxCueProps> = ({
  name,
  from,
  volume = 0.28,
}) => (
  <Sequence from={from} durationInFrames={20}>
    <Audio src={staticFile(SFX_FILES[name])} volume={volume} />
  </Sequence>
);
