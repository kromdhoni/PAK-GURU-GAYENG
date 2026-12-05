import { createRequire } from "node:module";
import test from "node:test";
import assert from "node:assert/strict";

// Node 24 needs a `with { type: "json" }` attribute for JSON imports, which
// TS 7 rejects under this project's `module: ES2022`. Load via require instead.
const require = createRequire(import.meta.url);
type WordTiming = { text: string; startMs: number; endMs: number };
type SceneData = { id: string; audioFile: string; words: WordTiming[] };
const data = require("../../data/antibullyingData.json") as {
  scenes: SceneData[];
};

test("antibullying data has six ordered scenes with word timings", () => {
  assert.deepEqual(
    data.scenes.map((s) => s.id),
    ["hook", "impact", "choice", "ripple", "action", "cta"],
  );
  for (const scene of data.scenes) {
    assert.ok(scene.words.length > 0, `${scene.id} has words`);
    assert.ok(scene.audioFile.startsWith("audio/antibullying-"));
    for (const word of scene.words) {
      assert.ok(word.endMs >= word.startMs);
    }
  }
});
