# Antibullying 2D Video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce a ~52 s, 1080×1920, 30 fps 2D Remotion video "3 Detik Sebelum Kirim" with a layered vector character rig, kinetic comment UI, existing voice-over/caption pipeline, and no 3D.

**Architecture:** One new composition follows the established data-driven pattern: `scripts/vo/antibullying.json` → `generate_vo.py` → `src/data/antibullyingData.json` + `public/audio/*.mp3` → `AntibullyingVideo.tsx` orchestrating six scene components with `TransitionSeries`. Character acting comes from pure pose/acting helpers plus an SVG-layered `CharacterRig`; effects and shapes come from added `@remotion/*` packages.

**Tech Stack:** Remotion 4.0.547, React 19, TypeScript strict, `@remotion/effects`, `@remotion/shapes`, `@remotion/paths`, `@remotion/motion-blur`, `@remotion/noise`, `@remotion/layout-utils`, `@remotion/animation-utils`, `@remotion/google-fonts`, edge-tts 7.3.1, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-04-antibullying-2d-design.md`

## Global Constraints

- All `@remotion/*` packages MUST be exactly `4.0.547`; add packages only with `npx remotion add`, never manual `npm i @remotion/x@latest`.
- No 3D, no `ThreeCanvas`, no GLTF/IK/Rapier, no Rive/Lottie/GIF, no cloud render, no `@remotion/captions`, no whisper, no zod-types.
- No CSS `transition`/`animation`, no `Date.now()`, no `setState` inside frame callbacks — all motion from `useCurrentFrame()` + `interpolate()` / `Easing`.
- Safe area: key text ≥80px from sides, ≥100px from top/bottom; headline ≥84px, supporting text ≥44px; captions stay at `bottom: 240`.
- `Config.setChromiumOpenGlRenderer("angle")` must be set for WebGL effects.
- Comment card copy is exactly: `Haha, bodoh banget sih.`
- Pak Guru appears ONLY in scenes `hook` and `cta`; Bima is a dark silhouette in `ripple` only, never an angry close-up.
- Voice preset: `id-ID-ArdiNeural`, rate `+12%`, pitch `+2Hz`.
- Scene ids, in order: `hook`, `impact`, `choice`, `ripple`, `action`, `cta`.

## Review Focus

1. **Version drift** — any `@remotion/*` not at 4.0.547 breaks the bundle; pinned by `npx remotion versions` in Task 1.
2. **WebGL effects missing at render time** — effects look right in Studio but flat in MP4 if the renderer config is absent; pinned by Task 1 config step + Task 7 still-frame check.
3. **Word-timing drift** — caption highlight must follow `words[].startMs/endMs`, not scene start; pinned by the data-shape test in Task 2 and the frame check in Task 7.
4. **Safe-area / face occlusion** — headline outside 80/100px margins or caption covering Dina's face; pinned by Task 7 visual check at specific frames.
5. **Non-deterministic frames** — a CSS transition or wall-clock value makes two renders of the same frame differ; pinned by the byte-identical double render in Task 7.

---

## File Structure

```
scripts/vo/antibullying.json                       # VO config (6 scenes)
src/data/antibullyingData.json                     # generated VO data + word timings
public/audio/antibullying-*.mp3                    # generated VO audio
src/lib/fonts.ts                                   # modify: add FONT_DISPLAY
remotion.config.ts                                 # modify: WebGL renderer
src/compositions/AntibullyingVideo.tsx             # composition orchestration
src/compositions/antibullying/countdown.ts         # pure countdown helper
src/compositions/antibullying/countdown.test.ts
src/compositions/antibullying/rig/poses.ts         # pose data + resolvePose
src/compositions/antibullying/rig/poses.test.ts
src/compositions/antibullying/rig/acting.ts        # blink / eye-lead / breath helpers
src/compositions/antibullying/rig/acting.test.ts
src/compositions/antibullying/rig/parts.tsx        # SVG part shapes
src/compositions/antibullying/rig/CharacterRig.tsx
src/compositions/antibullying/components/CommentCard.tsx
src/compositions/antibullying/components/CountdownRing.tsx
src/compositions/antibullying/components/ChoiceButtons.tsx
src/compositions/antibullying/scenes/{Hook,Impact,Choice,Ripple,Action,Cta}Scene.tsx
src/compositions/antibullying/antibullyingData.test.ts
src/Root.tsx                                       # modify: register composition
docs/WORKSPACE.md                                  # modify: document the new video
out/verify/antibullying-*.png                      # rendered QA stills
out/antibullying-3-detik.mp4                       # final export
```

---

### Task 1: Packages, WebGL config, display font

**Files:**
- Modify: `package.json` (via CLI), `remotion.config.ts`, `src/lib/fonts.ts`

**Interfaces:**
- Produces: `FONT_DISPLAY` exported from `src/lib/fonts.ts` (Bricolage Grotesque 800).
- Produces: `Config.setChromiumOpenGlRenderer("angle")` active in `remotion.config.ts`.

- [ ] **Step 1: Add packages at the pinned version**

Run:
```bash
npx remotion add @remotion/effects @remotion/shapes @remotion/paths @remotion/motion-blur @remotion/noise @remotion/layout-utils @remotion/animation-utils
```
Expected: all seven listed in `package.json` at the same version as `remotion` (`4.0.547`).

- [ ] **Step 2: Verify version alignment**

Run: `npx remotion versions`
Expected: every installed `@remotion/*` and `remotion` reports `4.0.547`.

- [ ] **Step 3: Enable WebGL renderer**

In `remotion.config.ts`, add `Config.setChromiumOpenGlRenderer("angle");` beside the existing `setVideoImageFormat("jpeg")` and `setOverwriteOutput(true)` lines.

- [ ] **Step 4: Add the display font**

In `src/lib/fonts.ts`, load `BricolageGrotesque` via `loadFont` from `@remotion/google-fonts` with weight `"800"`, subset `"latin"`, and export `FONT_DISPLAY`. Keep `FONT_SANS` and `FONT_MONO` unchanged.

- [ ] **Step 5: Verify**

Run: `npm run typecheck`
Expected: PASS with no errors.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json remotion.config.ts src/lib/fonts.ts
git commit -m "feat: add 2D effect packages, WebGL config and display font"
```

---

### Task 2: VO config and generated data/audio

**Files:**
- Create: `scripts/vo/antibullying.json`
- Generate: `src/data/antibullyingData.json`, `public/audio/antibullying-*.mp3`
- Test: `src/compositions/antibullying/antibullyingData.test.ts`

**Interfaces:**
- Consumes: `scripts/voice_preset.py` (`id-ID-ArdiNeural`, `+12%`, `+2Hz`), `scripts/generate_vo.py` CLI.
- Produces: data JSON with scenes `hook|impact|choice|ripple|action|cta`, each having `audioFile`, `durationMs`, `text`, and `words[]` of `{text,startMs,endMs}`.

- [ ] **Step 1: Write the VO config**

Create `scripts/vo/antibullying.json` with: `key: "antibullying"`, `audioPrefix: "antibullying-"`, `dataFile: "src/data/antibullyingData.json"`, `voice: {"preset": true}`, `timingStyle: "global"`, `tailMs: 600`, `scenePauseMs: 450`, `retryAttempts: 4`, `decimalPlaces: 0`, and six `scenes` (`id` + `text`) using the exact VO copy from the spec §5.

- [ ] **Step 2: Check the plan without network**

Run: `python scripts/generate_vo.py antibullying --dry-run`
Expected: JSON plan with `sceneCount: 6`, ids in spec order, paths under `public/audio/antibullying-`.

- [ ] **Step 3: Generate audio and timing data**

Run: `python scripts/generate_vo.py antibullying`
Expected: six MP3s in `public/audio/`, and `src/data/antibullyingData.json` rewritten with the same shape as existing data files.

- [ ] **Step 4: Write the failing data-shape test**

```ts
import data from "../../data/antibullyingData.json";
import test from "node:test";
import assert from "node:assert/strict";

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
```

- [ ] **Step 5: Run the test**

Run: `npm test`
Expected: the new test PASSES alongside `captions.test.ts` and `duration.test.ts`.

- [ ] **Step 6: Commit**

```bash
git add scripts/vo/antibullying.json src/data/antibullyingData.json public/audio src/compositions/antibullying/antibullyingData.test.ts
git commit -m "feat: generate antibullying voice-over and word timings"
```

---

### Task 3: Pure pose and acting helpers

**Files:**
- Create: `src/compositions/antibullying/rig/poses.ts`, `src/compositions/antibullying/rig/acting.ts`
- Test: `src/compositions/antibullying/rig/poses.test.ts`, `src/compositions/antibullying/rig/acting.test.ts`

**Interfaces:**
- Consumes: nothing from earlier tasks.
- Produces: `PartName`, `PartTransform`, `Pose`, `PoseName`, `POSES`, `resolvePose(from, to, progress)`; `EYE_LEAD_FRAMES`, `BLINK_INTERVAL_FRAMES`, `BLINK_DURATION_FRAMES`, `HOLD_FRAMES`, `isBlinking(frame, offset?)`, `eyeLeadFrame(frame)`, `breathOffset(frame, fps)`.

- [ ] **Step 1: Write failing tests for pose blending**

```ts
import test from "node:test";
import assert from "node:assert/strict";
import { POSES, resolvePose } from "./poses";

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
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL — `Cannot find module ./poses`.

- [ ] **Step 3: Implement `poses.ts`**

Define `PartName` as the rig parts in spec §6.1 (`root|head|torso|browL|browR|eyeL|eyeR|mouth|armFront|hand`); `PartTransform` as `{x:number; y:number; rotate:number; scale:number}`; `Pose = Record<PartName, PartTransform>`; `PoseName = "neutral"|"hurt"|"shocked"|"brave"` (NO `angry`). `POSES` holds hand-authored numeric offsets for each pose. `resolvePose(from: Pose, to: Pose, progress: number): Pose` clamps progress to `[0,1]` and lerps every numeric field independently.

- [ ] **Step 4: Write failing tests for acting helpers**

```ts
import test from "node:test";
import assert from "node:assert/strict";
import {
  BLINK_DURATION_FRAMES, BLINK_INTERVAL_FRAMES, EYE_LEAD_FRAMES,
  breathOffset, eyeLeadFrame, isBlinking,
} from "./acting";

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
```

- [ ] **Step 5: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL — `Cannot find module ./acting`.

- [ ] **Step 6: Implement `acting.ts`**

Constants exactly: `EYE_LEAD_FRAMES = 4`, `BLINK_INTERVAL_FRAMES = 75`, `BLINK_DURATION_FRAMES = 5`, `HOLD_FRAMES = 10`. `isBlinking(frame, offset = 0)` uses modulo of `(frame - offset)` against the blink interval and compares to blink duration. `eyeLeadFrame(frame) = Math.max(0, frame - EYE_LEAD_FRAMES)`. `breathOffset(frame, fps) = Math.sin((frame / fps) * 2 * Math.PI * 0.6) * 3`.

- [ ] **Step 7: Run tests and typecheck**

Run: `npm test && npm run typecheck`
Expected: all tests PASS; typecheck PASS.

- [ ] **Step 8: Commit**

```bash
git add src/compositions/antibullying/rig
git commit -m "feat: add pure pose and acting helpers with tests"
```

---

### Task 4: Layered vector character rig

**Files:**
- Create: `src/compositions/antibullying/rig/parts.tsx`, `src/compositions/antibullying/rig/CharacterRig.tsx`

**Interfaces:**
- Consumes: `POSES`, `resolvePose`, `PoseName` (Task 3); `breathOffset`, `isBlinking`, `eyeLeadFrame` (Task 3); `Easing`, `spring`, `useCurrentFrame`, `useVideoConfig` from `remotion`.
- Produces: `CharacterRig({ pose, fromFrame, accentColor }: { pose: PoseName; fromFrame: number; accentColor?: string })` — a positioned stack of SVG layers, one `<div>` per `PartName` so CSS `scale`/`translate`/`rotate` shorthands can be used inline.

- [ ] **Step 1: Implement `parts.tsx`**

Export one SVG part component per `PartName` (`RootPart`, `HeadPart`, `TorsoPart`, `BrowPart`, `EyePart`, `MouthPart`, `ArmPart`, `HandPart`, `ShadowPart`, `HairPart`). Each returns inline `<svg>` with `<path>` outlines (`strokeWidth ≈ 6`, `strokeLinejoin="round"`), gradient fills, and small asymmetric highlights. No external image files, no CSS animation. Use the original character design from spec §6.1: Indonesian school child, short hair, simple hoodie, medium skin tone.

- [ ] **Step 2: Implement `CharacterRig.tsx`**

Map `pose` + `spring`-driven progress into `resolvePose(POSES.neutral, POSES[pose], progress)`, then apply each `PartTransform` through inline `scale`, `translate`, `rotate` on its wrapper `<div>`. Add `breathOffset(frame, fps)` to `root.y`, blink via `isBlinking` on the eye parts, and shift eye parts by `eyeLeadFrame(frame)` timing. Wrap the whole stack in `<HtmlInCanvas>` with `dropShadow` from `@remotion/effects` applied once. Bima's silhouette is a separate simple dark `<path>` in the ripple scene, NOT part of this rig.

- [ ] **Step 3: Verify**

Run: `npm run typecheck && npm test`
Expected: PASS; no `transform:` strings, no `transition` or `animation` CSS properties in the new files.

- [ ] **Step 4: Commit**

```bash
git add src/compositions/antibullying/rig
git commit -m "feat: build layered vector character rig"
```

---

### Task 5: Countdown helper, shared UI pieces, and six scenes

**Files:**
- Create: `src/compositions/antibullying/countdown.ts`, `countdown.test.ts`
- Create: `src/compositions/antibullying/components/{CommentCard,CountdownRing,ChoiceButtons}.tsx`
- Create: `src/compositions/antibullying/scenes/{Hook,Impact,Choice,Ripple,Action,Cta}Scene.tsx`

**Interfaces:**
- Consumes: `CharacterRig` (Task 4), `Captions` from `../../components/Captions`, `SfxCue` from `../../lib/sfx`, `PakGuruMascot` from `../../components/PakGuruMascot`, `FONT_DISPLAY` (Task 1), data JSON scenes (Task 2), `POSES` (Task 3).
- Produces: `countdownNumber(frame, startFrame, fps): 3|2|1|0`; `CommentCard({text, variant, index})`; `CountdownRing({startFrame})`; `ChoiceButtons({activeIndex})`; six scene components each accepting `words: WordTiming[]` and reading their own `useCurrentFrame()`.

- [ ] **Step 1: Write failing countdown tests**

```ts
import test from "node:test";
import assert from "node:assert/strict";
import { countdownNumber } from "./countdown";

test("countdown shows 3, 2, 1 then 0 at one-second boundaries", () => {
  assert.equal(countdownNumber(0, 0, 30), 3);
  assert.equal(countdownNumber(30, 0, 30), 2);
  assert.equal(countdownNumber(60, 0, 30), 1);
  assert.equal(countdownNumber(90, 0, 30), 0);
});
test("countdown does not start before its start frame", () => {
  assert.equal(countdownNumber(0, 45, 30), 3);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL — `Cannot find module ./countdown`.

- [ ] **Step 3: Implement `countdown.ts`**

`countdownNumber(frame: number, startFrame: number, fps: number): 3 | 2 | 1 | 0` returns `3 - Math.floor(Math.max(0, frame - startFrame) / fps)`, clamped to `[0,3]`.

- [ ] **Step 4: Implement shared UI components**

`CommentCard`: text default exactly `Haha, bodoh banget sih.`; variants `single` (hook/impact) and `multi` (ripple) with per-card offset from `index`; use `@remotion/shapes` for a `<Callout>`/`<Spark>` accent and `@remotion/effects` `dropShadow` directly on the shape. `CountdownRing`: `@remotion/paths` `evolvePath` stroke ring plus JetBrains Mono numeral from `countdownNumber`. `ChoiceButtons`: three stacked buttons `Kirim`, `Hapus`, `Lapor` with `glow` on the active one.

- [ ] **Step 5: Implement the six scene components**

Each scene: `useCurrentFrame()` in the scene only where needed, `<Captions words={scene.words} />` from the data imported by the composition (accept `words` as a prop typed `WordTiming[]`), and `SfxCue` on beat frames. `PakGuruMascot` appears ONLY in `HookScene` and `CtaScene`. `RippleScene` includes the Bima silhouette path and several `CommentCard variant="multi"` instances. `ImpactScene` uses `CharacterRig pose="hurt"` with progress driven from its word timing; `ChoiceScene` uses `CountdownRing` + `ChoiceButtons`; `ActionScene` uses `pose="brave"` and `glow` on `Lapor`.

- [ ] **Step 6: Verify**

Run: `npm test && npm run typecheck`
Expected: countdown test PASSES; typecheck PASS.

- [ ] **Step 7: Commit**

```bash
git add src/compositions/antibullying
git commit -m "feat: add countdown, comment cards and six antibullying scenes"
```

---

### Task 6: Composition orchestration and registration

**Files:**
- Create: `src/compositions/AntibullyingVideo.tsx`
- Modify: `src/Root.tsx`

**Interfaces:**
- Consumes: six scene components (Task 5), `antibullyingData.json` (Task 2), `durationFromScenesWithTransitions` from `src/lib/duration.ts`, `TransitionSeries`/`linearTiming`/`springTiming`, `wipe`/`slide` from `@remotion/transitions`, `motionBlur` option.
- Produces: `<AntibullyingVideo />` and composition id `AntibullyingVideo` in `Root.tsx` with `fps=30`, `width=1080`, `height=1920`, duration from the helper.

- [ ] **Step 1: Implement the composition**

Use `TransitionSeries` with `TRANSITION_FRAMES = 10`; each `TransitionSeries.Sequence` renders `<Audio src={staticFile(scene.audioFile)} />` and the matching scene component. **The scene component already renders `<Captions words={scene.words} />` (Task 5, per spec §6.6) — do NOT render captions again here.** Transitions use alternating `slide`/`wipe` with `springTiming` and `motionBlur={{shutterAngle: 180, samples: 8}}`. Add the HUD progress bar following the existing video pattern.

- [ ] **Step 2: Register in Root**

Import `AntibullyingVideo` and `antibullyingData`, compute duration with `durationFromScenesWithTransitions(antibullyingData.scenes, 10, FPS)`, and add a `<Composition id="AntibullyingVideo" ...>` beside the existing entries.

- [ ] **Step 3: Verify build**

Run: `npm run typecheck && npm run build`
Expected: PASS; bundle contains `AntibullyingVideo`.

- [ ] **Step 4: Open preview and check the composition loads**

Run: `npx remotion studio --no-open`
Expected: Studio prints a local URL; opening `http://localhost:3000/AntibullyingVideo` shows the preview without an error overlay.

- [ ] **Step 5: Commit**

```bash
git add src/compositions/AntibullyingVideo.tsx src/Root.tsx
git commit -m "feat: register AntibullyingVideo composition"
```

---

### Task 7: Visual QA, determinism check, final render, docs

**Files:**
- Create: `out/verify/antibullying-*.png`
- Generate: `out/antibullying-3-detik.mp4`
- Modify: `docs/WORKSPACE.md`

**Interfaces:**
- Consumes: registered composition `AntibullyingVideo` (Task 6).
- Produces: QA stills, final MP4, updated workspace documentation entry.

- [ ] **Step 1: Render QA stills at key beats**

Derive six QA frames from the actual composition duration `D` (frames), because the generated VO is ~46.1 s, not ~52 s: use `30`, `round(0.25*D)`, `round(0.5*D)`, `round(0.7*D)`, `round(0.9*D)`, `D-30`. Run for each derived frame:
```bash
npx remotion still AntibullyingVideo out/verify/antibullying-f<FRAME>.png --frame=<FRAME>
```
Expected: six PNGs, no render error, effects visible (shadow/glow not flat).

- [ ] **Step 2: Check safe area and face occlusion**

Inspect the six stills: headline text stays ≥80px from sides and ≥100px from top/bottom; caption box at `bottom: 240` does not cover Dina's face; no angry close-up of Bima anywhere. Fix the worst issue in place and re-render only that frame.

- [ ] **Step 3: Check determinism**

Render the derived mid frame `round(0.5*D)` twice to different files and compare hashes:
```bash
npx remotion still AntibullyingVideo out/verify/det-a.png --frame=<MID>
npx remotion still AntibullyingVideo out/verify/det-b.png --frame=<MID>
certutil -hashfile out/verify/det-a.png SHA256
certutil -hashfile out/verify/det-b.png SHA256
```
Expected: identical hashes. If they differ, find and remove the wall-clock/CSS-transition source before proceeding.

- [ ] **Step 4: Render the final MP4**

Run: `npx remotion render AntibullyingVideo out/antibullying-3-detik.mp4`
Expected: file produced without errors.

- [ ] **Step 5: Verify media properties**

Run: `.\node_modules\@remotion\compositor-win32-x64-msvc\ffprobe.exe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of default=noprint_wrappers=1 out/antibullying-3-detik.mp4`
Expected: `width=1080`, `height=1920`, `r_frame_rate=30/1`, duration matching `durationFromScenesWithTransitions(...)` for the generated 46.1 s VO (roughly 44–45 s), not the old ~52 s estimate.

- [ ] **Step 6: Update workspace documentation**

Add `AntibullyingVideo` and `out/antibullying-3-detik.mp4` to the composition/output tables in `docs/WORKSPACE.md`, and note the new rig/effects files.

- [ ] **Step 7: Final verification and commit**

Run: `npm run typecheck && npm test`
Expected: PASS.
```bash
git add out/verify docs/WORKSPACE.md
git add -f out/antibullying-3-detik.mp4
git commit -m "feat: ship antibullying 2D video with QA stills"
```

---

## Self-Review

- Spec §1–§6 map to Tasks 1–6; §7 verification maps to Task 7; §8 builder-owned details are intentionally left open.
- Review Focus items 1–5 each have a pinned check in Task 1, Task 1+7, Task 2+7, Task 7, and Task 7 respectively.
- Signatures are consistent across tasks: `resolvePose`, `countdownNumber`, `CharacterRig`, `CommentCard`, `CountdownRing`, `ChoiceButtons`, `AntibullyingVideo`.
- No task contains a rewritten program body; code blocks are limited to tests, commands, and exact signatures/constants.
