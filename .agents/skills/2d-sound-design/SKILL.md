---
name: 2d-sound-design
description: Use when adding sound effects to a 2D Remotion scene — mapping visual events to SfxCue, choosing frame-based cue times and volumes, and keeping renders offline with local assets. Do not use for music scoring, ducking, or loudness mastering yet.
metadata:
  created: 2026-12-06
---

# Sound design untuk scene 2D

SFX mengikuti kejadian visual, bukan waktu nyata. Proyek ini sudah punya satu helper dan empat file WAV lokal; gunakan itu, jangan membuat jalur audio baru.

## Pakai skill ini ketika

- Sebuah kartu, tombol, transisi, atau CTA perlu efek suara.
- Cue harus jatuh tepat pada frame tertentu.
- Render harus tetap bisa offline tanpa aset atau jaringan baru.

## Hubungan kejadian → cue

| Kejadian visual | `name` | Filenya |
|---|---|---|
| Kartu/komentar muncul | `pop` | `public/sfx/pop.wav` |
| Tombol aktif, klik kecil | `click` | `public/sfx/click.wav` |
| Sebelum wipe / gerak cepat | `whoosh` | `public/sfx/whoosh.wav` |
| CTA, konfirmasi, akhir | `ding` | `public/sfx/ding.wav` |

## API yang dipakai

`SfxCue` dari `src/lib/sfx.tsx`:

```ts
type SfxName = "pop" | "click" | "whoosh" | "ding";
SfxCue({ name: SfxName; from: number; volume?: number });
```

- `from` adalah **frame lokal scene**, bukan milidetik dan bukan frame global.
- `volume` default `0.28`; rentang yang sudah dipakai proyek `0.18–0.38`. Jangan melewati itu tanpa alasan.
- Helper sudah membungkus cue dalam `Sequence` 20 frame dan memakai `staticFile(...)` — jangan menambah `<Audio>` atau `<Sequence>` sendiri.

```tsx
<SfxCue name="pop" from={90} volume={0.26} />
<SfxCue name="click" from={140} />
<SfxCue name="whoosh" from={200} />
<SfxCue name="ding" from={300} />
```

## Aturan sinkron

- Turunkan `from` dari frame kejadian yang sama dengan animasi (`useCurrentFrame()`), bukan dari `Date.now()` atau waktu audio.
- Bila naskah memberi `startMs`, konversi dengan `Math.round((startMs/1000)*fps)`.
- Jika efek harus mendahului kejadian (misalnya whoosh sebelum wipe), kurangi beberapa frame dari frame kejadian — kecuali prompt sudah menetapkan frame persis; ikuti angka yang diberikan.
- Uji dengan seek ke frame cue: suara harus muncul di frame yang sama setiap render.

## Batas yang disengaja

- `@remotion/sfx` adalah **katalog referensi** berisi URL suara remote. Jangan dipakai untuk render offline atau sebagai pengganti WAV lokal.
- Musik, ducking, dan loudness normalization **di luar scope** sampai video 2D dinyatakan final. Jangan memperkenalkan target LUFS atau dB baru.
- Jangan menambah file di `public/sfx`, dependency baru, atau mengubah `src/lib/sfx.tsx` hanya untuk satu scene.

## Yang tidak boleh dilakukan

- Memakai `Audio` dengan URL eksternal atau `fetch()` saat render.
- Menentukan cue dari `setTimeout`, `Date.now()`, atau `performance.now()`.
- Menumpuk dua cue yang sama pada frame yang sama tanpa alasan.
- Menyentuh paket atau aset 3D.
