import test from "node:test";
import assert from "node:assert/strict";
import {
  BLINK_DURATION_FRAMES,
  BLINK_INTERVAL_FRAMES,
  EYE_LEAD_FRAMES,
  breathOffset,
  eyeLeadFrame,
  isBlinking,
} from "./acting.ts";

test("blink windows are narrow and periodic", () => {
  assert.equal(isBlinking(0), true);
  assert.equal(isBlinking(BLINK_DURATION_FRAMES), false);
  assert.equal(isBlinking(BLINK_INTERVAL_FRAMES), true);
});
test("eyes lead the head by the configured frames", () => {
  assert.equal(eyeLeadFrame(30), 30 - EYE_LEAD_FRAMES);
  assert.equal(eyeLeadFrame(1), 0);
});
test("breath offset is zero at rest and bounded", () => {
  assert.ok(Math.abs(breathOffset(0, 30)) < 1e-9);
  for (let f = 0; f < 600; f++) assert.ok(Math.abs(breathOffset(f, 30)) <= 3);
});
