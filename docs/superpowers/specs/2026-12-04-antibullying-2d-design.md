# Desain Video Antibullying 2D — "3 Detik Sebelum Kirim"

Tanggal: 2026-12-04
Status: menunggu persetujuan
Pemilik keputusan: pengguna (human partner)

---

## 1. Intent dan mengapa

Kanal @PAKGURUGAYENG adalah edukasi teknologi 9:16 berbasis Remotion dengan 16 video produksi. Tren yang sedang ramai awal Desember 2026 termasuk #stopbullying (27,9 jt tayangan) dan #bullying (6,5 jt). Pengguna memilih tema antibullying dan secara eksplisit meminta **fokus 2D dulu**, dengan hasil "sangat bagus, animasi lebih banyak dan detail, tidak generik 2D biasa".

Video ini harus terasa sebagai motion graphic premium, bukan slide + pop. Kekuatan emosional datang dari karakter yang benar-benar "hidup", dibungkus tipografi kinetik dan elemen UI yang kaya.

---

## 2. Goals, non-goals, anti-goals

**Goals**
- Video 9:16, ~52 detik, 1080×1920, 30 fps, MP4.
- Karakter 2D berlapis dengan acting per beat: idle, kedip, eye-lead, perubahan postur, gestur tangan.
- Komposisi visual kaya: shape, garis tergambar, tipografi display, efek glow/shadow/tekstur halus.
- Memakai pipeline yang sudah ada: voice-over edge-tts, caption per kata, maskot Pak Guru, SFX.
- Maskot Pak Guru tetap hadir sebagai narrator untuk kesinambungan brand.

**Non-goals**
- Tidak ada 3D / ThreeCanvas / rigged GLTF / IK / fisika untuk video ini.
- Tidak memasang `@remotion/captions` (komponen `Captions.tsx` sudah berfungsi).
- Tidak memasang Rive, Lottie, GIF, whisper, lambda, cloudrun, zod-types.
- Tidak mengubah 16 video yang sudah ada.

**Anti-goals (yang membuat video gagal meski teknis jalan)**
- Karakter statis satu pose per scene seperti video 2D lama.
- Nada menggurui/ceramah panjang; ini harus terasa seperti momen yang dialami, bukan poster kampanye.
- Visual kekerasan bullying yang eksplisit — dampak emosional cukup, bukan adegan kekerasan.
- Teks meluber ke safe area atau caption menutup wajah karakter.

---

## 3. Constraints

- Semua paket `@remotion/*` harus versi **4.0.547** (versi `remotion` yang terpasang). Install hanya lewat `npx remotion add`.
- Animasi harus deterministik: `useCurrentFrame()` + `interpolate()` / `Easing`, tanpa CSS `transition`/`animation`, tanpa `Date.now()`, tanpa `setState` per frame.
- Safe area 1080px: teks penting minimal 80px dari samping, 100px dari atas/bawah. Headline ≥84px, teks pendukung ≥44px. Caption tetap di `bottom: 240`.
- Efek WebGL (`@remotion/effects`) perlu `Config.setChromiumOpenGlRenderer("angle")` di `remotion.config.ts`.
- Path file mengikuti pola proyek: `staticFile()` untuk aset di `public/`.
- Voice-over diproduksi lewat `scripts/generate_vo.py`, bukan teks statis di komponen.

---

## 4. Approaches yang dipertimbangkan

| Pendekatan | Kelebihan | Trade-off | Keputusan |
|---|---|---|---|
| **A. Rig karakter berlapis + elemen UI kinetik** | Acting emosional paling kuat; benar-benar tidak generik; tetap deterministik | Butuh komponen rig baru dan kalibrasi pose | **Dipilih** |
| B. Kinetic UI / comment-section tanpa rig karakter penuh | Paling cepat; detail visual tinggi lewat tipografi & shape | Emosi karakter lemah; mirip video tips-tech lama | Dipakai sebagai pendukung |
| C. Storyboard ilustrasi + parallax | Detail gambar tertinggi | Gerak lebih "zoom geser"; konsistensi karakter antarilustrasi sulit | Ditolak |

**Alasan memilih A:** topik antibullying bersifat emosional, jadi pembedanya adalah karakter yang bereaksi, bukan sekadar teks. Pipeline suara/caption/maskot sudah matang, sehingga pekerjaan baru hanya rig + efek.

---

## 5. Konsep, naskah, dan beat

Judul kerja: **"3 Detik Sebelum Kirim"**.
Maskot: **Pak Guru** (narrator, **hanya di scene 1 `hook` dan scene 6 `cta`**, 4 pose existing). Satu karakter rig baru: **Dina** (korban). **Bima tidak dibuat sebagai rig penuh** — ia hanya muncul sebagai siluet gelap di scene 4 `ripple` sebagai penulis komentar, tanpa wajah marah close-up. Saksi direpresentasikan sebagai siluet kerumunan, bukan rig tambahan.

