# Penjelasan Workspace — TikTok Motion Graphic Studio

Dokumen ini menjelaskan apa isi workspace `D:\M A S T E R\. AI\MOTION GRAPHIC`, bagaimana tiap bagian bekerja, dan bagaimana alur membuat sebuah video dari skrip sampai MP4. Ditulis berdasarkan pemeriksaan langsung terhadap file di workspace pada 4 Desember 2026.

> **Koreksi kecil:** di percakapan sebelumnya saya menyebut "19 video". Hitungan yang benar: **17 komposisi berbasis data + 1 komposisi starter** (`TikTokStarter`), dengan **17 file MP4** yang sudah dirender di `out/` (termasuk video antibullying baru).

---

## 1. Ringkasan

Workspace ini adalah **studio motion graphic vertikal (9:16) berbasis Remotion** untuk akun TikTok **@PAKGURUGAYENG**. Tema kontennya: edukasi teknologi dan keamanan digital Bahasa Indonesia — wifi, kabel LAN, subnetting, phishing, cloud, 5G, sejarah teknologi, dan sejenisnya.

Karakter khas: maskot **Pak Guru** dengan empat pose (smile, curious, explain, cta), voice-over generator, caption sinkron per kata, SFX, dan dua gaya visual: **2D (DOM/CSS)** dan **3D (`ThreeCanvas` + geometri prosedural)**.

Spesifikasi standar:

| Item | Nilai |
|---|---|
| Ukuran komposisi | 1080 × 1920 (vertikal) |
| Frame rate | 30 fps |
| Format render | MP4 (H.264), JPEG intermediate |
| Bahasa | Bahasa Indonesia |
| Entry point | `src/index.ts` → `registerRoot(RemotionRoot)` |
| Nama paket | `tiktok-motion-graphic` v1.0.0 |

---

## 2. Peta direktori

```
MOTION GRAPHIC/
├─ src/
│  ├─ index.ts                  # registerRoot(RemotionRoot)
│  ├─ Root.tsx                  # daftar semua <Composition> + perhitungan durasi
│  ├─ components/
│  │  ├─ Captions.tsx           # caption word-synced (4 kata per potongan)
│  │  └─ PakGuruMascot.tsx      # maskot 2D, mode hero/corner, 4 pose PNG
│  ├─ compositions/             # 18 komponen video utama (1 per video)
│  │  ├─ <Nama>Video.tsx        # orkestrasi scene, audio, transisi, HUD
│  │  └─ <slug>/                # scene components & stage 3D
│  │     ├─ XxxScenes.tsx       # adegan 2D
│  │     └─ XxxStage.tsx        # panggung 3D (jika ada)
│  ├─ data/                     # 17 file JSON: satu source of truth per video
│  └─ lib/                      # helper bersama (theme, font, sfx, durasi, caption)
├─ public/
│  ├─ audio/                    # ±100 MP3 voice-over per scene
│  ├─ sfx/                      # click.wav, ding.wav, pop.wav, whoosh.wav
│  ├─ mascot/                   # PNG + JPG Pak Guru (smile/curious/explain/cta/gayeng)
│  └─ (font tidak disimpan di sini — dimuat dari Google Fonts saat runtime)
├─ scripts/                     # generator Python (voice-over, SFX, maskot)
│  ├─ generate_vo.py            # engine edge-tts config-driven
│  ├─ vo_loader.py              # loader + validasi skrip/vo/<key>.json
│  ├─ voice_preset.py           # preset suara Edge-TTS
│  ├─ generate_sfx.py           # synthesizer 4 WAV (modul wave standar)
│  ├─ prepare_mascot.py / remove_mascot_bg.py
│  ├─ generate_voice_samples.py / test_vo_configs.py
│  └─ vo/<key>.json             # 17 config voice-over
├─ stories/                     # naskah + sumber fakta (bug-1947, qwerty-1873)
├─ out/                         # 17 MP4 final + verify/ + voice-samples/
├─ docs/
│  ├─ WORKSPACE.md              # dokumen ini
│  └─ superpowers/plans/        # rencana refactor 2026-12-03
├─ .agents/skills/, .agent/skills/  # skill Remotion/Three.js untuk agen AI
├─ .superpowers/sdd/            # artifact proses subagent-driven-development
├─ remotion.config.ts, tsconfig.json, package.json, skills-lock.json
└─ .git/                        # workspace adalah git repo
```

