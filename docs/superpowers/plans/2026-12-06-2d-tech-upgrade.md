# 2D Tech Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deploy the approved 2D tooling upgrade: seven Remotion packages pinned to 4.0.547 and three project-local 2D skills dated 2026-12-06, with 3D left untouched.

**Architecture:** `npx remotion add` declares the packages at the version matching the installed Remotion runtime. Three self-contained skills live in `.agents/skills/`, each validated by a fixed application scenario run first without the skill (baseline) and then with it. No `src/` changes; the existing rig, caption component, and SFX helper are consumed as-is.

**Tech Stack:** Remotion 4.0.547, React 19, TypeScript strict, npm, `node --test`, OpenCode skill discovery, subagent application tests.

**Spec:** `docs/superpowers/specs/2026-12-06-2d-tech-upgrade-design.md`

## Global Constraints

- Every `@remotion/*` resolved version must be exactly `4.0.547`; `latest` is `4.0.548` and is forbidden.
- Install via `npx remotion add <pkg> --package-manager npm` (the project has `package-lock.json`).
- Do not modify `src/`, `scripts/`, `public/`, or `skills-lock.json`.
- Do not install, use, remove, or rewrite `@remotion/three`, `three`, `@react-three/fiber`, or `@types/three`; defer all 3D until 2D is final.
- Do not install `@remotion/gsap`, `@remotion/skia`, `@remotion/captions`, Rive, Lottie, or cloud-render packages.
- Motion rules in skills: `useCurrentFrame()` + `interpolate()` / `spring` / `Easing`; no CSS `transition`/`animation`, no `Date.now()`, no `setState` per frame.
- CSS shorthand `scale` / `translate` / `rotate`, never string `transform`.
- Safe area 80px sides / 100px top-bottom; caption position stays `bottom: 240`.
- Skill IDs: `2d-character-acting`, `2d-motion-timing`, `2d-sound-design`. Each `SKILL.md` has `name`, `description` starting "Use when...", and `metadata.created: 2026-12-06`; body in Indonesian.
- Skills are self-contained single `SKILL.md` files (no `references/` directory).

## Review Focus

1. `npx remotion add` resolving 4.0.548 instead of 4.0.547 → Task 1 inline version check pins it.
2. Accidental edit of an existing caret specifier or a 3D package → Task 5 `git diff --name-only` scope check.
3. A skill teaching CSS transition / `Date.now()` / `setState`-per-frame / string `transform` → Tasks 2–4 with-skill checklist and Task 5 final scan.
4. Sound-design skill suggesting remote `@remotion/sfx` URLs for an offline render → Task 4 explicit negative assertion.
5. A skill not discoverable by OpenCode (wrong ID or description not starting "Use when...") → Tasks 2–4 load check via `skill` tool, repeated in Task 5.

---

## File Structure

- Modify: `package.json`, `package-lock.json` (Task 1)
- Create: `.agents/skills/2d-character-acting/SKILL.md` (Task 2)
- Create: `.agents/skills/2d-motion-timing/SKILL.md` (Task 3)
- Create: `.agents/skills/2d-sound-design/SKILL.md` (Task 4)
- Create/append: `docs/superpowers/specs/2026-12-06-2d-skill-validation.md` (Tasks 2–4)
- Modify: `docs/WORKSPACE.md` (Task 5)

---

### Task 1: Install and pin the seven 2D packages

**Files:**
- Modify: `package.json`, `package-lock.json`
- Test: inline `node -e` version check (no new script file)

**Interfaces:**
- Consumes: installed `remotion@4.0.547` and npm as package manager.
- Produces: declared dependencies `@remotion/motion-blur`, `@remotion/noise`, `@remotion/layout-utils`, `@remotion/animation-utils`, `@remotion/rough-notation`, `@remotion/rounded-text-box`, `@remotion/sfx`, all resolving to `4.0.547`.

- [ ] **Step 1: Install the packages**

Run:
```bash
npx remotion add @remotion/motion-blur @remotion/noise @remotion/layout-utils @remotion/animation-utils @remotion/rough-notation @remotion/rounded-text-box @remotion/sfx --package-manager npm
```
Expected: success; all seven names added to `dependencies` in `package.json`.

- [ ] **Step 2: Verify resolved versions**

Run:
```bash
node -e "const deps=Object.keys(require('./package.json').dependencies).filter(n=>n.startsWith('@remotion/'));const bad=deps.filter(n=>require('./node_modules/'+n+'/package.json').version!=='4.0.547');console.log('@remotion packages:',deps.length,'wrong version:',bad);process.exit(bad.length?1:0)"
```
Expected: exit 0, `wrong version: []`. If any package resolved to 4.0.548, reinstall with `npm install --save-exact @remotion/<name>@4.0.547` and re-run the check.

- [ ] **Step 3: Verify the workspace still builds**

