# Style Detail — Breakdown

- **Project:** `animasi-2d`
- **Nama style:** `Breakdown`
- **Sumber engine:** `vendor/claude-animation-skills/skills/breakdown/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Animasi **3D exploded-view**: objek/perangkat (misal ponsel) melayang di latar studio gelap, lalu terurai lapis demi lapis (kaca, layar, rangka, mesin/baterai, penutup belakang).
- Setiap lapisan dilengkapi garis penunjuk (*leader line*) tipis dan label bernomor yang rapi.

## Palet & tipografi

- **Palet:** Latar studio gelap (`#0B0F19` / `#111827`), objek 3D kontras tinggi, garis & label putih/monokrom bersih.
- **Tipografi:** Header bergaya monospace (`OBJEK / EXPLODED VIEW`) dan label bernomor (`01`, `02`, dst.).

## Gerak & transisi

- Rotasi kamera halus + pemisahan lapisan secara bertahap dengan easing presisi.
- Tiap lapisan yang muncul langsung disertai *leader line* yang menarik keluar labelnya.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/breakdown/SKILL.md` (`build.py` + `template.html` → Three.js + HyperFrames → `mp4`).
- Sesuaikan teks label & header ke Bahasa Indonesia, lalu gabungkan dengan voiceover **Edge TTS** & caption **Whisper**.

## Kapan digunakan (DO)

- Edukasi "apa isi di dalamnya", anatomi benda/gadget, atau penjelasan komponen produk secara teknis tapi ringkas.

## Hal yang dihindari (DON'T)

- Memisahkan terlalu banyak komponen kecil sekaligus hingga label bertumpuk di layar 9:16.
