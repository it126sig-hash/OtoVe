# Style Detail — Shadow Puppet

- **Project:** `animasi-2d`
- **Nama style:** `Shadow Puppet`
- **Sumber engine:** `vendor/lemo-opuscar/styles/shadow-puppet/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Teater bayangan tradisional: figur kulit tembus cahaya (*translucent dyed hide*) berukir halus seperti renda, diproyeksikan di balik layar kain katun dengan lampu minyak hangat.
- Warna datang dari *transmitted light* (area tumpang-tindih menjadi lebih gelap, lubang ukiran menjadi paling terang); tangan/sendi memakai paku keling benang dan tongkat tipis.

## Palet & tipografi

- **Palet:** Cahaya lampu hangat (tanpa warna putih murni), 3–5 pewarna jenuh hangat (mis. merah vermilion, oker, hijau malachite, atau indigo/giok), kulit mentah netral, dan tinta gelap untuk kontur & lubang ukiran.
- **Tipografi:** Serif klasik (*Cormorant Garamond*) untuk subtitle berbentuk plakat kayu gelap berbingkai emas tipis; judul berupa potongan huruf berlubang yang menyala.

## Gerak & transisi

- **24 fps** kontinu untuk karakter/kamera, efek api/air di-swap pada **12 fps**.
- Getaran halus tangan (*hand tremor*), bandul/jumbai berayun mengikuti percepatan gerak, dan teknik masuk/keluar *press on / lift off* (dari kabur membesar menjadi tajam).

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi visual & material di `vendor/lemo-opuscar/styles/shadow-puppet/STYLE.md`.
- Bisa di-render lewat `vendor/lemo-opuscar/core/` (Playwright + FFmpeg) atau diadaptasi ke **HyperFrames** (Canvas 2D `1080×1920` 9:16).
- Gunakan **Edge TTS** (`id-ID-ArdiNeural`, rate `default` / `+3%` untuk kisah hangat) + **Whisper** untuk narasi Bahasa Indonesia.

## Kapan digunakan (DO)

- Kisah-kisah Islami, hikmah klasik, cerita malam hari, legenda, atau storytelling reflektif bernuansa hangat dan intim.

## Hal yang dihindari (DON'T)

- Membuat siluet hitam polos tanpa cahaya tembus dan ukiran detail.
- Menambahkan tint biru untuk adegan malam (cukup kurangi jumlah/intensitas lampu).
