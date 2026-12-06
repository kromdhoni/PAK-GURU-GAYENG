import { test } from "node:test";
import assert from "node:assert/strict";
import { findActiveWordIndex, getChunkStart, wordPop, type WordTiming } from "./captions.ts";

const w = (text: string, startMs: number, endMs: number): WordTiming =>
  ({ text, startMs, endMs });
const words = [w("Pernah", 109, 333), w("kepikiran", 333, 946), w("apa", 1229, 1429),
  w("yang", 1430, 1536), w("sebenarnya", 1536, 1961)];

test("exact match wins", () => {
  assert.equal(findActiveWordIndex(words, 500), 1);
});
test("gap falls back to most recent started word", () => {
  assert.equal(findActiveWordIndex(words, 1100), 1); // antara 946 dan 1229
});
test("before first word → 0", () => {
  assert.equal(findActiveWordIndex(words, 50), 0);
});
test("chunks of 4", () => {
  assert.equal(getChunkStart(0, 4), 0);
  assert.equal(getChunkStart(4, 4), 4);
  assert.equal(getChunkStart(5, 4), 4);
});
test("wordPop ramps from 0 to 1 and clamps", () => {
  assert.equal(wordPop(0, 30, 30), 0);
  assert.equal(wordPop(30, 30, 30), 0);
  assert.equal(wordPop(60, 30, 30), 1);
  assert.equal(wordPop(600, 30, 30), 1);
});
