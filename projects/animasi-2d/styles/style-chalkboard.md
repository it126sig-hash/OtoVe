# Style Detail — Chalkboard

- **Project:** `animasi-2d`
- **Nama style:** `Chalkboard`
- **Sumber engine:** `vendor/lemo-opuscar/styles/chalkboard/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Papan tulis kelas berwarna hijau tinta gelap matte yang bersih, dengan kapur yang menulis dirinya sendiri gores demi gores sesuai urutan tulisan tangan asli (tanpa tangan, tongkat kapur, atau penghapus melayang).
- Pola mengajar satu gagasan: tulis anggapan umum → hapus satu sapuan → tulis fakta yang benar di tempat yang sama.

## Palet & tipografi

- **Palet:** Latar hijau tinta gelap matte + bingkai kayu, **maksimal 3 warna kapur**: putih (struktur utama), 1 warna aksen (komponen kunci), dan 1 kapur pucat sekunder.
- **Tipografi:** Kata kunci besar berhuruf sedikit di papan; teks penjelasan tetap dibawakan lewat suara.

## Gerak & transisi

- **30 fps** kontinu; semua elemen muncul karena ditulis, dihapus (*wipe*), atau digeser panel — tidak pernah *fade-in* seperti slide.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi visual di `vendor/lemo-opuscar/styles/chalkboard/STYLE.md`.
- Render kanvas **1080×1920 (9:16)** via **HyperFrames** atau runtime `vendor/lemo-opuscar/core/` (pakai `--fps 30`).
- Gunakan **Edge TTS** (`id-ID-ArdiNeural`) + **Whisper** untuk narasi edukasi Bahasa Indonesia.

## Kapan digunakan (DO)

- Tutorial & informasi gym (koreksi form/mitos latihan), edukasi singkat, hitungan/rumus praktis, dan fun fact yang membantah miskonsepsi populer.

## Hal yang dihindari (DON'T)

- Memakai banyak warna kapur (pelangi), efek neon/glow, atau menaruh paragraf panjang di papan.
