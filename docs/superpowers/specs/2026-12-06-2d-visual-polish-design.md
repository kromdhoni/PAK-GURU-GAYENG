# Desain Polish Visual 2D — Antibullying

Tanggal: 2026-12-06
Status: menunggu persetujuan
Size: small change (polish, bukan fitur baru)

## Intent

Menaikkan kualitas visual video `AntibullyingVideo` tanpa mengubah naskah, voice-over, timing kata, enam scene, atau durasi. Berdasarkan still frame QA, masalah utamanya: latar terlalu flat, separuh bawah frame kosong, halo abu ganda pada tombol aktif, dan bayangan kaki karakter ikut "bernapas".

## Goals

- Latar punya kedalaman: gradient berlapis, tekstur halus, vignette, dan cahaya yang bergerak pelan.
- Tombol aktif hanya satu sumber glow (efek WebGL), bukan efek + `boxShadow`.
- Bayangan kaki karakter menempel di lantai, tidak ikut breath/pose root.
- Caption lebih "TikTok": kata aktif muncul dengan spring halus, teks lebih terbaca, dan memakai CSS shorthand `scale` sesuai aturan `remotion-markup` (bukan string `transform`).
- Hasil tetap 1080×1920, 30 fps, 1327 frame, deterministik.

## Non-goals / Anti-goals

- Tidak menambah scene, mengubah VO, mengubah copy komentar, atau mengubah preset suara.
- Tidak memasang paket baru; `@remotion/effects`, `@remotion/shapes`, `@remotion/paths` sudah ada.
- Tidak memakai GLTF/Rive/Lottie/gif, 3D, atau efek yang membuat teks buram.
- Tidak mengganti `Captions.tsx` dengan Elements — itu akan mengubah arsitektur caption dan butuh tipe `Caption` + paket tambahan; di luar scope polish.

## Constraints

- Semua gerak dari `useCurrentFrame()` + `interpolate()` / `spring`; tanpa CSS `transition`/`animation`, `Date.now()`, atau `setState` per frame.
- `useCurrentFrame()` tetap di komponen terkecil yang membutuhkannya.
- `scale`/`translate`/`rotate` shorthand, bukan string `transform`.
- Safe area 80px samping / 100px atas-bawah; caption tetap `bottom: 240`.
- WebGL efek harus tetap bekerja dengan `Config.setChromiumOpenGlRenderer("angle")` (sudah aktif).
- Versi `@remotion/*` tetap `4.0.547`.

## Approaches

| Opsi | Trade-off | Keputusan |
|---|---|---|
| A. Polish sinematik dengan efek yang sudah ada | Murah, deterministik, identitas kanal tetap | **Dipilih** |
| B. Pasang Elements (Basic Captions / title / background) | cepat, tapi butuh library + tipe `Caption`, risiko mengubah gaya kanal | ditolak untuk sekarang |
| C. Perbanyak acting/pose karakter | paling "hidup", paling berat, butuh kalibrasi ulang timing | ditunda setelah A |

## Keputusan teknis

### 1. Latar bersama (`SceneBackdrop.tsx`)
Komponen baru di `src/compositions/antibullying/components/SceneBackdrop.tsx`:

- Gradient radial berlapis + dot-grid halus (CSS, ringan).
- Dua "glow orb" beranimasi pelan dari `frame` (`Math.sin`), warna mengikuti tema scene (rose untuk impact/ripple, emerald untuk action/CTA, amber untuk hook/choice).
- Satu lapisan `<HtmlInCanvas>` **khusus latar** dengan efek `paper()` + `vignette()` dan `noise()` sangat rendah. Teks dan karakter tetap di luar lapisan ini supaya tajam.
- Dipakai oleh keenam scene menggantikan `background:` inline masing-masing — prop `tone` menentukan palet.

### 2. Tombol pilihan
Di `ChoiceButtons.tsx`: hapus `boxShadow` pada tombol aktif (baris ~73), biarkan satu `glow` dari `<Rect>` yang sudah ada. Kecilkan halo (`WIDTH + 40`, opacity ~0.55) supaya tidak mengaburkan tombol bawah.

### 3. Karakter
Di `CharacterRig.tsx`: pindahkan `<ShadowPart />` keluar dari `<Layer part={root}>` supaya tidak menerima `breath` dan `scale` root. Tetap satu `dropShadow` pada grup karakter. Tidak menambah `outline()` efek — risiko mengubah gaya garis tangan.

### 4. Caption
Di `Captions.tsx`:
- `transform: scale(...)` string → shorthand `scale` (sesuai aturan `remotion-markup`), `translate` untuk entrance.
- Kata aktif: `spring` per kata dengan delay sesuai `word.startMs`, skala 1 → 1.08, bukan perubahan `padding` mendadak.
- Tambah `WebkitTextStroke` tipis pada kata tidak aktif untuk kontras di atas latar baru.
- Chunk tetap 4 kata, posisi tetap `bottom: 240`.

### 5. File yang disentuh
- Baru: `src/compositions/antibullying/components/SceneBackdrop.tsx`
- Modifikasi: enam file scene, `components/ChoiceButtons.tsx`, `rig/CharacterRig.tsx`, `src/components/Captions.tsx`
- Tidak ada perubahan `Root.tsx`, data JSON, audio, atau paket.

## Verification

1. `npm run typecheck` + `npm test` hijau (16 test baseline).
2. Render still frame yang sama (30/332/664/929/1194/1297) dan bandingkan dengan QA lama: latar lebih berkedalaman, teks tetap tajam, tidak ada halo ganda, bayangan kaki stabil.
3. Determinism: render frame 664 dua kali, SHA256 identik.
4. Render ulang `out/antibullying-3-detik.mp4`, ffprobe: 1080×1920, 30/1, 1327 frame.
5. Perbarui `docs/WORKSPACE.md` bila perlu (hanya catatan polish, bukan daftar komposisi baru).

## Yang diserahkan ke builder

- Besaran radius/opacity `vignette`, `paper`, `noise`, dan kecepatan orb — calibration angka akhir.
- Warna orb per scene selama masih dalam palet `theme.ts`.
- Kekuatan spring kata aktif.
