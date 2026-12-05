import test from "node:test";
import assert from "node:assert/strict";
import { countdownNumber } from "./countdown.ts";

test("countdown shows 3, 2, 1 then 0 at one-second boundaries", () => {
  assert.equal(countdownNumber(0, 0, 30), 3);
  assert.equal(countdownNumber(30, 0, 30), 2);
  assert.equal(countdownNumber(60, 0, 30), 1);
  assert.equal(countdownNumber(90, 0, 30), 0);
});

test("countdown does not start before its start frame", () => {
  assert.equal(countdownNumber(0, 45, 30), 3);
});
