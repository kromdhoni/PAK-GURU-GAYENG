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
