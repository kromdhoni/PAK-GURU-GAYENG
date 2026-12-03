# Motion Graphic Studio — 12 Perbaikan Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menjalankan 12 perbaikan hasil analisa project: Git, README, helper durasi, pemindahan Captions, script render generik, penggabungan script VO, ekstraksi VideoShell, pemecahan WifiHackScenes, theme.ts, penamaan magic number, unit test, dan hardening .gitignore.

**Architecture:** Repo Remotion 17 komposisi (16 video + starter) dengan pola data-driven: `src/data/*.json` (timing per kata) → orkestrator `*Video.tsx` → scenes. Refactor bersifat **behavior-preserving**: semua nilai CSS/animasi dipertahankan persis, diverifikasi lewat hash still-render sebelum/seselah. Script VO Python (edge-tts) disatukan jadi satu engine + config JSON per video.

**Tech Stack:** Remotion 4.0.547, React 19, TypeScript strict (tsc --noEmit), Node 24 (`node --test` untuk unit test TS), Python 3.12 + edge-tts 7.3.1, PowerShell (shell eksekusi).

**Spec:** Tidak ada file spec terpisah — spesifikasi adalah 12 poin analisa sesi sebelumnya, dipadukan pada bagian "Spesifikasi" di bawah.

## Global Constraints

- **Tidak boleh ada perubahan visual**: hash PNG still-render frame yang sama harus identik sebelum/seselah Task 3, 6, 7, 8, 9.
- **Tidak boleh regenerate audio/VO yang sudah ada**: edge-tts non-deterministik; config baru hanya divalidasi terhadap JSON yang sudah ada, tidak ditulis ulang.
- **Durasi semua 16 video tidak boleh berubah**: output `npx remotion compositions` wajib identik dengan baseline (Task 1).
- Resolusi/FPS tetap: 1080×1920 @ 30fps untuk semua komposisi.
- `npm run typecheck` (tsc --noEmit, strict) harus lolos di setiap task.
- Dependency baru hanya `@types/node` (devDep). Jangan tambah framework test lain.
- Semua path/ID komposisi memakai nama yang sudah ada; jangan rename komposisi atau file audio.
- Commit messages bahasa Inggris, format conventional (`chore:`, `refactor:`, `docs:`, `test:`).
- Kerja in-place di direktori ini (repo di-init di lokasi ini; tidak ada worktree karena repo belum ada).

## Review Focus

1. **Durasi komposisi berubah** akibat refactor rumus di Root.tsx → test `duration.test.ts` (Task 2) + diff `npx remotion compositions` vs baseline.
2. **Visual drift di VideoShell** (urutan DOM, nilai CSS, atau angka glow berbeda dari asli) → hash still-compare per video (Task 7, 8) dengan frame yang menampilkan konten scene.
3. **Import Captions salah di salah satu dari 16 file** (path lama `./klik-link/Captions` tertinggal) → typecheck gagal; verifikasi `npm run typecheck` + grep sisa import lama (Task 3).
4. **Config VO tidak setara dengan script lama** (prefix audio, voice/rate/pitch, timing style, tail berbeda) → test `test_vo_configs.py` membandingkan config vs `src/data/*.json` yang sudah ada (Task 5).
5. **Test runner tidak menemukan file test di Windows** (glob/kutip npm script) → langkah verifikasi `npm test` wajib menampilkan jumlah test > 0, bukan "no tests found" (Task 2).

## Spesifikasi (12 Poin → Task)

| # | Poin Analisa | Task |
|---|---|---|
| 1 | Git init + initial commit | Task 1 |
| 2 | README pipeline & arsitektur | Task 10 |
| 3 | Helper durasi di Root.tsx | Task 2 |
| 4 | Pindahkan Captions ke components/ | Task 3 |
| 5 | Script render generik | Task 4 |
| 6 | Satukan 16 script generate_vo | Task 5 |
| 7 | Ekstraksi VideoShell (11 orkestrator) | Task 7 + Task 8 |
| 8 | Pecah WifiHackScenes.tsx (1.542 baris) | Task 9 |
| 9 | theme.ts sentralisasi warna | Task 6 |
| 10 | Penamaan magic number `+12` | Task 2 (SCENE_TAIL_FRAMES) |
| 11 | Unit test durasi/timing | Task 2, 3, 5 |
| 12 | .gitignore `__pycache__` | Task 1 |

---

### Task 1: Git Init + Baseline Verifikasi

**Files:**
- Modify: `.gitignore`
- Create (artifacts, gitignored): `out/compositions-baseline.txt`, `out/verify/*-f120-before.png`

**Interfaces:**
- Consumes: —
- Produces: repo git branch `main`; baseline `npx remotion compositions` output; 11 still PNG baseline untuk Task 3/7/8/9.

- [ ] **Step 1: Hardening .gitignore**

