import { test } from "node:test";
import assert from "node:assert/strict";
import {
  SCENE_TAIL_FRAMES,
  durationFromScenesWithTransitions,
  durationFromTotalMs,
} from "./duration.ts";

test("durationFromTotalMs ceil's ms to frames", () => {
  assert.equal(durationFromTotalMs(41813, 30), 1255); // ceil(1254.39)
  assert.equal(durationFromTotalMs(0, 30), 0);
});

test("SCENE_TAIL_FRAMES is the historical +12 tail", () => {
  assert.equal(SCENE_TAIL_FRAMES, 12);
});

test("durationFromScenesWithTransitions subtracts overlaps and adds tail", () => {
  const scenes = [{ durationMs: 1000 }, { durationMs: 2000 }, { durationMs: 500 }];
  // frames: 30 + 60 + 15 = 105; overlap: 2 * 10 = 20; tail: 12 → 97
  assert.equal(durationFromScenesWithTransitions(scenes, 10, 30), 97);
});
