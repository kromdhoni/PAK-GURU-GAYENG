import test from "node:test";
import assert from "node:assert/strict";
import { backdropPalette, orbOffset } from "./backdropPalette.ts";

test("each tone has a distinct glow palette over a shared dark base", () => {
  const tones = ["rose", "amber", "emerald"] as const;
  const glows = tones.map((t) => backdropPalette(t).glowA);
  assert.equal(new Set(glows).size, 3);
  for (const t of tones) assert.equal(backdropPalette(t).base, "#0B1320");
});

test("orb offset is deterministic and bounded", () => {
  assert.deepEqual(orbOffset(120, 0), orbOffset(120, 0));
  for (let f = 0; f < 600; f++) {
    for (let i = 0; i < 2; i++) {
      const o = orbOffset(f, i);
      assert.ok(Math.abs(o.x) <= 40 && Math.abs(o.y) <= 24);
    }
  }
});
