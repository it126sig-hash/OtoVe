# Style Detail — Minecraft

- **Project:** `animasi-2d`
- **Nama style:** `Minecraft`
- **Sumber engine:** `vendor/claude-animation-skills/skills/minecraft/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Bangunan/dunia *voxel* yang tersusun sendiri blok demi blok (awan kotak datar, elemen bangunan jatuh/terpasang berurutan, hingga detail akhir seperti asap cerobong).

## Palet & tipografi

- **Palet:** Warna cerah khas dunia voxel (hijau rumput, cokelat kayu, biru langit, putih awan).
- **Tipografi:** Caption bergaya *pixel-font* (baris kedua masuk dengan efek hentak/*slam*).

## Gerak & transisi

- Blok-blok muncul berurutan dengan ritme cepat dan memuaskan (*satisfying build*).

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/minecraft/SKILL.md` (`build.py` + `template.html` → Three.js + HyperFrames → `mp4`).
- Padukan dengan **Edge TTS** + **Whisper** untuk narasi Bahasa Indonesia.

## Kapan digunakan (DO)

- Visualisasi proses bertahap ("membangun dari nol"), analogi fondasi/kebiasaan, atau cerita bertema game voxel.

## Hal yang dihindari (DON'T)

- Urutan blok terlalu lambat hingga melewati batas perhatian 2–3 detik per perubahan visual.
