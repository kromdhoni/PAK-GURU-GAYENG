# Desain Upgrade Tooling & Skill Video 2D

Tanggal: 2026-12-06
Status: menunggu persetujuan
Ukuran: project kecil (7 paket + 3 skill)

---

## 1. Intent dan mengapa

Fokus produksi saat ini **2D dulu**. Semua pekerjaan 3D (`three`, `@react-three/fiber`, `@remotion/three`, skill `r3f-*`/`threejs-*`) ditahan sampai video 2D dinyatakan final oleh pengguna. Upgrade ini menyiapkan fondasi 2D yang lebih lengkap: paket Remotion tambahan dan skill buatan sendiri untuk menutup tiga celah yang ditemukan saat audit skill hari ini — acting/rig karakter 2D, timing/easing deterministik, dan sound design.

Tidak ada perubahan naskah, VO, enam scene, timing kata, atau MP4 yang sudah dirender.

---

## 2. Goals

- Mendeklarasikan tujuh paket `@remotion/*` di `package.json`, semuanya versi eksak **4.0.547**.
- Membuat tiga skill 2D lokal di `.agents/skills/` bertanda tanggal 2026-12-06.
- Menjaga arsitektur caption (`Captions.tsx`) dan rig vektor yang sudah ada tetap berfungsi.
- Membiarkan dependensi dan skill 3D apa adanya — tidak dipasang, tidak dipakai, tidak dihapus.
- Semua hasil bisa diverifikasi dengan perintah yang sudah ada di proyek.

## Non-goals

- Tidak mengerjakan rencana polish 2D (`docs/superpowers/plans/2026-12-06-2d-visual-polish.md`) dalam desain ini; itu pekerjaan terpisah.
- Tidak mengubah versi paket ke 4.0.548 meski itu `latest` per 2026-12-06.
- Tidak memasang `@remotion/gsap`, `@remotion/skia`, `@remotion/captions`, Rive, Lottie, 3D/`GLTF`, atau paket cloud render.
- Tidak menambah scene, mengubah copy komentar, preset suara, atau durasi komposisi.

## Anti-goals (gagal meski teknis jalan)

- Skill yang hanya mengulang dokumentasi Remotion tanpa aturan yang bisa dipraktikkan agen.
- Animasi memakai CSS `transition`/`animation`, `Date.now()`, atau `setState` per frame.
- Paket baru dideklarasikan tapi tidak dipakai/dokumentasikan kegunaannya.
- Menyentuh paket atau skill 3D dengan alasan "nanti juga perlu".

---

## 3. Constraints

- Semua `@remotion/*` harus **4.0.547**. `npx remotion add <pkg>` otomatis memakai versi yang cocok dengan `remotion` terpasang; ini cara pemasangan yang dipakai proyek. Verifikasi setelah instal.
- Gerak tetap deterministik: `useCurrentFrame()` + `interpolate()` / `spring` / `Easing`.
- CSS shorthand `scale` / `translate` / `rotate`, bukan string `transform`.
- Safe area 1080px: 80px samping, 100px atas/bawah; caption tetap `bottom: 240`.
- Skill baru mengikuti format OpenCode: direktori `.agents/skills/<id>/SKILL.md` dengan frontmatter `name` + `description` yang diawali "Use when...".
- Skill baru hasil buatan sendiri, bukan dari sumber eksternal — tidak perlu entri di `skills-lock.json`.

---

## 4. Approaches

| Opsi | Trade-off | Keputusan |
|---|---|---|
| **A. Inti 2D terarah** — 4 paket diminta + `rough-notation`, `rounded-text-box`, `sfx`; 3 skill fokus | Menutup tiga celah nyata, tetap 2D, risiko rendah | **Dipilih** |
| B. Minimal — 4 paket + satu skill gabungan | Paling cepat, tapi skill gabungan kurang tajam untuk tiga masalah berbeda | Ditolak |
| C. Toolkit penuh — hampir semua paket 2D baru + 5 skill | Kaya, tapi bundle berat dan `gsap`/`skia` berisiko terhadap determinisme & rig existing | Ditolak |

Alasan memilih A: paket tambahannya langsung mendukung gaya visual "garis tangan + caption TikTok + SFX" yang sudah menjadi identitas kanal, dan skill dipecah per masalah agar agen bisa memuat hanya yang relevan.

---

## 5. Keputusan teknis

### 5.1 Paket — semua via `npx remotion add`

