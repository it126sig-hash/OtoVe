# Style Detail — Map Route

- **Project:** `animasi-2d`
- **Nama style:** `Map Route`
- **Sumber engine:** `vendor/claude-animation-skills/skills/map-route/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Peta kota 3D bersih dengan jalur rute yang menggambar dirinya sendiri dari titik A ke titik B.
- Dilengkapi animasi pin jatuh (*pin drop*), pergerakan kamera mengikuti rute, serta kartu jarak/waktu (*ETA card*).

## Palet & tipografi

- **Palet:** Peta 3D netral/terang dengan garis rute berwarna kontras tinggi dan kartu info bersih.
- **Tipografi:** Sans-serif tegas untuk nama lokasi, jarak (`km`), dan estimasi waktu.

## Gerak & transisi

- Kamera *fly-over* mengikuti ujung garis rute dari awal hingga titik tujuan.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/map-route/SKILL.md` (`build.py` + `template.html` → Three.js/GSAP + HyperFrames → `mp4`).
- Padukan dengan **Edge TTS** + **Whisper** untuk narasi lokasi/rute berbahasa Indonesia.

## Kapan digunakan (DO)

- Cerita perjalanan, perbandingan jarak, konteks geografis, atau segmen pembuka berbasis lokasi.

## Hal yang dihindari (DON'T)

- Rute terlalu berliku atau kamera bergerak terlalu cepat hingga penonton pusing.