Tambahkan baris berikut ke `.gitignore` (poin #12):

```
__pycache__/
*.pyc
```

- [ ] **Step 2: Cek identitas Git**

Run: `git config user.email`
Jika kosong, set lokal: `git config user.email "kromd@localhost"` dan `git config user.name "kromd"` (bisa diubah user kapan saja).

- [ ] **Step 3: Init repo + initial commit**

```powershell
git init -b main
git add -A
git status   # pastikan node_modules/ dan out/ TIDAK muncul
git commit -m "chore: initial commit (16 videos, remotion studio)"
```
Expected: commit sukses; `git status` bersih.

- [ ] **Step 4: Capture baseline durasi komposisi**

```powershell
npx remotion compositions | Out-File -Encoding utf8 out/compositions-baseline.txt
```
Expected: file berisi 17 baris ID + durationInFrames. Catat: diff di Task 2 & Task 11 dibandingkan ke file ini.

- [ ] **Step 5: Capture 11 still baseline (frame 120)**

Jalankan untuk setiap ID: `KlikLinkVideo`, `FiberOptikVideo`, `PerangkatJaringanVideo`, `WifiLemotVideo`, `LaptopLemotVideo`, `WifiHackVideo`, `KabelStraightVideo`, `KabelCrossoverVideo`, `SejarahWifiVideo`, `IpSubnet24Video`, `PhishingVideo`:

```powershell
npx remotion still <ID> out/verify/<ID>-f120-before.png --frame=120
```
Expected: 11 file PNG. (Bundle pertama lambat ~1-2 menit, berikutnya cache.)

---

### Task 2: Duration Helpers + Named Magic Number + Tests (Poin #3, #10, #11)

**Files:**
- Create: `src/lib/duration.ts`, `src/lib/duration.test.ts`
- Modify: `src/Root.tsx` (10 blok `Math.ceil(...)` + 6 blok reduce), `package.json` (script `test`, devDep `@types/node`)

**Interfaces:**
- Consumes: —
- Produces (dipakai Root.tsx):
  - `SCENE_TAIL_FRAMES: number` — nilai `12`
  - `durationFromTotalMs(totalDurationMs: number, fps: number): number` → `Math.ceil((totalDurationMs / 1000) * fps)`
  - `durationFromScenesWithTransitions(scenes: ReadonlyArray<{ durationMs: number }>, transitionFrames: number, fps: number): number` → `sum(round(durationMs/1000*fps)) - (scenes.length - 1) * transitionFrames + SCENE_TAIL_FRAMES`
  - package.json: `"test": "node --test \"src/**/*.test.ts\""`, devDep `"@types/node"`

- [ ] **Step 1: Install @types/node + tambah script test**

Run: `npm install -D @types/node`
Edit `package.json`: tambah script `"test": "node --test \"src/**/*.test.ts\""`.

- [ ] **Step 2: Tulis test yang gagal (TDD)**

Buat `src/lib/duration.test.ts`:

```ts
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
```

Note: import memakai ekstensi `.ts` (wajib untuk Node type-stripping).

- [ ] **Step 3: Jalankan test, pastikan GAGAL**

Run: `npm test`
Expected: FAIL — module `./duration.ts` not found.

- [ ] **Step 4: Implement `src/lib/duration.ts`**

Isi ketiga ekspor sesuai Interfaces di atas (satu file kecil, tanpa dependensi lain).

- [ ] **Step 5: Jalankan test, pastikan LULUS**

Run: `npm test`
Expected: 3 pass, 0 fail. (Bila "no tests found" → perbaiki kutip glob di package.json dulu.)

- [ ] **Step 6: Refactor Root.tsx memakai helpers**

Ganti 10 blok `Math.ceil((xxxData.totalDurationMs / 1000) * FPS)` → `durationFromTotalMs(xxxData.totalDurationMs, FPS)`; ganti 6 blok reduce (WIFIHACK, IP24, CROSSOVER, STRAIGHT, SEJARAH_WIFI, PHISHING) → `durationFromScenesWithTransitions(xxxData.scenes, XXX_TRANSITION_FRAMES, FPS)`. Nilai konstanta transisi per video tetap di file masing-masing.

- [ ] **Step 7: Verifikasi typecheck + durasi tidak berubah**

```powershell
npm run typecheck
npx remotion compositions | Out-File -Encoding utf8 out/compositions-after-task2.txt
Compare-Object (Get-Content out/compositions-baseline.txt) (Get-Content out/compositions-after-task2.txt)
```
Expected: typecheck tanpa error; Compare-Object menghasilkan output KOSONG (identik).

- [ ] **Step 8: Commit**

```powershell
git add src/lib/duration.ts src/lib/duration.test.ts src/Root.tsx package.json package-lock.json
git commit -m "refactor: extract duration helpers, name +12 tail, add duration tests"
```

---

### Task 3: Pindahkan Captions + Ekstrak Logika Timing (Poin #4, #11)

**Files:**
- Create: `src/components/Captions.tsx` (pindah), `src/lib/captions.ts`, `src/lib/captions.test.ts`
- Delete: `src/compositions/klik-link/Captions.tsx`
- Modify: 16 file `src/compositions/*Video.tsx` (import path saja)

**Interfaces:**
- Consumes: —
- Produces:
  - `src/lib/captions.ts`: `type WordTiming = { text: string; startMs: number; endMs: number }`; `findActiveWordIndex(words: WordTiming[], currentMs: number): number`; `getChunkStart(activeIndex: number, wordsPerChunk: number): number`
  - `src/components/Captions.tsx`: `Captions: React.FC<{ words: WordTiming[]; accentColor?: string }>` (render persis seperti sekarang) + re-export `WordTiming`.
  - Semua importer memakai `from "../components/Captions"`.

- [ ] **Step 1: Tulis test yang gagal (TDD)**

Buat `src/lib/captions.test.ts` — pin perilaku lama `Captions.tsx` baris 28-44:

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { findActiveWordIndex, getChunkStart, WordTiming } from "./captions.ts";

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
```

- [ ] **Step 2: Jalankan test, pastikan GAGAL**

Run: `npm test` → FAIL (module not found).

- [ ] **Step 3: Implement `src/lib/captions.ts`**

Pindahkan type `WordTiming` dan ekstrak dua fungsi murni dari logika Captions lama (findIndex exact → fallback loop terakhir yang `currentMs >= startMs` → 0; chunk = `Math.floor(activeIndex / wordsPerChunk) * wordsPerChunk`).

- [ ] **Step 4: Pindahkan komponen**

`git mv src/compositions/klik-link/Captions.tsx src/components/Captions.tsx` (atau move manual), lalu refactor isi file: logika baris 28-44 diganti panggilan `findActiveWordIndex`/`getChunkStart`; **JSX render, style, angka (46px, damping 14, dst) tidak berubah sama sekali**. Import `WordTiming` dari `../lib/captions` dan re-export.

- [ ] **Step 5: Update 16 import**

Ganti `from "./klik-link/Captions"` → `from "../components/Captions"` di 16 file: KlikLink, WifiLemot, FiberOptik, PerangkatJaringan, LaptopLemot, WifiHack, KabelStraight, KabelCrossover, SejarahWifi, IpSubnet24, Phishing, Cloud3D, Sinyal5G3D, Bug1947, Qwerty1873, JuiceJacking3D.

- [ ] **Step 6: Verifikasi**

```powershell
npm test
npm run typecheck
rg "\./klik-link/Captions" src   # expected: tidak ada hasil
npx remotion still KlikLinkVideo out/verify/KlikLinkVideo-f120-after3.png --frame=120
(Get-FileHash out/verify/KlikLinkVideo-f120-before.png).Hash -eq (Get-FileHash out/verify/KlikLinkVideo-f120-after3.png).Hash
```
Expected: test pass; typecheck bersih; grep kosong; hash `True`.

- [ ] **Step 7: Commit**

```powershell
git add -A src
git commit -m "refactor: move Captions to components, extract caption timing helpers with tests"
```

---

### Task 4: Script Render Generik (Poin #5)

**Files:**
- Modify: `package.json` (scripts)

**Interfaces:**
- Consumes: —
- Produces: `"render": "remotion render"` — dipakai `npm run render -- <CompositionId> <output.mp4>`.

- [ ] **Step 1: Hapus 16 script render bernama, ganti satu script generik**

Hapus `render`, `render:wifi`, `render:fiber`, `render:netdev`, `render:laptop`, `render:phishing`, `render:history`, `render:cloud3d`, `render:5g3d`, `render:bug1947`, `render:qwerty`, `render:straight`, `render:crossover`, `render:ip24`, `render:wifihack`, `render:juice3d`, `render:starter`. Tambah:

```json
"render": "remotion render"
```

- [ ] **Step 2: Verifikasi plumbing render**

Run: `npm run render -- TikTokStarter out/starter-check.mp4 --frames=0-9`
Expected: file `out/starter-check.mp4` terbentuk (10 frame). Hapus file setelah lolos: `Remove-Item out/starter-check.mp4`.

- [ ] **Step 3: Commit**

```powershell
git add package.json package-lock.json
git commit -m "chore: replace 16 named render scripts with one generic render script"
```

---

### Task 5: Satukan 16 Script VO (Poin #6, #11)

**Files:**
- Create: `scripts/vo_loader.py`, `scripts/vo/*.json` (16 config), `scripts/test_vo_configs.py`
- Rewrite: `scripts/generate_vo.py` (jadi CLI unik)
- Delete: 16 file `scripts/generate_vo_*.py` (semua kecuali yang sudah jadi engine), `scripts/__pycache__/`
- Keep: `scripts/voice_preset.py`, `generate_voice_samples.py`, `generate_sfx.py`, `prepare_mascot.py`, `remove_mascot_bg.py`

**Interfaces:**
- Consumes: —
- Produces:
  - `scripts/vo_loader.py`: `load_config(key: str) -> dict` (baca `scripts/vo/<key>.json`), `CONFIG_KEYS: list[str]`
  - Skema config per video:
    ```json
    {
      "key": "wifi-hack",
      "audioPrefix": "wifihack-",
      "dataFile": "src/data/wifiHackData.json",
      "voice": { "preset": true },
      "timingStyle": "cumulative",
      "tailMs": 0,
      "scenePauseMs": 450,
      "retryAttempts": 1,
      "decimalPlaces": 0,
      "scenes": [ { "id": "hook", "title": "…", "text": "…" } ]
    }
    ```
    (`voice` alternatif: `{ "preset": false, "voice": "id-ID-ArdiNeural", "rate": "+6%", "pitch": null }` — 5 video legacy; `title` hanya untuk wifi-hack & juice-jacking; `timingStyle`: `"global"` = pakai `globalStartMs/globalEndMs` + `tailMs` 600, `"cumulative"` = pakai `startMs` + tail 0.)
  - CLI: `python scripts/generate_vo.py --list` | `python scripts/generate_vo.py <key> [--dry-run]`

- [ ] **Step 1: Tulis test yang gagal (TDD)**

Buat `scripts/test_vo_configs.py` (unittest) yang memvalidasi SETIAP config terhadap data yang sudah ada — tanpa jaringan:
- 16 config ada; `CONFIG_KEYS` unik; `audioPrefix` unik; `dataFile` unik dan file-nya ada.
- `scenes[*].id` urut & identik dengan `scenes[*].id` di `src/data/<dataFile>`; `text` identik (JSON = kebenaran; bila beda, samakan config ke JSON).
- `audioFile` hasil `audio/<prefix><id>.mp3` identik dengan field `audioFile` di JSON, dan file MP3-nya ada di `public/audio/`.
- Top-level JSON `voice`/`rate`/`pitch` identik dengan resolved voice config (preset → `voice_preset.VOICE/RATE/PITCH`).
- `timingStyle` konsisten: JSON scene punya `globalStartMs` → `"global"`; punya `startMs` → `"cumulative"`.
- `tailMs` == `totalDurationMs - sum(durationMs)` (dibulatkan 0 desimal).
- `scenePauseMs == 450` terverifikasi dari `durationMs - lastWord.endMs` pada minimal 1 scene per video.

- [ ] **Step 2: Jalankan test, pastikan GAGAL**

Run: `python -m unittest discover -s scripts -p "test_vo_configs.py" -v`
Expected: FAIL (config belum ada / module not found).

- [ ] **Step 3: Transkrip 16 config ke `scripts/vo/<key>.json`**

Salin `SCENES` (id, title bila ada, text) + semua parameter dari masing-masing script lama. Mapping key → script lama → dataFile:

| key | script lama | dataFile | voice | timing |
|---|---|---|---|---|
| klik-link | generate_vo.py | klikLinkData.json | legacy +6% | global |
| wifi-lemot | generate_vo_wifi.py | wifiLemotData.json | legacy +6% | global |
| laptop-lemot | generate_vo_laptop.py | laptopLemotData.json | legacy +6% | global |
| fiber-optik | generate_vo_fiber.py | fiberOptikData.json | legacy +6% | global |
| perangkat-jaringan | generate_vo_netdev.py | perangkatJaringanData.json | legacy +6% | global |
| wifi-hack | generate_vo_wifihack.py | wifiHackData.json | preset | cumulative, title |
| kabel-crossover | generate_vo_crossover.py | kabelCrossoverData.json | preset | global |
| kabel-straight | generate_vo_straight.py | kabelStraightData.json | preset | global |
| cloud-3d | generate_vo_cloud3d.py | cloud3dData.json | preset | global |
| bug-1947 | generate_vo_bug1947.py | bug1947Data.json | preset | global |
| sinyal-5g | generate_vo_5g3d.py | sinyal5gData.json | preset | global |
| qwerty-1873 | generate_vo_qwerty.py | qwerty1873Data.json | preset | global |
| phishing | generate_vo_phishing.py | phishingData.json | preset | global |
| ip-subnet-24 | generate_vo_ip24.py | ipSubnet24Data.json | preset | global |
| sejarah-wifi | generate_vo_history.py | sejarahWifiData.json | preset | global |
| juice-jacking | generate_vo_juicejacking.py | juiceJackingData.json | preset | cumulative, title, retry 4, 1 desimal |

- [ ] **Step 4: Implement `scripts/vo_loader.py`**

Loader + validasi skema minimal (field wajib ada, tipe benar).

- [ ] **Step 5: Jalankan test, pastikan LULUS**

Run: `python -m unittest discover -s scripts -p "test_vo_configs.py" -v`
Expected: semua assertion pass. Bila ada mismatch teks/voice/tail → perbaiki **config** (bukan JSON data, karena output sudah ter-publish).

- [ ] **Step 6: Rewrite `scripts/generate_vo.py` sebagai engine unik**

Struktur: import `edge_tts` **di dalam fungsi** (supaya loader/test tidak butuh edge-tts); `--list` mencetak 16 key; tanpa argumen → print usage; `--dry-run` mencetak rencana payload (scene ids, path output, voice resolved) tanpa menyentuh jaringan/tulisan file; mode normal: per scene → stream edge-tts (WordBoundary), tulis MP3 ke `public/audio/<prefix><id>.mp3`, kumpul timings sesuai `timingStyle` (global: `globalStartMs/globalEndMs` kumulatif + tail `tailMs`; cumulative: `startMs` kumulatif + tail 0), bulatkan sesuai `decimalPlaces`, `retryAttempts` percobaan dengan sleep 1.5s, lalu tulis ulang `dataFile` dengan top-level `voice/rate/(pitch)/totalDurationMs/scenes` — **struktur identik dengan JSON lama**.

- [ ] **Step 7: Verifikasi CLI tanpa jaringan**

```powershell
python scripts/generate_vo.py --list          # 16 key
python scripts/generate_vo.py wifi-hack --dry-run   # rencana payload cocok dengan JSON
python scripts/generate_vo.py --dry-run       # usage/daftar, exit code 0
```

- [ ] **Step 8: Hapus 16 script lama + pycache**

Pastikan tidak ada file yang meng-import module lama (`rg "generate_vo_" scripts src`), lalu hapus semua `scripts/generate_vo_*.py` (kecuali `generate_vo.py` baru itu sendiri) dan hapus `scripts/__pycache__`.

- [ ] **Step 9: Final test**

Run: `python -m unittest discover -s scripts -p "test_vo_configs.py" -v` → LULUS.

- [ ] **Step 10: Commit**

```powershell
git add -A scripts
git commit -m "refactor: unify 16 VO generation scripts into one config-driven engine"
```

---

### Task 6: theme.ts (Poin #9)

**Files:**
- Create: `src/lib/theme.ts`
- Modify: `src/components/Captions.tsx` (pakai konstanta theme)

**Interfaces:**
- Consumes: —
- Produces (dipakai Task 7 & 8):
```ts
export const theme = {
  cyan: "#38BDF8", emerald: "#34D399", amber: "#F59E0B", yellow: "#FACC15",
  purple: "#A855F7", rose: "#FB7185", red: "#F43F5E", mint: "#6EE7B7",
  green: "#10B981",
  textMain: "#F8FAFC", textSoft: "#F1F5F9", textMuted: "#94A3B8", textFaint: "#E2E8F0",
  bgDeep: "#050814", bgDark: "#050914", bgCyber: "#090F17", bgStudio: "#07090F",
  fontUI: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
} as const;
```
(Cakupan sengaja dibatasi: hanya konstanta yang langsung dikonsumsi komponen bersama/orkestrator yang di-refactor. File scenes 3D & scene internal TIDAK disentuh — di luar scope.)

- [ ] **Step 1: Buat `src/lib/theme.ts`** sesuai interface di atas.

- [ ] **Step 2: Pakai di `Captions.tsx`** — ganti literal warna default/teks di komponen itu dengan `theme.*` (nilai identik).

- [ ] **Step 3: Verifikasi**

```powershell
npm run typecheck
npx remotion still KlikLinkVideo out/verify/KlikLinkVideo-f120-after6.png --frame=120
(Get-FileHash out/verify/KlikLinkVideo-f120-before.png).Hash -eq (Get-FileHash out/verify/KlikLinkVideo-f120-after6.png).Hash   # True
```

- [ ] **Step 4: Commit**

```powershell
git add src/lib/theme.ts src/components/Captions.tsx
git commit -m "refactor: add theme palette, use it in Captions"
```

---

### Task 7: VideoShell + SceneTimeline — Family A / Plain Sequence (Poin #7)

**Files:**
- Create: `src/components/VideoShell.tsx`, `src/components/SceneTimeline.tsx`
- Modify: `KlikLinkVideo.tsx`, `FiberOptikVideo.tsx`, `PerangkatJaringanVideo.tsx`, `WifiLemotVideo.tsx`, `LaptopLemotVideo.tsx`

**Interfaces:**
- Consumes: `theme` (Task 6), `WordTiming` (Task 3).
- Produces (dipakai Task 8):
```ts
// src/components/VideoShell.tsx
export type GlowSpec = { background: string; top?: number; bottom?: number; width: number; height: number };
export type VideoShellProps = {
  background: string;
  fontFamily?: string;            // default theme.fontUI
  color?: string;                 // default theme.textMain
  glowTop: GlowSpec;              // top = offset awal (mis. -220), tinggi = glowFloat ditambahkan
  glowBottom: GlowSpec;           // bottom = offset awal (mis. -240), glowFloat dikurangkan
  glowMotion?: { period: number; amplitude: number };  // default { period: 24, amplitude: 36 }
  grid?: { lineColor: string; size: number } | null;
  hud?: { left: React.ReactNode; right: React.ReactNode; progress: string; track?: string };
  children: React.ReactNode;
};
export const VideoShell: React.FC<VideoShellProps>;

// src/components/SceneTimeline.tsx
export type SceneDef = { id: string; audioFile: string; durationMs: number; globalStartMs: number; words: WordTiming[] };
export type SceneTimelineProps = {
  scenes: SceneDef[];
  renderScene: (id: string) => React.ReactNode;
  accent: string | ((id: string) => string);
  defaultAccent?: string;         // default theme.cyan
};
export const SceneTimeline: React.FC<SceneTimelineProps>;
```
`VideoShell` me-render: AbsoluteFill → glowTop → glowBottom → grid → HUD (top:72, left/right:56, bar 8px) → children. **Urutan DOM ini identik dengan urutan di file asli.** `SceneTimeline` menghitung `from = Math.round((globalStartMs/1000)*fps)` dan `duration = Math.round((durationMs/1000)*fps)`, lalu Sequence + Audio + renderScene + Captions — identik dengan pola lama.

- [ ] **Step 1: Implement `VideoShell.tsx` dan `SceneTimeline.tsx`** sesuai interface (default glow: period 24, amplitude 36; persis pola FiberOptik/NetDev).

- [ ] **Step 2: Refactor `KlikLinkVideo.tsx`**

Salin nilai PERSIS dari file lama: bg `#050814`; glowTop `{ background: radial cyan/purple, top: -220, width: 960, height: 960 }`; glowBottom `{ background: radial emerald/cyan, bottom: -260, width: 900, height: 900 }`; motion `{ period: 24, amplitude: 40 }`; grid `{ lineColor: "rgba(255,255,255,0.03)", size: 64 }`; HUD left `"TJKT • CARA KERJA INTERNET"` (warna #94A3B8, weight 800), right = node counter ms `simulatedMs` (bawa dari file lama), progress `linear-gradient(90deg, #38BDF8, #A855F7, #34D399)`, track `rgba(255,255,255,0.1)`. `SCENE_ACCENTS` + switch `renderSceneVisual` tetap lokal. Komputasi `overallProgress`/`simulatedMs` tetap di file ini (dibutuhkan HUD).

- [ ] **Step 3: Verifikasi KlikLink**

```powershell
npm run typecheck
npx remotion still KlikLinkVideo out/verify/KlikLinkVideo-f120-after7.png --frame=120
(Get-FileHash out/verify/KlikLinkVideo-f120-before.png).Hash -eq (Get-FileHash out/verify/KlikLinkVideo-f120-after7.png).Hash   # True
```
Bila False: bandingkan PNG secara visual (buka keduanya), temukan beda CSS, perbaiki VideoShell/nilai, ulangi.

- [ ] **Step 4: Refactor 4 video sisanya** — FiberOptik (bg `#050914`, motion {24,36}, glow cyan/yellow + purple/emerald, grid 64, HUD `@PAKGURUGAYENG` + `EPS 03 • FIBER OPTIK` #FACC15, progress `#38BDF8→#FACC15→#34D399`), PerangkatJaringan (motion {24,34}, HUD `EPS 04 • PERANGKAT JARINGAN` #34D399, progress `#F43F5E→#F59E0B→#34D399→#38BDF8`), WifiLemot (motion {24,36}, `EPS 02 • WI-FI & SINYAL`), LaptopLemot (motion {28,28}, grid emerald `rgba(110,231,183,0.03)`, progress `#10B981→#34D399→#6EE7B7`, accent tetap fixed `#34D399`). Baca setiap file lama untuk nilai glow/HUD persisnya — jangan tebak.

- [ ] **Step 5: Verifikasi typecheck + 1 still lagi**

```powershell
npm run typecheck
npx remotion still PerangkatJaringanVideo out/verify/PerangkatJaringanVideo-f120-after7.png --frame=120
(Get-FileHash out/verify/PerangkatJaringanVideo-f120-before.png).Hash -eq (Get-FileHash out/verify/PerangkatJaringanVideo-f120-after7.png).Hash   # True
```

- [ ] **Step 6: Commit**

```powershell
git add -A src
git commit -m "refactor: extract VideoShell + SceneTimeline, migrate 5 plain-sequence videos"
```

---

### Task 8: TransitionSceneTimeline — Family B / TransitionSeries (Poin #7)

**Files:**
- Create: `src/components/TransitionSceneTimeline.tsx`
- Modify: `WifiHackVideo.tsx`, `KabelStraightVideo.tsx`, `KabelCrossoverVideo.tsx`, `SejarahWifiVideo.tsx`, `IpSubnet24Video.tsx`, `PhishingVideo.tsx`

**Interfaces:**
- Consumes: `VideoShell` (Task 7), `WordTiming` (Task 3), `theme` (Task 6).
- Produces:
```ts
export type TransitionScene = { id: string; audioFile: string; durationMs: number; words: WordTiming[] };
export type TransitionSceneTimelineProps = {
  scenes: TransitionScene[];
  transitionFrames?: number;      // default 10
  renderScene: (id: string) => React.ReactNode;
  accent: string | ((id: string) => string);
  whoosh?: { volume: number } | null;   // default { volume: 0.18 }; null = tanpa SFX
};
export const TransitionSceneTimeline: React.FC<TransitionSceneTimelineProps>;
```
Isi: (a) SfxCue whoosh di frame kumulatif — algoritma identik dengan loop `whooshFrames` lama (`cursor += dur - transitionFrames` untuk idx < n-1); (b) `TransitionSeries` + `TransitionSeries.Sequence(durationInFrames=round(durationMs/1000*fps))` berisi Audio + renderScene + Captions; (c) `TransitionSeries.Transition` antar scene: `idx % 2 === 0 ? slide({ direction: "from-right" }) : fade()` dengan `linearTiming({ durationInFrames: transitionFrames })`.

- [ ] **Step 1: Implement `TransitionSceneTimeline.tsx`** sesuai interface.

- [ ] **Step 2: Refactor `WifiHackVideo.tsx`**

Pakai `VideoShell` dengan nilai persis dari file lama: bg `#090F17`, fontFamily `FONT_SANS`, glowTop `{ background: radial rose/cyan, top: -220, width: 960, height: 960 }`, glowBottom `{ background: radial emerald/cyan, bottom: -240, width: 920, height: 920 }`, motion `{ period: 28, amplitude: 26 }`, grid `{ lineColor: "rgba(148,163,184,0.035)", size: 72 }`, HUD left `@PAKGURUGAYENG` (#E2E8F0), right `KEAMANAN SIBER • WI-FI KAFE` (#FB7185), progress `linear-gradient(90deg, #FB7185, #FBBF24, #34D399)`, track `rgba(148,163,184,0.16)`. Timeline: `transitionFrames={10}`, `accent="#FB7185"`, `whoosh={{ volume: 0.18 }}`. Konstanta `WIFIHACK_TRANSITION_FRAMES` tetap di-export dari file ini (dipakai Root.tsx).

- [ ] **Step 3: Verifikasi WifiHack (2 frame: dalam scene + menjelang transisi)**

```powershell
npm run typecheck
npx remotion still WifiHackVideo out/verify/WifiHackVideo-f120-after8.png --frame=120
# frame menjelang transisi pertama:
$f = [math]::Round((wifiHack.hook.durationMs / 1000) * 30) - 5   # baca durasi hook dari src/data/wifiHackData.json
npx remotion still WifiHackVideo out/verify/WifiHackVideo-trans-after8.png --frame=$f
# bandingkan hash keduanya dengan baseline: render baseline frame $f dulu dari state sebelum refactor via git stash,
# atau — bila stash merepotkan — cukup hash frame 120 + inspeksi visual frame transisi.
```
Expected: hash f120 `True`; frame transisi terlihat normal (slide/fade + whoosh terpicu).

- [ ] **Step 4: Refactor 5 video sisanya** — KabelStraight, KabelCrossover, SejarahWifi, IpSubnet24, Phishing. Semua `transitionFrames={10}`, `whoosh={{ volume: 0.18 }}` (konfirmasi volume dari file masing-masing), accent per file: straight `#34D399`, crossover `#38BDF8`, history `#FBBF24`, ip24 `#34D399`, phishing `#34D399`. Salin bg/glow/grid/HUD/progress persis dari file lama masing-masing. Pertahankan export konstanta transisi.

- [ ] **Step 5: Verifikasi**

```powershell
npm run typecheck
npx remotion still PhishingVideo out/verify/PhishingVideo-f120-after8.png --frame=120
(Get-FileHash out/verify/PhishingVideo-f120-before.png).Hash -eq (Get-FileHash out/verify/PhishingVideo-f120-after8.png).Hash   # True
```

- [ ] **Step 6: Commit**

```powershell
git add -A src
git commit -m "refactor: extract TransitionSceneTimeline, migrate 6 transition-series videos"
```

---

### Task 9: Pecah WifiHackScenes.tsx (Poin #8)

**Files:**
- Create: `src/compositions/wifi-hack/scenes/{shared.tsx, HookScene.tsx, EvilTwinScene.tsx, MitmScene.tsx, QuizScene.tsx, TipsScene.tsx, CtaScene.tsx, index.ts}`
- Delete: `src/compositions/wifi-hack/WifiHackScenes.tsx`
- Modify: `src/compositions/WifiHackVideo.tsx` (import → `./wifi-hack/scenes`)

**Interfaces:**
- Consumes: —
- Produces: `index.ts` hanya me-export 6 komponen scene (nama export tetap: `WifiHookScene`, `WifiEvilTwinScene`, `WifiMitmScene`, `WifiQuizScene`, `WifiTipsScene`, `WifiCtaScene`). `shared.tsx` berisi konstanta lintas-scene (`SAFE_CONTAINER`, `CARD_BASE`, `PillBadge`, + semua konstanta modul-level lain yang teridentifikasi).

- [ ] **Step 1: Petakan deklarasi modul-level**

Run: `rg "^(const|function|type|interface) " src/compositions/wifi-hack/WifiHackScenes.tsx` — catat mana yang dipakai >1 scene (jadi shared) vs hanya 1 scene (pindah ke file scene-nya). Batas scene dari komentar `SCENE 1..6` (baris 86, 341, 625, 980, 1232, 1511).

- [ ] **Step 2: Buat file-file baru** — pindahkan tiap scene ke file-nya masing-masing dengan import yang benar (`../../components/PakGuruMascot`, `../../lib/fonts`, `../../lib/sfx`, `./shared`). **Isi JSX/style tidak diubah.**

- [ ] **Step 3: Barrel `index.ts` + update import + hapus file lama**

```ts
export { WifiHookScene } from "./HookScene";
// ... 6 export
```
Update import di `WifiHackVideo.tsx` → `./wifi-hack/scenes`. Hapus `WifiHackScenes.tsx`.

- [ ] **Step 4: Verifikasi**

```powershell
npm run typecheck
npx remotion still WifiHackVideo out/verify/WifiHackVideo-f120-after9.png --frame=120
(Get-FileHash out/verify/WifiHackVideo-f120-before.png).Hash -eq (Get-FileHash out/verify/WifiHackVideo-f120-after9.png).Hash   # True
```

- [ ] **Step 5: Commit**

```powershell
git add -A src
git commit -m "refactor: split 1542-line WifiHackScenes into per-scene files"
```

---

### Task 10: README (Poin #2)

**Files:**
- Create: `README.md`

**Interfaces:**
- Consumes: semua hasil Task 2-9 (nama script/command final).
- Produces: dokumentasi yang menjadi rujukan produksi video berikutnya.

- [ ] **Step 1: Tulis `README.md`** dengan section:
  1. **Tentang** — studio video motion graphic TikTok 9:16 (1080×1920, 30fps) berbasis Remotion; 16 video edukasi tech/jaringan + 1 starter.
  2. **Persyaratan** — Node 24+, Python 3.12 + `edge-tts` (untuk generate VO).
  3. **Perintah** — `npm run dev` (Remotion Studio), `npm run typecheck`, `npm test`, `python -m unittest discover -s scripts -p "test_vo_configs.py"`, `npm run render -- <CompositionId> out/<nama>.mp4` (daftar 17 ID komposisi — salin dari `src/Root.tsx`), `npm run build`.
  4. **Arsitektur** — pola data-driven: `src/data/*.json` (naskah + timing per kata dari edge-tts WordBoundary) → orkestrator `src/compositions/*Video.tsx` (VideoShell + timeline) → `scenes/*` (visual per scene); caption karaoke sinkron per kata (`src/components/Captions.tsx`); SFX (`src/lib/sfx.tsx`); theme (`src/lib/theme.ts`).
  5. **Pipeline Video Baru (7 langkah)** — (1) tulis naskah per scene di `scripts/vo/<key>.json` (pakai pola hook→problem→solution→quiz→CTA, lihat `stories/*/SCRIPT.md`); (2) `python scripts/generate_vo.py <key>` → MP3 + JSON timing; (3) bangun scene visual di `src/compositions/<folder>/`; (4) buat orkestrator `*Video.tsx` (salin dari video terdekat, ganti data + accent); (5) daftarkan `<Composition>` di `src/Root.tsx` (durasi via helper `durationFromTotalMs`/`durationFromScenesWithTransitions`); (6) tambah script test config bila perlu; (7) `npm run render -- <Id> out/<nama>.mp4`.
  6. **Struktur Folder** — pohon singkat src/, scripts/, public/, stories/.
  7. **Video yang Sudah Ada** — tabel: Composition ID → topik → output `out/*.mp4`.

- [ ] **Step 2: Verifikasi semua perintah/ID di README benar**

Cross-check: setiap `npm run ...` yang disebut ada di `package.json`; setiap Composition ID ada di `src/Root.tsx`; setiap langkah pipeline merujuk file yang benar-benar ada.

- [ ] **Step 3: Commit**

```powershell
git add README.md
git commit -m "docs: add README with architecture, commands, and new-video pipeline"
```

---

### Task 11: Verifikasi Final

**Files:**
- Modify (bila ada temuan): apa pun yang gagal verifikasi

**Interfaces:**
- Consumes: baseline dari Task 1, semua hasil Task 2-10.

- [ ] **Step 1: Jalankan semua test & typecheck**

```powershell
npm run typecheck
npm test
python -m unittest discover -s scripts -p "test_vo_configs.py" -v
```
Expected: semua LULUS.

- [ ] **Step 2: Konfirmasi durasi komposisi identik dengan baseline awal**

```powershell
npx remotion compositions | Out-File -Encoding utf8 out/compositions-final.txt
Compare-Object (Get-Content out/compositions-baseline.txt) (Get-Content out/compositions-final.txt)
```
Expected: KOSONG (identik).

- [ ] **Step 3: Rekap hash still (7 perbandingan)**

Tabel ringkas di log kerja: KlikLink/PerangkatJaringan/WifiHack/Phishing f120 before vs after → semua `True`; KlikLink after3/after6 juga `True`.

- [ ] **Step 4 (opsional): Full render smoke test**

`npm run render -- KlikLinkVideo out/klik-link-regression-check.mp4` (~1-3 menit) untuk memastikan pipeline render penuh utuh; bandingkan durasi file dengan `out/klik-link-1-detik.mp4` yang lama. Hapus file check setelah lolos.

- [ ] **Step 5: Review commit log**

Run: `git log --oneline` — expected: 10 commit (1 initial + 9 task), pesan jelas. Bersihkan file artifacts verifikasi yang tidak perlu (semua di `out/` sudah gitignored).

---

## Self-Review (dijalankan penulis plan)

1. **Spec coverage:** 12 poin → Task 1(1,12), 10(2), 2(3,10,11), 3(4,11), 4(5), 5(6,11), 7+8(7), 9(8), 6(9). ✓ Semua tertutup.
2. **Step scan:** setiap step punya satu aksi dengan hasil cek (test fail → implement → pass → commit). Refactor visual memakai hash-compare sebagai gate. ✓
3. **Type consistency:** `WordTiming` (Task 3) dipakai konsisten di Captions/SceneTimeline/TransitionSceneTimeline; `SceneDef` vs `TransitionScene` terpisah sesuai kebutuhan timing (globalStartMs hanya ada di Family A). `SCENE_TAIL_FRAMES` konsisten di Task 2 + README. ✓
4. **Review Focus:** 5 failure mode di atas masing-masing punya test/langkah verifikasi di task pemiliknya. ✓
5. **Proportion:** plan memuat signature + angka spesifik + command; badan fungsi hanya untuk algoritma yang tidak tersirat dari signature (loop fallback caption, akumulasi whoosh). ✓
