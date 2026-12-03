import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const jakarta = loadPlusJakartaSans("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const jetbrains = loadJetBrainsMono("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export const FONT_SANS = `${jakarta.fontFamily}, system-ui, -apple-system, sans-serif`;
export const FONT_MONO = `${jetbrains.fontFamily}, Consolas, monospace`;