| Paket | Alasan | Status saat ini |
|---|---|---|
| `@remotion/motion-blur` | Motion blur pada transisi | Ada sebagai transitif, belum dideklarasikan |
| `@remotion/noise` | Tekstur/partikel halus pada latar | Belum ada |
| `@remotion/layout-utils` | `fitText` menjaga headline tidak meluber | Belum ada |
| `@remotion/animation-utils` | `makeTransform` menggabungkan pose + idle | Belum ada |
| `@remotion/rough-notation` | Garis tangan: underline/box/circle di atas teks | Belum ada |
| `@remotion/rounded-text-box` | Kotak teks bergaya TikTok untuk caption/CTA | Belum ada |
| `@remotion/sfx` | Pustaka efek suara untuk skill sound design | Belum ada |

Ketujuhnya terkonfirmasi memiliki rilis 4.0.547 di registry npm (cek 2026-12-06).

### 5.2 Skill baru — `.agents/skills/`, tanggal 2026-12-06

| ID | Isi |
|---|---|
| `2d-character-acting` | Tata bahasa acting rig vektor: urutan lapis, pose preset, idle/napas, kedip, eye-lead, aksi jatuh pada kata VO, hold, dan transisi spring. Aturan deterministik + contoh potongan kode nyata. |
| `2d-motion-timing` | Pemilihan `interpolate` vs `spring` vs `Easing`, timing dari `words[].startMs`, pola ease untuk teks/angka/garis, dan daftar anti-pattern (CSS transition, `Date.now()`, `setState` per frame). |
| `2d-sound-design` | Pemetaan momen visual ke SFX memakai `SfxCue` + empat WAV lokal di `public/sfx`, sinkron ke frame—bukan ke waktu nyata. `@remotion/sfx` hanya katalog referensi (URL remote; jangan dipakai untuk render offline). Musik/ducking/loudness sengaja di luar scope dan ditunda sampai 2D final. |

Tiap `SKILL.md` memuat `metadata.created: 2026-12-06`, deskripsi "Use when..." berbahasa Inggris untuk discovery, dan badan bahasa Indonesia agar selaras dengan proyek. Referensi berat (>100 baris) diletakkan di `references/`, bukan inline.

### 5.3 File yang disentuh

- `package.json`, `package-lock.json`
- `.agents/skills/2d-character-acting/**` (baru)
- `.agents/skills/2d-motion-timing/**` (baru)
- `.agents/skills/2d-sound-design/**` (baru)
- `docs/WORKSPACE.md` — catatan singkat stack 2D & skill baru
- Tidak ada perubahan `src/`, `scripts/`, `public/`, atau `skills-lock.json`

### 5.4 Penegasan keputusan (dari builder check)

- **Pemeriksaan versi:** tidak membuat file skrip baru. Pakai `node -e` inline untuk membaca versi resolved dari `node_modules`.
- **Versi eksak:** yang diverifikasi adalah versi **ter-install** (`node_modules`) = 4.0.547 untuk semua `@remotion/*`. Specifier caret yang sudah ada di `package.json` tidak ditulis ulang — itu menyentuh `@remotion/three` dan melanggar keputusan "3D tidak disentuh". Tujuh paket baru tetap masuk sebagai deklarasi lewat `npx remotion add`.
- **Uji skill:** protokol tetap — satu prompt tugas konkret per skill (skenario aplikasi nyata dari proyek, bukan prompt generik), dijalankan sekali tanpa skill sebagai baseline lalu sekali dengan skill. Lolos jika agen mematuhi aturan deterministik/2D dan menghasilkan bentuk yang diminta; satu putaran perbaikan maksimal. Hasil dicatat di dokumen pendamping desain ini, bukan di `src/`.
- **Lingkup sound design:** seperti tercantum di §5.2 — praktik yang ada saat ini saja; tidak menetapkan standar LUFS/ducking baru.

---

## 6. Verification

1. `npx remotion add <tujuh paket>` selesai tanpa error; `package.json` memuat ketujuhnya.
2. `node -e` inline: versi resolved semua `@remotion/*` di `node_modules` = `4.0.547` (tanpa mengubah specifier lama).
3. `npm run typecheck` dan `npm test` hijau (baseline 16 test).
4. `npm run build` sukses.
5. Skill muncul di daftar skill OpenCode dengan ID `2d-character-acting`, `2d-motion-timing`, `2d-sound-design`, dan bisa dimuat lewat `skill` tool.
6. Tiap skill melewati protokol uji §5.4 (baseline tanpa skill → dengan skill → maksimal satu putaran perbaikan).

---

## 7. Yang diserahkan ke builder

- Contoh kode potongan (snippet) paling relevan untuk tiap skill.
- Kata kunci pencarian dan kalimat deskripsi final tiap skill.
- Nama file referensi pendukung bila satu skill memerlukan lebih dari satu file.
- Urutan eksekusi instalasi dan penulisan skill.
