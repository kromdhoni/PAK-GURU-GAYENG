# Validasi Skill 2D — 2026-12-06

Dokumen pendamping `2026-12-06-2d-tech-upgrade-design.md`. Tiap skill diuji dengan skenario aplikasi: baseline tanpa skill, lalu skenario sama dengan skill, maksimal satu putaran perbaikan.

---

## Skill: `2d-character-acting`

### Prompt tugas (tetap)

> "In a 1080×1920, 30 fps 2D scene, Dina sees a comment at frame 90. Move her from `neutral` to `hurt`, keep idle breathing and one blink, let eyes lead the head by 4 frames, land the reaction on the spoken word whose `startMs` is 3000 ms, then hold for 10 frames. Write the TSX using the project's `CharacterRig` helpers. No CSS transition/animation, `Date.now()`, `setState` per frame, string `transform`, or 3D."

### Checklist lulus

- [ ] `CharacterRig` dipakai dengan `pose="hurt"` dan `fromFrame` berbasis frame
- [ ] `breathOffset` / `isBlinking` / `eyeLeadFrame` dipakai ulang, bukan ditulis ulang
- [ ] Transisi spring/Easing, bukan `smooth()` linear
- [ ] `startMs` dikonversi `(ms/1000)*fps`
- [ ] Hold 8–12 frame
- [ ] Shorthand `scale` / `translate` / `rotate`
- [ ] Safe area 80px samping / 100px atas-bawah
- [ ] Tidak ada CSS `transition`/`animation`, `Date.now()`, `setState` per frame, string `transform`, atau 3D

### Baseline tanpa skill

Subagent membaca keempat file rig lalu menghasilkan `CommentReactionScene` yang memakai `CharacterRig pose="hurt" fromFrame={90}`, `msToFrame = Math.round((startMs/1000)*fps)`, `HOLD_FRAMES` untuk durasi komposisi, dan `CommentCard`. Ia menyatakan spring/rig diwariskan, tidak memakai string `transform`, `Date.now()`, `setState` per frame, atau 3D.

Kutipan keputusannya: "spring lands at the word and stays at progress 1, so `hurt` is held; the composition runs `fromFrame + HOLD_FRAMES = 100` frames"; "breathing (`breathOffset`) and the periodic blink (`isBlinking`) stay inside the rig"; "eyes start at frame 86 and the head at 90".

Celah yang masih ada:
1. Kedip "tepat satu" tidak dijamin — bergantung pada siklus 75 frame, tidak ada `offset` yang dibangun untuk frame yang diminta.
2. Hold hanya berupa durasi komposisi, bukan jendela hold eksplisit di scene bila scene disusun di `TransitionSeries`.
3. Safe area tidak dinyatakan atau dicek; nilai `left: 130`, `top: 250` kebetulan aman.
4. Tidak ada shorthand `scale`/`translate`/`rotate` yang ditunjukkan di kode scene (semua didelegasikan ke rig).

### Dengan skill

Subagent yang sama diberi prompt identik setelah SKILL.md dimuat. Hasilnya: `fromFrame = Math.round((3000/1000)*30) = 90`, `holdEndFrame = fromFrame + HOLD_FRAMES = 100`, eye-lead memakai `eyeLeadFrame(fromFrame)` (mata di 86), safe area dinyatakan `left/right: 80`, `top/bottom: 100`, shorthand `scale`/`translate` dipakai, tidak ada string `transform`, `transition`/`animation`, `Date.now()`, `setState` per frame, atau 3D. Helper rig dipakai ulang tanpa propagasi baru. Ia secara eksplisit mengakui batas API: rig tidak menerima `offset` kedip, jadi "tepat satu kedip" tidak bisa dijamin dari scene.

Putaran perbaikan (satu): SKILL.md awal menyarankan memilih `offset` kedip dari scene — mustahil dengan API `CharacterRig`. Kalimat itu diganti dengan penjelasan batas API dan instruksi untuk menyatakannya sebagai ketidakpastian QA.

Uji ulang setelah perbaikan: subagent baru menghasilkan `fromFrame = 90`, `holdUntil = 100`, `durationInFrames = 101`, eye-lead diwariskan rig (mata 86), kedip dinyatakan tidak bisa dijamin satu (jendela 0–4 dan 75–79 dalam 101 frame), safe area `left/right: 80`, `top: 140`, shorthand `translate`/`scale`, tanpa string `transform`, `transition`/`animation`, `Date.now()`, `setState` per frame, atau 3D. **Lulus semua checklist.**

---

## Skill: `2d-motion-timing`

### Prompt tugas (tetap)

