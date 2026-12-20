# Style Detail — Ink Wash

- **Project:** `animasi-2d`
- **Nama style:** `Ink Wash`
- **Sumber engine:** `vendor/lemo-opuscar/styles/ink-wash/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Lukisan tinta tradisional (*xieyi* / sumi-e) di atas kertas beras hangat (`#F2ECDE`): ruang kosong adalah langit, air, kabut, sekaligus jeda emosional.
- Bentuk dibuat dari sapuan kuas bermuatan tinta (*loaded brushstrokes*), *wet wash* yang merembes di kertas, dan goresan cepat *flying white* tanpa garis tepi ala barat.

## Palet & tipografi

- **Palet:** Monokrom tinta dalam 5 gradasi kepekatan (`jiao`, `nong`, `zhong`, `dan`, `qing`) ditambah **satu aksen vermilion** (`#B02E22`) khusus untuk stempel (*seal*) atau 1 objek penting protagonis.
- **Tipografi:** Serif italic klasik (*Cormorant Garamond*) langsung di ruang kosong kertas tanpa kotak, diawali titik kotak vermilion kecil.

## Gerak & transisi

- Karakter melangkah pada **12 fps** (*on twos*), sementara kamera, riak air, dan kabut bergerak halus pada **24 fps**.
- Jeda diam (*stillness*) sebelum satu sapuan kuas penentu untuk membangun ketegangan dramatis.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi visual di `vendor/lemo-opuscar/styles/ink-wash/STYLE.md`.
- Render kanvas **1080×1920 (9:16)** via **HyperFrames** atau runtime `vendor/lemo-opuscar/core/`.
- Gunakan **Edge TTS** (`id-ID-ArdiNeural`) + **Whisper** untuk narasi Bahasa Indonesia.

## Kapan digunakan (DO)

- Kisah filosofis, pelajaran hidup, kisah klasik Islami/sejarah, dan storytelling puitis berirama tenang namun tegas.

## Hal yang dihindari (DON'T)

- Memenuhi layar dengan objek tanpa menyisakan ruang kosong (*negative space*).
- Menambahkan warna lain selain tinta hitam-abu dan satu aksen vermilion.
