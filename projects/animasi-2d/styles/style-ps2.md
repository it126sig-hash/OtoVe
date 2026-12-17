# Style Detail — PS2

- **Project:** `animasi-2d`
- **Nama style:** `PS2`
- **Sumber engine:** `vendor/claude-animation-skills/skills/ps2/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Adegan game open-world era PlayStation 2 (2001–2005) di layar TV lama: 3D beresolusi rendah yang lembut, karakter & mobil low-poly bertekstur cat, neon di jalan basah, kabut malam tebal, serta garis *interlace*.
- Dilengkapi HUD game lengkap: radar mini-map, bintang *wanted level* yang menyala satu per satu, tombol aksi, dan judul emas besar (`MISSION PASSED`).

## Palet & tipografi

- **Palet:** Malam kota neon basah + HUD hijau/merah/putih + judul emas ikonik di momen klimaks.
- **Tipografi:** Font HUD tebal ala game 2000-an + baris serif kecil di bawah judul emas.

## Gerak & transisi

- Kamera mengikuti aksi kejar-kejaran/drifting; bintang *wanted* menyala bertahap hingga *payoff* judul emas menghantam layar.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/ps2/SKILL.md` (`build.py` + `template.html` → Three.js + HyperFrames → `mp4`).
- Ubah teks HUD/judul ke Bahasa Indonesia (atau istilah game yang akrab), lalu padukan dengan **Edge TTS** + **Whisper**.

## Kapan digunakan (DO)

- Cerita komedi aksi, skenario absurd ("nenek kabur dari polisi"), atau parodi kehidupan sehari-hari ala misi game.

## Hal yang dihindari (DON'T)

- Membuat adegan terlalu gelap tanpa lampu neon/HUD sehingga subjek tidak terbaca.