Run: `npm run typecheck && npm test && npm run build`
Expected: typecheck PASS, 16 tests PASS, bundle succeeds.

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: add 2D Remotion packages pinned to 4.0.547"
```

---

### Task 2: Skill `2d-character-acting`

**Files:**
- Create: `.agents/skills/2d-character-acting/SKILL.md`
- Create/append: `docs/superpowers/specs/2026-12-06-2d-skill-validation.md`

**Interfaces:**
- Consumes: `CharacterRig` props `{pose: PoseName; fromFrame: number; accentColor?: string}` from `src/compositions/antibullying/rig/CharacterRig.tsx`; `POSES`, `resolvePose`, `PoseName` from `rig/poses.ts`; `breathOffset`, `eyeLeadFrame`, `isBlinking` from `rig/acting.ts`; layer order `shadow → hairBack → torso → armBack → head → hairFront → browL → browR → eyeL → eyeR → mouth → armFront → hand → accent`.
- Produces: loadable OpenCode skill ID `2d-character-acting`.

- [ ] **Step 1: Record the baseline scenario and pass/fail checklist**

In the validation doc, write this exact task prompt:
> "In a 1080×1920, 30 fps 2D scene, Dina sees a comment at frame 90. Move her from `neutral` to `hurt`, keep idle breathing and one blink, let eyes lead the head by 4 frames, land the reaction on the spoken word whose `startMs` is 3000 ms, then hold for 10 frames. Write the TSX using the project's `CharacterRig` helpers. No CSS transition/animation, `Date.now()`, `setState` per frame, string `transform`, or 3D."

Checklist (all must hold): uses `CharacterRig` with `pose="hurt"` and a frame-based `fromFrame`; reuses `breathOffset`/`isBlinking`/`eyeLeadFrame` instead of reimplementing; spring/Easing transition rather than linear `smooth()`; word `startMs` converted with `(ms/1000)*fps`; hold 8–12 frames; shorthand `scale`/`translate`/`rotate`; safe area 80/100; none of the forbidden constructs.

- [ ] **Step 2: Run the baseline without the skill**

Dispatch a fresh subagent with the prompt and the four rig file paths, but no skill instructions. Record its exact choices and violations verbatim in the validation doc.

- [ ] **Step 3: Write `SKILL.md`**

Frontmatter as specified in Global Constraints. Body sections, in order: "Use when" triggers; layer order and z-order rule; four pose presets `neutral`/`hurt`/`shocked`/`brave` (no `angry`); acting grammar with exact constants (idle 0.6 Hz, scale 1↔1.015, translateY 0↔−3px; blink every ~75 frames for 5 frames; eye-lead 4 frames; word-timed hit via `(startMs/1000)*fps`; hold 8–12 frames); spring transition rule; determinism and no-3D rules; one short real TSX snippet from `CharacterRig`.

- [ ] **Step 4: Run the scenario with the skill and verify**

Load `.agents/skills/2d-character-acting/SKILL.md` into a fresh subagent, give the same prompt, and check the checklist. If any item fails, make one targeted refactor to `SKILL.md` and re-run once. Record the result in the validation doc.

- [ ] **Step 5: Confirm discovery and commit**

Load the skill with the `skill` tool using ID `2d-character-acting`; confirm its description is advertised. Then:
```bash
git add .agents/skills/2d-character-acting docs/superpowers/specs/2026-12-06-2d-skill-validation.md
git commit -m "feat: add 2d character acting skill"
```

---

### Task 3: Skill `2d-motion-timing`

**Files:**
- Create: `.agents/skills/2d-motion-timing/SKILL.md`
- Append: `docs/superpowers/specs/2026-12-06-2d-skill-validation.md`

**Interfaces:**
- Consumes: `WordTiming` and `findActiveWordIndex`/`getChunkStart` from `src/lib/captions.ts`; `spring`, `interpolate`, `Easing`, `useCurrentFrame`, `useVideoConfig` from `remotion`; `evolvePath` from `@remotion/paths`.
- Produces: loadable OpenCode skill ID `2d-motion-timing`.

- [ ] **Step 1: Record the baseline scenario and pass/fail checklist**

Exact prompt:
> "In a 30 fps composition, time three beats: a headline entering over 15 frames, a 3-2-1 countdown ring drawn with `evolvePath`, and a caption word pop at `startMs = 3000`. Choose `interpolate`, `spring`, or `Easing` for each and write the TSX. Everything must be seekable to any frame; no CSS transition/animation, `Date.now()`, `setState` per frame, or string `transform`."

Checklist: linear progress uses `interpolate` with clamped `extrapolateLeft`/`extrapolateRight`; organic motion uses `spring({frame, fps, config})` or `Easing`; countdown path progress derived from `frame`; word pop frame = `(3000/1000)*fps = 90`; all values from `useCurrentFrame()`; CSS shorthands used; none of the forbidden constructs.

- [ ] **Step 2: Run baseline, write skill, re-test, commit**

Follow the same four-step pattern as Task 2 steps 2–5. `SKILL.md` body sections: decision table (`interpolate` vs `spring` vs `Easing`); frame↔ms conversion; word-timing pattern; clamped ranges and hold frames; CSS shorthand rule; anti-pattern list with a one-line reason each. Commit message: `feat: add 2d motion timing skill`.

---

### Task 4: Skill `2d-sound-design`

**Files:**
- Create: `.agents/skills/2d-sound-design/SKILL.md`
- Append: `docs/superpowers/specs/2026-12-06-2d-skill-validation.md`

**Interfaces:**
- Consumes: `SfxName = "pop" | "click" | "whoosh" | "ding"`, `SfxCue` props `{name: SfxName; from: number; volume?: number}` with default `0.28`, backed by `staticFile(SFX_FILES[name])` inside a 20-frame `Sequence` from `src/lib/sfx.tsx`.
- Produces: loadable OpenCode skill ID `2d-sound-design`.

- [ ] **Step 1: Record the baseline scenario and pass/fail checklist**

Exact prompt:
> "Add SFX to a 2D scene at 30 fps: `pop` when a comment card appears at frame 90, `click` when a choice button activates at frame 140, `whoosh` before a wipe at frame 200, `ding` at the CTA at frame 300. Use only the project's existing helper and local assets; the render must work offline. Do not change `src/` or `public/`."

Checklist: all four cues use `SfxCue` with valid `SfxName` and frame-based `from` (90/140/200/300); volumes in the existing 0.18–0.38 range; no new dependencies or asset files; no remote URL from `@remotion/sfx`; no music/ducking/loudness standard introduced; timing derived from frames, not wall-clock audio time.

- [ ] **Step 2: Run baseline, write skill, re-test, commit**

Follow the same four-step pattern as Task 2 steps 2–5. `SKILL.md` body sections: cue-to-event mapping table; `SfxCue` signature and volume defaults; explicit statement that `@remotion/sfx` is a remote-URL catalog reference only and must not be used for offline renders; explicit statement that music/ducking/loudness are out of scope until 2D is final; frame-based sync rule. Commit message: `feat: add 2d sound design skill`.

---

### Task 5: Documentation and final verification

**Files:**
- Modify: `docs/WORKSPACE.md`
- Test: `node -e` version check, `npm test`, `npm run typecheck`, `npm run build`, `git diff --name-only`

**Interfaces:**
- Consumes: outputs of Tasks 1–4.
- Produces: final upgraded workspace with no 3D changes.

- [ ] **Step 1: Update workspace notes**

Add a short section to `docs/WORKSPACE.md` listing the seven new 2D packages, the three new skill IDs, and the rule "3D ditahan sampai video 2D final". Do not rewrite existing sections.

- [ ] **Step 2: Final checks**

Run:
```bash
node -e "const deps=Object.keys(require('./package.json').dependencies).filter(n=>n.startsWith('@remotion/'));const bad=deps.filter(n=>require('./node_modules/'+n+'/package.json').version!=='4.0.547');console.log(bad);process.exit(bad.length?1:0)"
npm test
npm run typecheck
npm run build
git diff --name-only HEAD~4..HEAD
```
Expected: 16 tests PASS, typecheck PASS, build succeeds, and the diff contains only `package.json`, `package-lock.json`, the three skill directories, `docs/superpowers/specs/2026-12-06-2d-skill-validation.md`, and `docs/WORKSPACE.md`. No `src/`, `scripts/`, `public/`, `skills-lock.json`, or 3D file appears.

- [ ] **Step 3: Confirm all three skills load**

Load each ID with the `skill` tool: `2d-character-acting`, `2d-motion-timing`, `2d-sound-design`. Expected: each loads with its own SKILL.md body and `metadata.created: 2026-12-06`.

- [ ] **Step 4: Commit**

```bash
git add docs/WORKSPACE.md docs/superpowers/specs/2026-12-06-2d-skill-validation.md
git commit -m "docs: record 2D tooling upgrade and skill validation"
```

---

## Self-Review

- Spec §1–§3 → Global Constraints and Review Focus; §4 approach A → Architecture; §5.1 → Task 1; §5.2 → Tasks 2–4; §5.3 → File Structure + Task 5; §5.4 → Task 1 step 2, Task 5 step 2, and skill test protocol in Tasks 2–4; §6 → Tasks 1–5; §7 → concrete snippets and exact prompts in Tasks 2–4.
- Every step produces one checkable artifact; no TBD lines.
- Types and IDs consistent across tasks: `WordTiming`, `SfxName`, `PoseName`, three skill IDs.
- No changes to `src/`, `scripts/`, `public/`, `skills-lock.json`, or 3D packages anywhere in the plan.