Enam scene (durasi final mengikuti hasil `generate_vo.py`, target total ~52 detik):

| # | id | Beat | Voice-over (Bahasa Indonesia) |
|---|---|---|---|
| 1 | `hook` | Komentar melayang masuk, Pak Guru melongok | "Satu komentar jahat bisa bikin seseorang diam seharian. Sebelum kamu kirim, tunggu tiga detik." |
| 2 | `impact` | Dina membaca, mata melebar, bahu turun | "Dina membaca komentar itu di layar hp-nya. Matanya berubah, bahunya turun. Satu baris teks, tapi rasanya seperti semua orang menatap." |
| 3 | `choice` | Lingkaran 3-2-1 tergambar, tiga tombol muncul | "Di detik ketiga, kamu punya tiga pilihan: kirim, hapus, atau lapor. Gunanya bukan jadi pahlawan — cuma berhenti sejenak." |
| 4 | `ripple` | Komentar mengganda, menyebar, Dina mengecil | "Kalau dikirim, komentar itu nggak berhenti di satu orang. Dia menyebar, menggandakan, dan ikut dibawa pulang." |
| 5 | `action` | Tombol Lapor menyala, siluet mulai bicara, Dina tegak | "Lapor, blokir, lalu kirim satu pesan ramah ke korban. Satu tindakan saksi cukup untuk memutus rantai itu." |
| 6 | `cta` | Kartu akhir + Pak Guru | "Jadi: tiga detik sebelum kirim. Simpan videonya, dan tag teman yang perlu mengingatnya. Pak Guru Gayeng." |

Teks pada kartu komentar (semua kemunculan, termasuk saat mengganda di scene 4): **"Haha, bodoh banget sih."** — jelas jahat, bukan makian atau slur.

---

## 6. Keputusan teknis (sudah ditetapkan)

### 6.1 Karakter = rig vektor prosedural, bukan aset gambar
Karakter Dina dibangun dari lapisan SVG/HTML yang digambar di JSX — bukan file PNG/GIF/GLB. Alasannya: deterministik, tidak perlu pipeline aset/lisensi, dan tiap bagian bisa dianimasikan terpisah. Bima hanya siluet gelap (bukan rig). Desain karakter **orisinal, tanpa referensi eksternal**: anak sekolah Indonesia, hoodie sederhana, rambut pendek, tone kulit sedang, flat-vector bergaris tebal — selaras dengan Pak Guru tetapi lebih detail.

Bagian rig (urutan z dari belakang ke depan):
`shadow → hairBack → torso → armBack → head → hairFront → browL → browR → eyeL → eyeR → mouth → armFront → hand → accent`

Tiap bagian dibungkus `<div>` positioned dengan SVG di dalamnya supaya CSS `scale`/`translate`/`rotate` shorthand bisa dipakai. Detail: stroke outline ±6px dengan `strokeLinejoin="round"`, gradient fill, highlight kecil, sedikit asimetri agar terasa hand-drawn, dan elips bayangan di bawah kaki.

Pose preset: `neutral`, `hurt`, `shocked`, `brave` (tanpa `angry`, karena Bima tidak dirig), disimpan sebagai data di `poses.ts` berisi offset/rotasi per bagian. Transisi antarpose memakai `interpolate` + `Easing.spring`, tidak `smooth()` linear.

### 6.2 Acting grammar
- Idle: napas ±0.6 Hz (scale 1 ↔ 1.015, translateY 0 ↔ -3px) berjalan di semua scene, tidak ada karakter yang beku.
- Kedip: setiap ~75 frame, durasi 5 frame, dengan spring.
- Eye-lead: mata bergerak 4 frame lebih awal dari kepala.
- Aksi jatuh tepat pada kata yang ditekankan, memakai `words[].startMs` dari data JSON; setelah aksi ada hold 8–12 frame.
- Gestur tangan mengikuti pose, bukan animasi bebas.

### 6.3 Modul dan file baru

```
src/compositions/AntibullyingVideo.tsx
src/compositions/antibullying/scenes/HookScene.tsx
src/compositions/antibullying/scenes/ImpactScene.tsx
src/compositions/antibullying/scenes/ChoiceScene.tsx
src/compositions/antibullying/scenes/RippleScene.tsx
src/compositions/antibullying/scenes/ActionScene.tsx
src/compositions/antibullying/scenes/CtaScene.tsx
src/compositions/antibullying/rig/CharacterRig.tsx
src/compositions/antibullying/rig/parts.tsx
src/compositions/antibullying/rig/poses.ts
src/compositions/antibullying/components/CountdownRing.tsx
src/compositions/antibullying/components/CommentCard.tsx
src/compositions/antibullying/components/ChoiceButtons.tsx
src/data/antibullyingData.json              # dihasilkan generate_vo.py
scripts/vo/antibullying.json
public/audio/antibullying-*.mp3              # dihasilkan generate_vo.py
```
Plus satu blok `<Composition id="AntibullyingVideo">` di `src/Root.tsx` dan penambahan `FONT_DISPLAY` di `src/lib/fonts.ts`.

