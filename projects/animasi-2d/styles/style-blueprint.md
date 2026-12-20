# Style Detail — Blueprint

- **Project:** `animasi-2d`
- **Nama style:** `Blueprint`
- **Sumber engine:** `vendor/lemo-opuscar/styles/blueprint/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Gambar teknik *cyanotype* di atas satu lembar kertas biru Prusia di atas meja gambar gelap: garis putih bersih dengan urutan *drafting* (garis sumbu → kontur → detail → arsiran → ukuran → label bernomor).
- Murni bahasa gambar garis 2D (ortografis/isometrik), **tanpa render 3D**.

## Palet & tipografi

- **Palet:** Biru Prusia (`#18336B` → `#2A58A6`), garis biru-putih (`#E7F0F9`), meja `#0D1116`, dan **1 warna stempel non-biru** (mis. merah atau hijau *APPROVED*) yang dipakai tepat satu kali untuk kesimpulan.
- **Tipografi:** *Hand lettering* teknik (*Architects Daughter*) untuk judul/catatan dan sans teknik (*B612*) untuk blok spesifikasi.

## Gerak & transisi

- **24 fps** kontinu; garis tergambar mengikuti panjang busur (*draw-on*), bagian objek bisa memisah berurutan (*exploded view*) lalu kembali menyatu dengan hentakan presisi.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi visual di `vendor/lemo-opuscar/styles/blueprint/STYLE.md`.
- Render kanvas **1080×1920 (9:16)** via **HyperFrames** atau runtime `vendor/lemo-opuscar/core/`.
- Gunakan **Edge TTS** (`id-ID-ArdiNeural`) + **Whisper** untuk narasi Bahasa Indonesia.

## Kapan digunakan (DO)

- Tutorial gym berbasis biomekanika/postur, cara kerja benda/tubuh manusia, perbandingan teknis, dan fun fact rekayasa/sains.

## Hal yang dihindari (DON'T)

- Mengubahnya menjadi hologram sci-fi bercahaya atau menambah orbit kamera 3D.
- Memakai warna stempel berulang-ulang di luar momen kesimpulan.
