# Style Detail — Roblox

- **Project:** `animasi-2d`
- **Nama style:** `Roblox`
- **Sumber engine:** `vendor/claude-animation-skills/skills/roblox/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Animasi 3D karakter kotak-kotak (*blocky*) bergaya plastik lembut membulat, wajah gambar sederhana, dan ruangan bersih terang (misal ruang kelas dengan papan tulis yang bisa diisi teks).
- Menyediakan kit karakter, ekspresi wajah, pose, dan properti untuk membuat adegan baru.

## Palet & tipografi

- **Palet:** Warna cerah, bersih, dan ramah mata khas game dunia blok.
- **Tipografi:** Caption putih 1 kata yang tegas dan cepat, plus teks pada properti adegan (seperti papan tulis).

## Gerak & transisi

- Lompatan karakter yang lincah, aksi *slapstick* (misal karakter pecah menjadi beberapa blok saat gagal), dan potong adegan cepat.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/roblox/SKILL.md` (`build.py` + `template.html` → Three.js + HyperFrames → `mp4`).
- Padukan dengan **Edge TTS** + **Whisper** untuk narasi & dialog Bahasa Indonesia.

## Kapan digunakan (DO)

- Cerita sekolah/kehidupan sehari-hari yang seru, skenario tantangan ("lantai itu lava"), atau humor visual ringan.

## Hal yang dihindari (DON'T)

- Dialog panjang tanpa aksi fisik karakter di layar.
