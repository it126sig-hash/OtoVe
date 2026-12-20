# Style Detail — Watercolor

- **Project:** `animasi-2d`
- **Nama style:** `Watercolor`
- **Sumber engine:** `vendor/lemo-opuscar/styles/watercolor/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Halaman jurnal cat air yang melukis dirinya sendiri: sapuan kuas transparan dengan efek *dry-brush flying white* di atas kertas katun hangat berserat, tanpa garis vektor kaku.
- Objek dilukis bertahap dari struktur ke detail (batang → ranting → daun), disertai catatan tangan & garis penunjuk tipis.

## Palet & tipografi

- **Palet:** Kertas hangat sebagai warna putih alami (jangan pakai putih murni), 3–5 warna transparan yang menumpuk gelap di tepi *wash*, tinta cokelat/hitam hangat, plus 1 warna aksen (mis. vermilion atau biru hujan).
- **Tipografi:** Serif elegan (*Cormorant Garamond*) untuk judul/subtitle di atas kertas (tanpa kotak solid), tulisan tangan (*Caveat*) untuk anotasi, dan monospace kecil (*IBM Plex Mono*) untuk angka.

## Gerak & transisi

- Gerak utama adalah *painting-in* (sapuan muncul sesuai urutan gambar), goyangan lembut setelah objek selesai dilukis, dan *mist wipe* berwarna kertas untuk transisi.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi visual di `vendor/lemo-opuscar/styles/watercolor/STYLE.md`.
- Render kanvas **1080×1920 (9:16)** via **HyperFrames** atau runtime `vendor/lemo-opuscar/core/`.
- Gunakan **Edge TTS** (`id-ID-ArdiNeural`) + **Whisper** untuk narasi Bahasa Indonesia.

## Kapan digunakan (DO)

- Storytelling lembut dan personal, kisah Islami penuh hikmah, refleksi kehidupan, serta fun fact alam/botani/sejarah yang tenang.

## Hal yang dihindari (DON'T)

- Memakai outline vektor hitam tegas atau gradient software yang mulus.
- Menumpuk kotak subtitle gelap yang menutupi tekstur kertas.
