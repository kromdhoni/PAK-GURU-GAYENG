---
name: 2d-motion-timing
description: Use when choosing timing and easing for 2D Remotion motion — interpolate vs spring vs Easing, converting word startMs to frames, drawing paths with evolvePath, clamped ranges, and hold frames. Use when a beat must be seekable and deterministic.
metadata:
  created: 2026-12-06
---

# Timing dan easing untuk motion 2D

Semua nilai adalah fungsi murni dari `useCurrentFrame()` dan `useVideoConfig()`. Kalau sebuah frame bisa di-render ulang dengan hasil identik, timing-nya benar.

## Pakai skill ini ketika

- Menentukan berapa frame sebuah gerak berlangsung dan bagaimana ritmenya.
- Mengubah `words[].startMs` menjadi frame lokal scene.
- Menggambar garis/ring dengan `evolvePath`.
- Menambah jeda (hold) setelah sebuah aksi mendarat.

## Memilih alat

| Kebutuhan | Pakai | Catatan |
|---|---|---|
| Progres linear / keyframe yang sudah ditentukan | `interpolate(frame, [a,b], [0,1], CLAMP)` | Selalu clamp; tanpa clamp nilai bisa overshoot di luar rentang. |
| Gerak organik yang "mendarat" (pop, masuk, pantul) | `spring({frame: frame - startFrame, fps, config})` | `damping`/`stiffness` menentukan rasa; progres 0→1 tanpa CSS. |
| Bentuk kurva pada `interpolate` | `Easing.out(Easing.cubic)`, `Easing.inOut(Easing.ease)` | Easing bukan pengganti spring; ia membentuk kurva, bukan sistem. |
| Garis/ring tergambar | `evolvePath(progress, path)` dari `@remotion/paths` | `progress` harus 0–1 dan berasal dari frame. |

## Konversi waktu ke frame

```ts
const startFrame = Math.round((word.startMs / 1000) * fps); // 3000 ms @ 30 fps → 90
const progress = interpolate(frame, [startFrame, startFrame + 15], [0, 1], CLAMP);
```

`startMs` berada di data VO; `frame` lokal scene. Jangan memakai `Date.now()`, `performance.now()`, atau `setTimeout`.

## Pola kata (caption)

`WordTiming = {text, startMs, endMs}` ada di `src/lib/captions.ts` bersama `findActiveWordIndex(words, currentMs)` dan `getChunkStart(activeIndex, wordsPerChunk)`. `currentMs = (frame/fps)*1000`. Potongan/default 4 kata. `Captions.tsx` menypring **container potongan** (0.92→1.0) dengan delay dari frame kata pertama, dan kata aktif diberi `scale` statis 1.08 — jangan menulis ulang sebagai spring per kata. Pola spring per kata (1→1.08, delay `word.startMs`) hanya untuk beat kata mandiri yang baru, bukan untuk `Captions` yang sudah ada.

## Clamp, hold, dan seek

- `CLAMP = {extrapolateLeft: "clamp", extrapolateRight: "clamp"}` — pakai di semua `interpolate` yang tidak boleh melewati 0/1.
- Guard sebelum start: `Math.max(0, frame - startFrame)`.
- Hold: tentukan `holdEnd = startFrame + HOLD_FRAMES`, lalu pertahankan nilai akhir sampai frame itu; cadangkan durasi scene bila disusun di `TransitionSeries`.
- Pola `phase = (elapsed % fps)/fps` berguna untuk gerak berulang. Untuk countdown sekali jalan, clamp progres ke 1 setelah putaran terakhir — jangan biarkan ring mengulang tanpa batas. `countdownNumber(frame, startFrame, fps)` sudah menyediakan 3→2→1→0.

## Aturan deterministik

- `frame` hanya dari `useCurrentFrame()`, `fps` dari `useVideoConfig()`.
- Shorthand `scale` / `translate` / `rotate`, bukan string `transform`.
- Tidak ada `transition`/`animation` CSS, `Date.now()`, `setState` per frame.
- Satu `useCurrentFrame()` di komponen terkecil yang membutuhkannya; turunkan nilai ke anak sebagai prop.

## Anti-pattern

| Jangan | Mengapa |
|---|---|
| `interpolate` tanpa clamp | Nilai keluar rentang saat seek sebelum/ setelah keyframe. |
| Animasi CSS `transition`/`animation` | Tidak mengikuti frame; render tidak deterministik. |
| `Date.now()` / `setTimeout` | Waktu nyata berbeda tiap render. |
| String `transform: scale(...)` | Sulit digabung dan bukan shorthand yang dipakai proyek. |
| `setState` di callback frame | Render ulang tidak murni; frame yang sama bisa beda. |
| Modulo tanpa henti untuk beat sekali jalan | Countdown terus berulang setelah selesai. |
