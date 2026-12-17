# Style Detail — Vox

- **Project:** `animasi-2d`
- **Nama style:** `Vox`
- **Sumber engine:** `vendor/claude-animation-skills/skills/vox/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Explainer kolase kertas editorial (*paper-collage*): meja nyata dengan peta kertas terlipat, potongan gambar *halftone* hitam-putih bertepi guntingan putih dan bayangan lembut.
- Menggunakan elemen benang merah (*red yarn*) yang mengikuti rute, strip label kuning tegas, serta judul serif yang disorot stabilo (*highlighter swipe*), digerakkan ala *stop-motion*.

## Palet & tipografi

- **Palet:** Kertas krem/hangat, potongan *halftone* hitam-putih, kuning stabilo (`#FACC15`), dan benang merah.
- **Tipografi:** Headline serif pada kartu kertas (1–2 baris, maksimal ~16 karakter/baris) + strip label pendek (<18 karakter).

## Gerak & transisi

- Efek *pop-up book* (elemen kertas berdiri 3D), gerakan *stop-motion* patah-patah ringan, dan sapuan stabilo pada kata kunci.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/vox/SKILL.md` (`build.py` + `template.html` → Three.js WebGL + HyperFrames → `mp4`).
- Gunakan **Edge TTS** + **Whisper** untuk narasi investigatif Bahasa Indonesia.

## Kapan digunakan (DO)

- Explainer "kenapa X terjadi", geografi, sejarah, kebijakan, atau fakta berbasis peta & data editorial.

## Hal yang dihindari (DON'T)

- Judul terlalu panjang hingga keluar dari bingkai kartu atau pesawat/objek menutupi strip label.