---

## 3. Stack dan dependensi

Dari `package.json`:

| Paket | Fungsi di proyek |
|---|---|
| `remotion` + `@remotion/cli` | Mesin render video dari React; Studio untuk preview |
| `@remotion/transitions` | `TransitionSeries`, `fade`, `slide` antar scene |
| `@remotion/google-fonts` | Memuat Plus Jakarta Sans & JetBrains Mono saat runtime |
| `@remotion/three` | `<ThreeCanvas>` — jembatan Three.js ke Remotion |
| `three`, `@react-three/fiber`, `@types/three` | Geometri, material, lampu, kamera 3D |
| `react`, `react-dom` (v19) | Markup komposisi |
| `lucide-react` | Pustaka ikon untuk scene 2D |
| `typescript`, `@types/node`, `@types/react` | Typecheck (`strict: true`, `noEmit`) |

**Tidak terpasang:** `@react-three/drei`, `@react-three/postprocessing`, `@react-three/rapier`, dan aset `.glb` rigged. Itu penting untuk diskusi teknologi 3D sebelumnya — melihat model rigged但需要 instalasi + aset baru.

`remotion.config.ts` hanya mengatur dua hal: `Config.setVideoImageFormat("jpeg")` dan `Config.setOverwriteOutput(true)`.

---

## 4. Perintah yang tersedia

```bash
npm run dev         # remotion studio — preview interaktif
npm run build       # remotion bundle
npm run render      # remotion render
npm run typecheck   # tsc --noEmit
npm test            # node --test "src/**/*.test.ts"
```

Render formatter umum: `npx remotion render <CompositionId> out/nama.mp4`. Studio biasanya di `http://localhost:3000`, dan bisa dibuka per komposisi lewat `/<composition-id>`.

---

## 5. Arsitektur satu video

Alur datanya:

```
scripts/vo/<key>.json  ──(generate_vo.py + edge-tts)──►  public/audio/*.mp3
                                                          + timing kata
                                                              │
                                                              ▼
src/data/<key>Data.json  ──►  Root.tsx  ──►  <Composition id=...>
   scenes: id, audioFile, text, durationMs, words[]          │
                                                             ▼
                              <XxxVideo.tsx>
                                ├─ Audio per scene
                                ├─ renderScene(id) → scene component
                                ├─ <Captions words={scene.words} />
                                ├─ <SfxCue> pada frame tertentu
                                ├─ HUD: @PAKGURUGAYENG + progress bar
                                └─ ThreeCanvas (opsional, untuk video 3D)
                                                             │
                                                             ▼
                                                     out/<nama>.mp4
```

### `src/data/<key>Data.json`

Source of truth tiap video. Bentuknya:

```json
{
  "voice": "id-ID-ArdiNeural",
  "rate": "+12%",
  "pitch": "+2Hz",
  "totalDurationMs": 54493,
  "scenes": [
    {
      "id": "hook",
      "audioFile": "audio/phishing-hook.mp3",
      "text": "Hati-hati! Satu klik di link palsu ...",
      "durationMs": 8723,
      "words": [
        { "text": "Hati-hati", "startMs": 100, "endMs": 915 }
      ]
    }
  ]
}
```

`words[]` inilah yang dipakai caption untuk menyorot kata yang sedang diucapkan.

### `Root.tsx`

Mendaftarkan semua komposisi dan menghitung durasi dengan dua helper di `src/lib/duration.ts`:

- `durationFromTotalMs(totalDurationMs, fps)` → `ceil(ms/1000 * fps)`.
- `durationFromScenesWithTransitions(scenes, transitionFrames, fps)` → jumlah frame tiap scene **dikurangi overlap transisi** antarscene, **ditambah tail historis 12 frame** (`SCENE_TAIL_FRAMES`).

Konvensi ini dipertahankan supaya durasi lama tidak berubah.

---

## 6. Komponen bersama

