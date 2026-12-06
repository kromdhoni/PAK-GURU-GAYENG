# 2D Visual Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the visual quality of the existing `AntibullyingVideo` without changing script, voice-over, scene count, or duration.

**Architecture:** A shared `SceneBackdrop` replaces each scene's flat inline background; a single WebGL effect layer is applied only to the backdrop so text and characters stay sharp. Two small fixes remove the duplicated choice-button glow and un-anchor the character's contact shadow. `Captions.tsx` switches to CSS transform shorthands and a per-word spring.

**Tech Stack:** Remotion 4.0.547, React 19, TypeScript strict, `@remotion/effects` (paper/vignette/noise/glow), `@remotion/shapes`, `node --test`, Remotion Studio/stills.

**Spec:** `docs/superpowers/specs/2026-12-06-2d-visual-polish-design.md`

## Global Constraints

- No new packages; all `@remotion/*` stay exactly `4.0.547`.
- No 3D, GLTF, Rive, Lottie, GIF, cloud render, `@remotion/captions`, whisper, zod-types.
- All motion from `useCurrentFrame()` + `interpolate()` / `spring` / `Easing`; no CSS `transition`/`animation`, no `Date.now()`, no `setState` in frame callbacks.
- Use `scale`/`translate`/`rotate` CSS shorthands, never string `transform`.
- `useCurrentFrame()` only in the smallest component that needs it.
- Safe area 80px sides / 100px top-bottom; captions stay at `bottom: 240`.
- Composition remains 1080×1920, 30 fps, 1327 frames / 44.23 s.
- WebGL effects require `Config.setChromiumOpenGlRenderer("angle")` (already set).

## Review Focus

1. Text/character sharpness — effects must touch only the backdrop; pinned by Task 2 still check at frames 332/664.
2. Deterministic orb motion — pure helper test in Task 1, SHA256 check in Task 5.
3. Caption readability & safe area — `bottom: 240` unchanged, no overflow from stroke/spring; Task 4 still check.
4. No duplicated glow — CSS `boxShadow` removed from active choice button; Task 3 still check at frame 664.
5. Anchored contact shadow — shadow must not inherit breath/pose scale; Task 3 still check at frame 332.

---

## File Structure

- Create: `src/compositions/antibullying/components/SceneBackdrop.tsx`
- Create: `src/compositions/antibullying/components/sceneBackdrop.ts` + `sceneBackdrop.test.ts`
- Modify: six `src/compositions/antibullying/scenes/*Scene.tsx`
- Modify: `src/compositions/antibullying/components/ChoiceButtons.tsx`
- Modify: `src/compositions/antibullying/rig/CharacterRig.tsx`
- Modify: `src/components/Captions.tsx`, `src/lib/captions.ts`, `src/lib/captions.test.ts`
- Modify: `docs/WORKSPACE.md` (only if a note is needed)

---

### Task 1: SceneBackdrop helper and component

**Files:**
- Create: `src/compositions/antibullying/components/sceneBackdrop.ts`
- Create: `src/compositions/antibullying/components/sceneBackdrop.test.ts`
- Create: `src/compositions/antibullying/components/SceneBackdrop.tsx`

**Interfaces:**
- Consumes: `theme` from `src/lib/theme.ts`; `paper`, `vignette`, `noise` from `@remotion/effects/<slug>`; `HtmlInCanvas` from `remotion`.
- Produces: `SceneTone = "rose" | "amber" | "emerald"`; `backdropPalette(tone: SceneTone): {base: string; glowA: string; glowB: string}`; `orbOffset(frame: number, index: number): {x: number; y: number}`; `SceneBackdrop({tone}: {tone: SceneTone})`.

- [ ] **Step 1: Write failing tests for the pure helpers**

```ts
import test from "node:test";
import assert from "node:assert/strict";
import { backdropPalette, orbOffset } from "./sceneBackdrop.ts";

test("each tone has a distinct base color", () => {
  const tones = ["rose", "amber", "emerald"] as const;
  const bases = tones.map((t) => backdropPalette(t).base);
  assert.equal(new Set(bases).size, 3);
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
```

- [ ] **Step 2: Run tests to verify RED**

Run: `& "C:\Program Files\nodejs\npm.cmd" test`
Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `./sceneBackdrop.ts`.

- [ ] **Step 3: Implement `sceneBackdrop.ts`**

`SceneTone` union as above. `backdropPalette` returns hex strings from `theme.ts` (rose `#FB7185`, amber `#FBBF24`, emerald `#34D399`) with dark base `#0B1320`. `orbOffset(frame, index)` returns `{x: Math.sin(frame / 90 + index * 1.7) * 40, y: Math.cos(frame / 110 + index * 1.3) * 24}` — no clock, no state.

