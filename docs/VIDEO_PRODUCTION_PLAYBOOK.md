# Playbook Produksi Video — Studio Remotion @pakgurugayeng

Kumpulan pola, keputusan, dan jebakan yang terbukti saat membuat **17 video** di workspace ini, terutama video antibullying "3 Detik Sebelum Kirim". Pakai ini sebagai checklist sebelum video berikutnya.

---

## 1. Fakta studio yang tidak boleh ditebak

| Hal | Nilai / aturan |
|---|---|
| Ukuran & fps | 1080×1920, 30 fps (TikTok 9:16) |
| Entry point | `src/index.ts` → `registerRoot(RemotionRoot)` |
| Daftar video | `src/Root.tsx` — satu `<Composition>` per video |
| Satu video = | `scripts/vo/<key>.json` → `generate_vo.py` → `src/data/<key>Data.json` + `public/audio/*.mp3` → komponen di `src/compositions/` |
| Durasi | Selalu hitung dengan `durationFromTotalMs` / `durationFromScenesWithTransitions` dari `src/lib/duration.ts`. **Tail historis +12 frame** wajib dipertahankan. |
| Audio & caption | `Audio` per scene + `<Captions words={scene.words} />`; caption 4 kata per potongan, posisi `bottom: 240` |
| Aset | `public/` + `staticFile()` — jangan path relatif biasa |
| Font | Plus Jakarta Sans (`FONT_SANS`), JetBrains Mono (`FONT_MONO`), Bricolage Grotesque (`FONT_DISPLAY`) via `@remotion/google-fonts` |
| Versi | Semua paket `@remotion/*` **persis mengikuti versi `remotion` inti**. Tambah paket hanya dengan `npx remotion add <nama>` — jangan `npm i @remotion/x@latest`. |

---

## 2. Alur produksi yang terbukti bekerja

1. **Ide + riset tren** — cek tren nyata (websearch), lalu pilih satu sudut yang cocok dengan kanal. Jangan ikut tren yang bertentangan dengan DNA kanal.
2. **Brainstorm → spec** — tulis `docs/superpowers/specs/YYYY-MM-DD-<topik>-design.md`. Minta reviewer independen membaca spec sebelum disetujui; jawab pertanyaan yang benar-benar mengubah desain.
3. **Plan** — `docs/superpowers/plans/YYYY-MM-DD-<topik>.md`, task kecil dengan test/verifikasi yang jelas.
4. **Eksekusi** — worktree terpisah + subagent per task + reviewer per task + final whole-branch review. Simpan ledger `progress.md` (survive compaction).
5. **QA visual** — render still frame proporsional terhadap durasi nyata, bukan angka estimate.
6. **Determinism** — render frame yang sama dua kali, bandingkan SHA256. Kalau beda, cari `Date.now()` / CSS transition / jam.
7. **Render + ffprobe** — verifikasi width/height/fps/durasi dari file hasil.
8. **Merge** — jalankan ulang test + typecheck di tree hasil merge, baru rapikan worktree.

---

## 3. Keputusan yang sudah diuji (pakai lagi, jangan diubah tanpa alasan)

- **Durasi mengikuti VO yang dihasilkan**, bukan target perkiraan di spec. Copy VO dan preset suara bersifat verbatim — kalau measure-nya meleset, ubah frame QA, bukan copy.
- **Caption dimiliki scene**, komposisi hanya menyusun scene. Jangan render `<Captions>` dua kali.
- **Karakter = vektor JSX berlapis** (`parts.tsx` + `CharacterRig.tsx`), bukan PNG statis atau GLTF. Alasan: deterministik, tanpa lisensi aset, tiap bagian bisa dianimasikan.
- **Acting grammar**: idle breath ±0.6 Hz, kedip tiap ~75 frame, eye-lead 4 frame, aksi jatuh tepat di `words[].startMs`, hold 8–12 frame.
- **Efek dipakai hemat**: `dropShadow`/`glow` via `@remotion/effects`, motion blur di transisi (`motionBlur`) lebih ringan daripada full-frame.
- **Transisi & durasi satu sumber kebenaran**: ekspor `TRANSITION_FRAMES` dari komponen video, impor di `Root.tsx` — jangan hard-code angka di dua tempat.
- **Tipe scene map eksplausif**: `Record<SceneId, SceneComponent>` dengan `SceneId` union dari 6 id, supaya id baru yang terlewat jadi error compile, bukan frame kosong.

---

## 4. Jebakan lingkungan (Windows + OpenCode)

| Masalah | Solusi |
|---|---|
| `npm` di PATH adalah stub Windows yang gagal | Pakai `& "C:\Program Files\nodejs\npm.cmd" ...`; untuk npx: `& "C:\Program Files\nodejs\npx.cmd" ...` |
| `ffprobe` tidak ada di PATH | `.\node_modules\@remotion\compositor-win32-x64-msvc\ffprobe.exe` |
| Node 24 + TS 7 menolak import JSON biasa | Pakai `createRequire` di tes, atau `.ts` eksplisit di import tes — sesuai konvensi repo |
| `MODULE_TYPELESS_PACKAGE_JSON` warning di tes | Baseline yang sudah ada; jangan "diperbaiki" dengan menambah `type: module` secara sembarangan |
| Diff CLI menampilkan `ΓÇó` / `ΓÇö` | Sering artefak encoding, bukan mojibake. Cek byte aslinya: `E2-80-A2` = bullet U+2022 yang valid |
| Rate limit subagent di tengah jalan | Cek `git log` dulu — commit sering sudah masuk sebelum subagent mati; controller verifikasi diff + test langsung |
| `out/` di-gitignore | `git add -f out/<file>` untuk menyimpan MP4 & still QA |
| Browser tidak ter-attach | Buka file lewat `Start-Process '<path>.mp4'` (pemutar default Windows) |

---

## 5. Checklist video baru

- [ ] Riset tren + pilih sudut yang cocok kanal
- [ ] Spec disetujui, termasuk jawaban atas pertanyaan reviewer
- [ ] Plan dengan task yang punya verifikasi sendiri
- [ ] Worktree terpisah; ledger `progress.md` dibuat
- [ ] VO config di `scripts/vo/<key>.json` → `python scripts/generate_vo.py <key>`
- [ ] Data JSON punya 6 scene, tiap scene punya `words[]` dan `audioFile`
- [ ] Tidak ada CSS `transition`/`animation`, `Date.now()`, atau `setState` per frame
- [ ] Safe area 80px samping / 100px atas-bawah; headline ≥84px, pendukung ≥44px
- [ ] Caption hanya di scene, satu kali per scene
- [ ] Durasi dihitung via helper + `TRANSITION_FRAMES` yang diimpor
- [ ] `npm run typecheck` + `npm test` hijau
- [ ] Still frame QA + determinism hash + ffprobe hijau
- [ ] Test + typecheck dijalankan lagi setelah merge

---

## 6. Copy sosial media

Template siap pakai ada di `docs/antibullying-social-copy.md`. Pola umum:

- Judul unggahan beda dari judul di video supaya tidak redundan.
- Baris pertama caption = hook emosional, baru CTA di akhir.
- Hash tag utama tren di depan (`#stopbullying`), hindari tag yang tidak relevan demi "viral".
- CTA ganda **Simpan + Tag teman** bekerja baik di TikTok.

---

*Ditulis dari pengalaman produksi video antibullying 2D (Desember 2026). Dokumen ini adalah konvensi proyek — bukan skill global; aturan umum skill ditulis terpisah.*