| File | Peran |
|---|---|
| `components/Captions.tsx` | Caption 4 kata per potongan; kata aktif dapat highlight warna aksen; spring pop tiap ganti potongan. `WORDS_PER_CHUNK = 4`. |
| `lib/captions.ts` | `findActiveWordIndex()` (exact match → kata terakhir yang mulai → 0) dan `getChunkStart()`. |
| `components/PakGuruMascot.tsx` | Maskot PNG dengan mode `hero` (besar, menyatu scene) / `corner` (mini avatar bulat), 4 pose, spring enter + floating halus. |
| `lib/theme.ts` | Palet: cyan `#38BDF8`, emerald `#34D399`, amber, purple, rose, teks, dan background gelap. |
| `lib/fonts.ts` | `FONT_SANS` = Plus Jakarta Sans; `FONT_MONO` = JetBrains Mono. |
| `lib/sfx.tsx` | `<SfxCue name="pop|click|whoosh|ding" from={frame} volume={...} />` — `Sequence` 20 frame. |
| `lib/duration.ts` | Dua helper durasi + konstanta tail 12 frame. |

---

## 7. Sistem voice-over

`scripts/generate_vo.py` adalah pengganti 16 script lama: **satu engine + satu JSON config per video** di `scripts/vo/<key>.json`.

Config berisi: `key`, `audioPrefix`, `dataFile`, `voice` (preset atau eksplisit), `timingStyle`, `tailMs`, `scenePauseMs`, `retryAttempts`, `decimalPlaces`, dan array `scenes` berisi `id` + `text`.

```bash
python scripts/generate_vo.py --list                  # daftar 17 key
python scripts/generate_vo.py <key> --dry-run         # rencana, tanpa jaringan/tulis file
python scripts/generate_vo.py <key>                   # generate MP3 + update data JSON
```

Engine memakai **edge-tts** dengan `WordBoundary`, retry 4×, jeda antarscene ±450 ms, lalu menulis MP3 ke `public/audio/` dan menimpa `src/data/<key>Data.json` dengan struktur yang sama persis seperti sebelumnya. `edge_tts` di-import secara lazy supaya `--dry-run` dan tes tetap jalan offline.

Preset suara: `scripts/voice_preset.py` berisi gaya suara akun (contoh data lama: `id-ID-ArdiNeural`, rate `+12%`, pitch `+2Hz`). Tiga MP3 contoh preset ada di `out/voice-samples/`.

---

## 8. Dua gaya visual

### 2D — DOM/CSS + ikon

Contoh: `PhishingVideo.tsx` + `compositions/phishing/PhishingScenes.tsx`.

- Elemen `AbsoluteFill`, `div`, `linear-gradient`, `box-shadow`, ikon Lucide.
- Maskot PNG statis per pose, dianimasikan dengan `spring` (translate/scale) dan `Math.sin` untuk float.
- Transisi `slide`/`fade` lewat `TransitionSeries` (mis. `TRANSITION_FRAMES = 10`).
- Kelebihan: cepat, ringan, mudah diedit. Kekurangan: satu pose per scene, gerak cenderung "slide + pop".

### 3D — `ThreeCanvas` + geometri prosedural

Contoh: `Cloud3DVideo.tsx` + `compositions/cloud-3d/Cloud3DStage.tsx`.

```tsx
<ThreeCanvas width={1080} height={1920} camera={{ fov: 44, position: [0, 0.6, 8.2] }}>
  <ambientLight intensity={0.65} />
  <directionalLight position={[5, 8, 6]} intensity={1.35} />
  <pointLight position={[-5, 2, 4]} intensity={2.2} color="#34D399" />
  <gridHelper args={[24, 24, "#34D399", "#132A24"]} position={[0, -2.9, 0]} />
  {/* CloudMesh, ServerRack3D, OrbitingPackets3D, PhoneNode3D */}
</ThreeCanvas>
```

- Objek dibangun dari `sphereGeometry`, `boxGeometry`, `torusGeometry`, dll dengan `meshStandardMaterial` + `emissive`.
- Semua gerak dihitung dari `useCurrentFrame()` memakai `spring()` / `interpolate()` → **deterministik**, aman untuk render frame-by-frame.
- Karakter tetap 2D di atas canvas — jadi pola yang sudah dipakai adalah **"2D characters in a 3D world"**.

Video 3D di workspace ini: Cloud Computing, Sinyal 4G/5G, Qwerty 1873, Bug 1947 (diorama), Juice Jacking.

---

## 9. Daftar komposisi dan hasil render

