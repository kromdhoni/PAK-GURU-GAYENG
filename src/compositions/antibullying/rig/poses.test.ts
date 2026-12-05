import test from "node:test";
import assert from "node:assert/strict";
import { POSES, resolvePose } from "./poses.ts";

test("resolvePose returns the source pose at progress 0", () => {
  assert.deepEqual(resolvePose(POSES.neutral, POSES.hurt, 0), POSES.neutral);
});
test("resolvePose returns the target pose at progress 1", () => {
  assert.deepEqual(resolvePose(POSES.neutral, POSES.hurt, 1), POSES.hurt);
});
test("resolvePose blends numeric fields and clamps progress", () => {
  const mid = resolvePose(POSES.neutral, POSES.hurt, 0.5);
  assert.equal(mid.head.y, (POSES.neutral.head.y + POSES.hurt.head.y) / 2);
  assert.deepEqual(resolvePose(POSES.neutral, POSES.hurt, -1), POSES.neutral);
  assert.deepEqual(resolvePose(POSES.neutral, POSES.hurt, 2), POSES.hurt);
});
