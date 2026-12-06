---
name: 2d-character-acting
description: Use when animating a 2D vector character rig in a Remotion 9:16 scene — choosing poses, idle breathing, blinking, eye-lead, word-timed reactions, and hold frames while keeping motion deterministic. Do not use for 3D, GLTF, or physics rigs.
metadata:
  created: 2026-12-06
---

# Acting untuk rig karakter 2D

Rig vektor dibangun dari lapisan HTML/SVG yang digambar di JSX. Satu bagian bisa digerakkan tanpa mengubah bagian lain. Semua gerak berasal dari frame, bukan waktu nyata.

## Pakai skill ini ketika

- Adegan 9:16 perlu karakter bereaksi, bukan sekadar diam di satu pose.
- Reaksi harus jatuh pada kata yang diucapkan (ada `words[].startMs`).
- Ada kebutuhan idle, kedip, eye-lead, atau hold antar pose.

Jangan pakai untuk rig 3D, `GLTF`, IK, atau fisika — itu ranah terpisah dan ditahan sampai 2D final.

## Urutan lapis (belakang ke depan)

`shadow → hairBack → torso → armBack → head → hairFront → browL → browR → eyeL → eyeR → mouth → armFront → hand → accent`

Jangan menukar urutan ini. Prinsipnya bayangan kontak harus menempel di lantai, bukan ikut bernapas. Implementasi saat ini masih berada di dalam root layer sehingga mewarisi `breath`/`scale`; memindahkannya adalah pekerjaan polish terpisah, jangan diasumsikan sudah selesai.

## Pose

`neutral | hurt | shocked | brave`. Tidak ada `angry` — Bima sengaja hanya siluet, bukan rig. Data pose ada di `rig/poses.ts` (`POSES`, `resolvePose`, `PoseName`). Transisi antarpose selalu `spring`/`Easing`, bukan `smooth()` linear.

## Acting grammar (nilai aktual di `rig/acting.ts`)

| Elemen | Aturan |
|---|---|
| Idle | `breathOffset(frame, fps) = sin((frame/fps)*2π*0.6)*3` → 0.6 Hz, ±3 px. Rig memetakannya ke `scale 0.985↔1.015` lewat `interpolate` ber-easing sinus; helper-nya sendiri hanya menghasilkan px. |
| Kedip | `isBlinking(frame, offset)` — jendela 5 frame (`BLINK_DURATION_FRAMES`), periodik tiap 75 frame (`BLINK_INTERVAL_FRAMES`). |
| Eye-lead | `eyeLeadFrame(frame) = max(0, frame-4)` — mata lebih dulu 4 frame (`EYE_LEAD_FRAMES`). |
| Aksi pada kata | `fromFrame = Math.round((word.startMs/1000)*fps)`. `startMs = 3000` pada 30 fps → frame 90. |
| Hold | `HOLD_FRAMES = 10`. Aksi mendarat di `fromFrame`, lalu ditahan sampai `fromFrame+10`; cadangkan durasi scene jika disusun di `TransitionSeries`. |
| Gestur tangan | Mengikuti pose, bukan animasi bebas. |

Kedip berada di dalam `CharacterRig`; API-nya hanya `pose`, `fromFrame`, dan `accentColor?`, jadi tidak ada prop `offset` yang bisa diatur dari scene. Jangan menjanjikan "tepat satu kedip" hanya dengan kode scene — siklus 75 frame tetap berjalan. Bila naskah benar-benar menuntut satu kedip, itu perubahan pada rig (di luar scope skill ini); nyatakan sebagai ketidakpastian saat QA.

## Aturan deterministik

- `frame` hanya dari `useCurrentFrame()`, `fps` dari `useVideoConfig()`.
- Tidak ada CSS `transition`/`animation`, `Date.now()`, atau `setState` per frame.
- Pakai shorthand `scale` / `translate` / `rotate`, bukan string `transform`.
- `fromFrame` adalah frame lokal scene, bukan frame global komposisi.
- Teks penting minimal 80 px dari samping dan 100 px dari atas/bawah; caption tetap di `bottom: 240`.
- Efek boleh menambah kedalaman, tapi tidak boleh membuat karakter atau teks buram.

## Contoh

```tsx
const fromFrame = Math.round((word.startMs / 1000) * fps);

return (
  <CharacterRig pose="hurt" fromFrame={fromFrame} accentColor="#FB7185" />
);
```

`CharacterRig` menerima hanya `pose`, `fromFrame`, dan `accentColor?`. Eye-lead, kedip, dan napas sudah di dalam rig — jangan menambah prop atau lapisan baru. Bila sebuah elemen di luar rig harus mengikuti mata, hitam frame-nya dengan `eyeLeadFrame(frame)`, lalu terapkan shorthand `translate`/`rotate` pada elemen itu.

Gunakan helper yang ada — jangan menulis ulang `isBlinking`, `breathOffset`, atau `resolvePose` di dalam scene.

## Yang tidak boleh dilakukan

- Mengubah pose menjadi `angry` atau membuat rig Bima.
- Menumpuk efek `glow`/`boxShadow` ganda pada elemen yang sama.
- Menggerakkan bayangan kaki mengikuti napas.
- Menyentuh paket atau komponen 3D.
