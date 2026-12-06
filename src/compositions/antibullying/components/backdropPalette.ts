export type SceneTone = "rose" | "amber" | "emerald";

export type BackdropPalette = {
  base: string;
  glowA: string;
  glowB: string;
};

const PALETTES: Record<SceneTone, BackdropPalette> = {
  rose: { base: "#0B1320", glowA: "#FB7185", glowB: "#A855F7" },
  amber: { base: "#0B1320", glowA: "#FBBF24", glowB: "#FB7185" },
  emerald: { base: "#0B1320", glowA: "#34D399", glowB: "#38BDF8" },
};

export const backdropPalette = (tone: SceneTone): BackdropPalette => PALETTES[tone];

export const orbOffset = (frame: number, index: number): { x: number; y: number } => ({
  x: Math.sin(frame / 90 + index * 1.7) * 40,
  y: Math.cos(frame / 110 + index * 1.3) * 24,
});