- [ ] **Step 4: Implement `SceneBackdrop.tsx`**

Absolute `inset: 0` container: layered radial gradients from `backdropPalette(tone)`, a subtle dot-grid via `backgroundImage`, and two orb `<div>`s using `orbOffset(frame, index)` with `translate` shorthand. Wrap the background layers in `<HtmlInCanvas width={1080} height={1920} effects={[paper({}), vignette({}), noise({})]}>`; keep effect params minimal and memoized. Text/children are NOT wrapped.

- [ ] **Step 5: Verify GREEN**

Run: `& "C:\Program Files\nodejs\npm.cmd" test`
Expected: new tests PASS, all 16 baseline tests still pass.

- [ ] **Step 6: Commit**

```bash
git add src/compositions/antibullying/components/
git commit -m "feat: add shared cinematic 2D scene backdrop"
```

---

### Task 2: Adopt the backdrop in all six scenes

**Files:**
- Modify: `src/compositions/antibullying/scenes/{Hook,Impact,Choice,Ripple,Action,Cta}Scene.tsx`
- Consumes: `SceneBackdrop`, `SceneTone` (Task 1).

**Interfaces:**
- Produces: each scene renders `<SceneBackdrop tone={...} />` as the first child of its absolute container, replacing the inline `background: radial-gradient(...)` style.

Tone map (exact): `hook: "amber"`, `impact: "rose"`, `choice: "amber"`, `ripple: "rose"`, `action: "emerald"`, `cta: "emerald"` — per spec §4, CTA uses the emerald palette, not cyan.

- [ ] **Step 1: Replace the inline background in each scene**

For each of the six files: remove the `background: "radial-gradient(...)"` property from the root `<div style={{position:"absolute", inset:0, ...}}>` and insert `<SceneBackdrop tone="<mapped tone>" />` as its first child. Keep `overflow: "hidden"`, padding, and all content untouched.

- [ ] **Step 2: Verify typecheck and data tests**

Run: `& "C:\Program Files\nodejs\npm.cmd" run typecheck && & "C:\Program Files\nodejs\npm.cmd" test`
Expected: PASS, 18 tests.

- [ ] **Step 3: Render three comparison stills**

Run for frames `332`, `664`, `1194`:
`npx remotion still AntibullyingVideo out/verify/polish-f<FRAME>.png --frame=<FRAME>`
Expected: text and characters remain sharp (effects did not touch them); backdrop has visible texture/vignette.

- [ ] **Step 4: Commit**

```bash
git add src/compositions/antibullying/scenes out/verify/polish-f332.png out/verify/polish-f664.png out/verify/polish-f1194.png
git commit -m "feat: apply shared backdrop to six antibullying scenes"
```
(`out/` is gitignored — use `git add -f` for the PNGs.)

---

### Task 3: Remove duplicated glow and anchor the contact shadow

**Files:**
- Modify: `src/compositions/antibullying/components/ChoiceButtons.tsx:53-74`
- Modify: `src/compositions/antibullying/rig/CharacterRig.tsx:131-137`

- [ ] **Step 1: Remove the CSS glow duplication**

In `ChoiceButtons.tsx`, delete `boxShadow: active ? ... : "none"` from the inner button style (line ~73). Reduce the active `<Rect>` from `WIDTH + 56` / `HEIGHT + 56` to `WIDTH + 40` / `HEIGHT + 40`, and its `opacity` from `0.7` to `0.55`. Keep the single `glow` effect unchanged.

- [ ] **Step 2: Un-anchor the shadow from breath**

In `CharacterRig.tsx`, move `<StaticLayer><ShadowPart /></StaticLayer>` out of `<Layer part={root} origin={FOOT_ORIGIN}>` so it renders as a sibling before that layer. All other parts stay in their current layers.

- [ ] **Step 3: Verify with stills**

Run: `npx remotion still AntibullyingVideo out/verify/polish-f664b.png --frame=664` and `npx remotion still AntibullyingVideo out/verify/polish-f332b.png --frame=332`
Expected: no gray halo behind "Lapor"; contact shadow stays planted and unskewed.

- [ ] **Step 4: Commit**

```bash
git add src/compositions/antibullying/components/ChoiceButtons.tsx src/compositions/antibullying/rig/CharacterRig.tsx
git commit -m "fix: single choice glow and anchored character shadow"
```

---

### Task 4: Caption polish with transform shorthands