| Composition ID | Output MP4 |
|---|---|
| `AntibullyingVideo` | `antibullying-3-detik.mp4` |
| `JuiceJacking3DVideo` | `bahaya-charger-umum-juice-jacking-3d.mp4` |
| `WifiHackVideo` | `bahaya-mbanking-wifi-gratis-kafe-2d.mp4` |
| `IpSubnet24Video` | `ip-address-subnetting-24-2d.mp4` |
| `KabelCrossoverVideo` | `cara-merakit-kabel-lan-crossover-2d.mp4` |
| `KabelStraightVideo` | `cara-merakit-kabel-lan-straight-2d.mp4` |
| `Qwerty1873Video` | `sejarah-keyboard-qwerty-1873-full-3d.mp4` |
| `Bug1947Video` | `sejarah-bug-komputer-1947-diorama-3d.mp4` |
| `Sinyal5G3DVideo` | `sinyal-4g-5g-full-3d.mp4` |
| `Cloud3DVideo` | `cloud-computing-3d.mp4` |
| `SejarahWifiVideo` | `sejarah-internet-dan-wifi.mp4` |
| `PhishingVideo` | `bedain-link-asli-vs-phishing.mp4` |
| `LaptopLemotVideo` | `laptop-lemot-3-trik.mp4` |
| `PerangkatJaringanVideo` | `bedanya-hub-switch-router-ap.mp4` |
| `FiberOptikVideo` | `fiber-optik-cahaya.mp4` |
| `WifiLemotVideo` | `wifi-pojok-kamar-lemot.mp4` |
| `KlikLinkVideo` | `klik-link-1-detik.mp4` |
| `TikTokStarter` | starter, bukan video produksi |

---

## 10. Naskah, sumber, dan QA

- `stories/<slug>/SCRIPT.md` berisi beat sheet, bahasa, gaya, target durasi.
  Contoh `first-bug-1947` memakai **Formula C (real historical origin)** dengan gaya `diorama`: "paper-cutout 2D characters in a warm bright 3D miniature world", target ~55–60 s.
- `stories/<slug>/sources.md` mencatat sumber fakta.
- `out/verify/` berisi PNG frame uji + log untuk pemeriksakan visual sebelum render penuh.
- `out/compositions-*.txt` adalah baseline daftar komposisi untuk deteksi perubahan.
- Tes: `src/lib/captions.test.ts`, `src/lib/duration.test.ts`, dan tes antibullying
  (`antibullyingData.test.ts`, `countdown.test.ts`, `rig/poses.test.ts`,
  `rig/acting.test.ts`) — `node --test`, 16 tes.

---

## 11. Alur menambah video baru

1. **Ide + naskah** — tulis `stories/<slug>/SCRIPT.md` + `sources.md` (jika berbasis fakta).
2. **Config VO** — buat `scripts/vo/<key>.json` berisi scene & teks; cek dengan `--dry-run`.
3. **Generate audio** — `python scripts/generate_vo.py <key>` → MP3 + timing kata di `src/data/<key>Data.json`.
4. **Komponen video** — buat `src/compositions/<Nama>Video.tsx` (orkestrasi) + scene di `src/compositions/<slug>/`.
5. **Daftarkan** — tambah import, konstanta durasi, dan `<Composition>` di `src/Root.tsx`.
6. **Preview** — `npm run dev`, buka `http://localhost:3000/<CompositionId>`.
7. **Verifikasi** — cek frame uji, `npm run typecheck`, `npm test`.
8. **Render** — `npx remotion render <CompositionId> out/<nama>.mp4`.

---

## 12. Konvensi penting

- **Deterministik:** semua animasi bergantung pada `frame`, bukan `Date.now()`/`delta` jam. Ini wajib karena Remotion merender frame bisa tidak berurutan.
- **Aset:** selalu lewat `staticFile("audio/...")` / `staticFile("sfx/...")` agar path benar saat bundle.
- **Durasi:** jangan hitung manual; pakai helper di `lib/duration.ts` agar tail 12 frame tetap konsisten.
- **Caption:** potongan 4 kata, kata aktif disorot.
- **R3F:** hindari `setState` di dalam `useFrame`; mutasi `ref` langsung (jika nambah animasi 3D baru).
- **Maskot:** empat pose yang tersedia; pose baru berarti aset PNG baru di `public/mascot/`.

---

## 13. Video antibullying (sudah dikirim)