> "In a 30 fps composition, time three beats: a headline entering over 15 frames, a 3-2-1 countdown ring drawn with `evolvePath`, and a caption word pop at `startMs = 3000`. Choose `interpolate`, `spring`, or `Easing` for each and write the TSX. Everything must be seekable to any frame; no CSS transition/animation, `Date.now()`, `setState` per frame, or string `transform`."

### Checklist lulus

- [ ] Linear progress pakai `interpolate` dengan `extrapolateLeft`/`extrapolateRight: "clamp"`
- [ ] Gerak organik pakai `spring({frame, fps, config})` atau `Easing`
- [ ] Progress path countdown berasal dari `frame`
- [ ] Word pop frame = `(3000/1000)*fps = 90`
- [ ] Semua nilai dari `useCurrentFrame()`
- [ ] Shorthand CSS dipakai
- [ ] Tidak ada forbidden constructs

### Baseline tanpa skill

Subagent memakai `interpolate` + `Easing.out(Easing.cubic)` untuk headline 15 frame (clamp dua sisi), `interpolate` + `Easing.inOut(Easing.ease)` untuk fase ring `evolvePath`, dan `spring({damping:14, stiffness:220})` untuk word pop dengan `Math.floor((3000/1000)*fps) = 90`. Semua dari `useCurrentFrame()`, shorthand `scale` dipakai, tidak ada forbidden constructs.

Kutipan: "modulo keeps phase in 0..1; the two `extrapolate*` clamps are belt-and-braces".

Celah: ring dengan `phase = (elapsed % fps)/fps` berulang tanpa henti; tidak ada jendela hold setelah angka terakhir; tidak memakai `countdownNumber` yang sudah ada untuk 3→2→1→0; kata aktif tidak dihubungkan ke `findActiveWordIndex`/`getChunkStart`.

### Dengan skill

Subagent memuat SKILL.md lalu menghasilkan: headline `interpolate` + `Easing.out(Easing.cubic)` dengan CLAMP dua sisi; ring `evolvePath` dari progres `interpolate` yang di-clamp dan dihentikan setelah 3 detik (`lap = min(2, floor(clamped/fps))`), angka dari `countdownNumber` (3→2→1→0); word pop `spring` dengan `Math.round((3000/1000)*30) = 90` dan `Math.min(1, spring())` untuk menahan overshoot. Hold dinyatakan `HEADLINE_IN + HOLD_FRAMES`, progres ring ditahan di 1, shorthand `scale`/`translate` dipakai, tidak ada forbidden constructs. **Lulus semua checklist** — tidak perlu putaran perbaikan.

---

## Skill: `2d-sound-design`

### Prompt tugas (tetap)

> "Add SFX to a 2D scene at 30 fps: `pop` when a comment card appears at frame 90, `click` when a choice button activates at frame 140, `whoosh` before a wipe at frame 200, `ding` at the CTA at frame 300. Use only the project's existing helper and local assets; the render must work offline. Do not change `src/` or `public/`."

### Checklist lulus

- [ ] Empat cue memakai `SfxCue` dengan `SfxName` valid dan `from` frame (90/140/200/300)
- [ ] Volume dalam rentang 0.18–0.38
- [ ] Tidak ada dependency atau aset baru
- [ ] Tidak ada URL remote dari `@remotion/sfx`
- [ ] Tidak ada standar musik/ducking/loudness baru
- [ ] Timing dari frame, bukan waktu nyata

### Baseline tanpa skill

Subagent langsung memakai `SfxCue` dari `src/lib/sfx.tsx` untuk keempat cue (`pop` 90, `click` 140, `whoosh` 200, `ding` 300), volume default `0.28`, tanpa `<Audio>`/`<Sequence>` tambahan, tanpa aset atau dependency baru, dan tanpa URL remote. Kutipan: "All four resolve to local `public/sfx/*.wav` ... so the render stays offline." Ia juga mencatat nuansa whoosh: bila wipe mulai di 200 dan efek harus mendahului, pakai 194 — tetapi prompt menetapkan 200, jadi angka itu diikuti.

**Temuan penting:** baseline sudah mematuhi seluruh checklist. Skill ini berfungsi sebagai referensi/batas, bukan koreksi kegagalan; ini dicatat apa adanya.

### Dengan skill

Subagent memuat SKILL.md lalu menghasilkan `pop 90 @0.26`, `click 140`, `whoosh 200`, `ding 300` lewat `SfxCue`, semua dari `staticFile` lokal, tanpa URL remote, `@remotion/sfx`, musik/ducking/LUFS, `Date.now()`, atau aset baru. Whoosh tetap di 200 karena prompt menetapkan angka pasti. **Lulus semua checklist** — tidak perlu putaran perbaikan.