### 6.4 Paket yang dipasang (setelah desain disetujui)

```bash
npx remotion add @remotion/effects @remotion/shapes @remotion/paths \
  @remotion/motion-blur @remotion/noise @remotion/layout-utils \
  @remotion/animation-utils
```

- `@remotion/effects`: `dropShadow` & `glow` pada grup karakter/tombol, `paper`/`halftone` halus sebagai tekstur latar. Maksimal 2–3 efek per grup.
- `@remotion/shapes`: `<Spark>`, `<Star>`, `<Arrow>`, `<Callout>`, `<Circle>`.
- `@remotion/paths`: `evolvePath` untuk ring hitungan 3-2-1 dan panah hubungan komentar → korban.
- `@remotion/motion-blur`: pakai **`motionBlur` pada `TransitionSeries.Transition`** (lebih ringan), bukan full-frame `HtmlInCanvasMotionBlur`.
- `@remotion/noise`: partikel melayang halus.
- `@remotion/layout-utils`: `fitText` agar headline tidak meluber.
- `@remotion/animation-utils`: `makeTransform` untuk menggabungkan offset pose + idle.
- `@remotion/google-fonts`: tambah **Bricolage Grotesque** sebagai `FONT_DISPLAY`; Plus Jakarta Sans & JetBrains Mono tetap.

Tidak dipasang: `@remotion/captions`, zod-types, whisper, rive, lottie, gif, lambda, cloudrun, rapier, drei, postprocessing.

### 6.5 Warna dan tipografi

- Background `#0B1320`, panel `#111C2B`.
- Hurt/coral `#FB7185`, amber `#FBBF24`, aman/teal `#34D399`, cyan `#38BDF8`.
- Teks `#F8FAFC`, muted `#94A3B8`.
- Display: Bricolage Grotesque 800 (headline ≥84px). Body: Plus Jakarta Sans (≥44px). Angka hitungan: JetBrains Mono 800.
- Sesuai `src/lib/theme.ts` yang sudah ada, dengan tambahan coral/amber untuk scene dampak.

### 6.6 Audio, caption, transisi

- `scripts/vo/antibullying.json` berisi 6 scene + teks di atas; voice preset `id-ID-ArdiNeural`, rate `+12%`, pitch `+2Hz` (`scripts/voice_preset.py`).
- Jalankan `python scripts/generate_vo.py antibullying` → MP3 di `public/audio/` + timing kata di `src/data/antibullyingData.json`.
- `<Captions words={scene.words} />` dipakai apa adanya di tiap scene.
- SFX existing: `pop`, `click`, `whoosh`, `ding` lewat `SfxCue`.
- Transisi: `TransitionSeries` dengan `slide`/`wipe` + `springTiming` dan `motionBlur={{shutterAngle:180, samples:8}}`, `TRANSITION_FRAMES = 10`.
- Durasi komposisi dihitung via `durationFromScenesWithTransitions(...)` (tail 12 frame tetap).

### 6.7 Konfigurasi

Tambahkan di `remotion.config.ts`:

```ts
Config.setChromiumOpenGlRenderer("angle");
```

---

## 7. Verification

1. `npm run typecheck` dan `npm test` harus hijau.
2. Buka Studio, cek komposisi `AntibullyingVideo` di `http://localhost:3000/AntibullyingVideo`.
3. Render still frame di beat kunci (hook, impact, countdown 3/2/1, ripple, action, CTA) dan cek: wajah tidak tertutup caption, teks dalam safe area, efek tidak mengubah warna kulit karakter.
4. Render MP4 ke `out/`, lalu cek durasi/resolusi dengan `ffprobe`.
5. Bandingkan frame dengan video 2D lama untuk memastikan peningkatan detail terlihat.

---

## 8. Yang diserahkan ke builder

- Nilai easing, durasi spring, dan kecepatan idle yang paling enak dilihat.
- Koordinat dan bentuk path tiap bagian karakter (sebagai `<path>` vektor).
- Parameter efek (`glow` intensity, `dropShadow` blur, `paper` scale) setelah melihat render.
- Jumlah partikel noise dan posisi akhir tiap scene.
- Penyesuaian kecil pada naskah VO selama timing masih masuk ~52 detik.

---

## 9. Catatan proses

Dokumen ini ditulis setelah pengguna menyetujui pendekatan A + elemen B, lalu diperbarui setelah reviewer mengajukan empat pertanyaan dan pengguna menjawab "setuju semua": Bima hanya siluet, desain karakter orisinal, teks komentar "Haha, bodoh banget sih.", dan Pak Guru hanya di hook + CTA. Sesuai alur brainstorming, pemasangan paket dan penulisan kode **belum dilakukan** sampai dokumen ini disetujui. Setelah persetujuan, langkah berikutnya adalah `writing-plans`.