**Files:**
- Modify: `src/components/Captions.tsx`
- Modify: `src/lib/captions.ts`, `src/lib/captions.test.ts`
- Test: `src/lib/captions.test.ts`

**Interfaces:**
- Consumes: `findActiveWordIndex`, `getChunkStart`, `WordTiming` (existing).
- Produces: `wordPop(frame: number, startFrame: number, fps: number): number` — clamped spring-like 0→1 ramp; `Captions` unchanged props `{words: WordTiming[]; accentColor?: string}`.

- [ ] **Step 1: Write a failing test for `wordPop`**

```ts
import { wordPop } from "./captions.ts";
test("wordPop ramps from 0 to 1 and clamps", () => {
  assert.equal(wordPop(0, 30, 30), 0);
  assert.equal(wordPop(30, 30, 30), 0);
  assert.equal(wordPop(60, 30, 30), 1);
  assert.equal(wordPop(600, 30, 30), 1);
});
```

- [ ] **Step 2: Run tests to verify RED**

Run: `& "C:\Program Files\nodejs\npm.cmd" test`
Expected: FAIL — `wordPop is not a function`.

- [ ] **Step 3: Implement `wordPop`**

`wordPop(frame, startFrame, fps)` returns `Math.min(1, Math.max(0, (frame - startFrame) / (0.35 * fps)))` with an ease-out curve applied inside; pure, no state.

- [ ] **Step 4: Upgrade `Captions.tsx`**

Replace the outer `transform: scale(...)` string with `scale: 0.92 + pop * 0.08` and add `translate` entrance. Replace per-word `transform: isActive ? "scale(1.08)" : "scale(1)"` with `scale: 1 + wordPop(frame, globalStartFrame, fps) * 0.08` for the active word. Replace `padding` changes on active with a stable padding plus background color. Add `WebkitTextStroke: "1px rgba(5,8,20,0.85)"` to non-active words. Keep `WORDS_PER_CHUNK = 4`, `bottom: 240`, and `transition: "none"` (or remove it).

- [ ] **Step 5: Verify**

Run: `& "C:\Program Files\nodejs\npm.cmd" test && & "C:\Program Files\nodejs\npm.cmd" run typecheck`
Expected: 19 tests PASS; typecheck PASS. Render still frame 332 and confirm caption is readable and inside safe area.

- [ ] **Step 6: Commit**

```bash
git add src/components/Captions.tsx src/lib/captions.ts src/lib/captions.test.ts
git commit -m "feat: polish captions with per-word spring and shorthand transforms"
```

---

### Task 5: Final QA, re-render, and docs

**Files:**
- Generate: `out/antibullying-3-detik.mp4` (overwrite), `out/verify/polish-*.png`
- Modify: `docs/WORKSPACE.md` (only if a note is needed)

- [ ] **Step 1: Render the six pinned QA stills**

Frames: `30, 332, 664, 929, 1194, 1297`. Save as `out/verify/polish-f<FRAME>.png`. Check: no text blur, no halo, shadow planted, captions unobstructed.

- [ ] **Step 2: Determinism check**

Render frame 664 twice, compare hashes with `certutil -hashfile ... SHA256`. Expected: identical.

- [ ] **Step 3: Re-render and verify the final MP4**

Run: `npx remotion render AntibullyingVideo out/antibullying-3-detik.mp4`
Then: `.\node_modules\@remotion\compositor-win32-x64-msvc\ffprobe.exe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of default=noprint_wrappers=1 out/antibullying-3-detik.mp4`
Expected: `width=1080`, `height=1920`, `r_frame_rate=30/1`, `duration≈44.245`, 1327 frames.

- [ ] **Step 4: Final verification and commit**

Run: `& "C:\Program Files\nodejs\npm.cmd" test && & "C:\Program Files\nodejs\npm.cmd" run typecheck`
Expected: all green.
```bash
git add -f out/antibullying-3-detik.mp4 out/verify/polish-*.png
git add docs/WORKSPACE.md
git commit -m "feat: ship polished antibullying 2D video"
```

---

## Self-Review

- Spec §4 approaches → Task 1–4; §5 decisions → Tasks 1, 3, 4; §6 verification → Task 5.
- Review Focus 1–5 pinned to Task 2, Task 1+5, Task 4, Task 3, Task 3 respectively.
- Interfaces consistent: `SceneTone`, `backdropPalette`, `orbOffset`, `SceneBackdrop`, `wordPop`.
- No code bodies beyond tests/signatures and exact constants; parameter tuning left to builder as the spec says.
- Proportion: plan shorter than code it describes; no transcript.