Video **3 Detik • Sebelum Kirim** sudah dirender ke `out/antibullying-3-detik.mp4`
(1080×1920, 30 fps, 1327 frame / 44,23 s, ~9,2 MB). Komposisi
`AntibullyingVideo` memakai enam scene 2D berlapis dengan transisi
`slide`/`wipe` 10 frame dan voice-over dari generator.

File yang ditambahkan:

- `stories/antibullying/SCRIPT.md` + `sources.md`
- `scripts/vo/antibullying.json` → `public/audio/antibullying-*.mp3`
- `src/data/antibullyingData.json` (source of truth + timing kata)
- `src/compositions/AntibullyingVideo.tsx` + entri `<Composition>` di `src/Root.tsx`
- `src/compositions/antibullying/scenes/` — enam scene: `Hook`, `Impact`,
  `Choice`, `Ripple`, `Action`, `Cta`
- `src/compositions/antibullying/rig/` — rig vektor Dina: `CharacterRig.tsx`,
  `parts.tsx`, `poses.ts`, `acting.ts` (+ `poses.test.ts`, `acting.test.ts`)
- `src/compositions/antibullying/components/` — elemen UI kinetik:
  `CommentCard.tsx`, `CountdownRing.tsx`, `ChoiceButtons.tsx`
- `src/compositions/antibullying/countdown.ts` (+ `countdown.test.ts`)
- `out/verify/antibullying-*.png` — still QA pada frame 30, 332, 664, 929,
  1194, 1297 (plus frame 800 untuk memeriksa siluet Bima), serta
  `det-a.png` / `det-b.png` untuk uji determinisme.

Catatan: video ini **2D murni** — tidak ada `AntibullyingStage.tsx` /
`ThreeCanvas`. Teks komentar identik di semua kartu: `Haha, bodoh banget sih.`
Pak Guru hanya muncul di scene Hook dan CTA; Bima hanya siluet tanpa wajah di
scene Ripple. Tidak ada file lama yang perlu ditimpa; pola ini mengikuti
struktur video lain di workspace.

Polish visual (Desember 2026): keenam scene memakai
`components/SceneBackdrop.tsx` (helper `backdropPalette.ts`) untuk gradient
berlapis, dot-grid, dua glow orb, dan efek ringan `paper`/`vignette`/`noise`
yang hanya diterapkan ke latar — teks dan karakter tetap tajam. Caption kini
memakai shorthand `scale`/`translate` dan `wordPop` per kata. Glow tombol aktif
hanya satu sumber (CSS `boxShadow`), dan bayangan kaki karakter tidak lagi
mengikuti napas. QA tambahan: `out/verify/polish-f*.png` dan pasangan
`polish-det-a.png` / `polish-det-b.png` (SHA256 identik).

---

## 14. Catatan tentang tooling AI

Folder `.agent/skills/`, `.agents/skills/`, `skills-lock.json`, `docs/superpowers/`, dan `.superpowers/sdd/` adalah pengetahuan/artifact untuk agen AI (panduan Remotion & Three.js, rencana refaktor 2026-12-03, task brief/report). Folder ini **tidak dipakai saat render video** — detail ini hanya penting kalau kamu ingin mengubah cara agen bekerja di workspace ini.

---

*Disusun dari pemeriksaan langsung file: `package.json`, `tsconfig.json`, `remotion.config.ts`, `src/`, `scripts/`, `stories/`, `public/`, dan `out/`.*

---

## 15. Upgrade tooling 2D — 2026-12-06

Tujuh paket Remotion 2D ditambahkan dengan versi eksak **4.0.547**: `@remotion/motion-blur`, `@remotion/noise`, `@remotion/layout-utils`, `@remotion/animation-utils`, `@remotion/rough-notation`, `@remotion/rounded-text-box`, dan `@remotion/sfx`.

Tiga skill buatan workspace (`.agents/skills/`): `2d-character-acting` (acting rig vektor), `2d-motion-timing` (pemilihan easing dan timing dari kata VO), dan `2d-sound-design` (SFX lokal via `SfxCue`). Detail uji ada di `docs/superpowers/specs/2026-12-06-2d-skill-validation.md`.

**Aturan urutan kerja:** semua pekerjaan 3D (`three`, `@react-three/fiber`, `@remotion/three`, skill `r3f-*` / `threejs-*`) ditahan sampai video 2D dinyatakan final. Paket 3D yang sudah ada tidak dihapus, tetapi tidak dipakai untuk produksi 2D.
