# Style Detail — Stick Figure

- **Project:** `animasi-2d`
- **Nama style:** `Stick Figure`
- **Sumber engine:** `vendor/claude-animation-skills/skills/stick-figure/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Explainer kartun 2D penuh (30–45 detik): dunia cerah dengan garis tepi tebal (*thick outlines*), karakter stickman berkepala putih besar dengan ekspresi wajah jelas.
- Seluruh dunia, properti, dan efek digambar lewat kode (Canvas + Playwright Chromium).

## Palet & tipografi

- **Palet:** Langit & laut cerah, kontras garis hitam tebal, dan karakter putih bersih.
- **Tipografi:** Caption 1–2 kata yang sinkron per kata dengan voiceover.

## Gerak & transisi

- Gerakan kamera konstan, transisi *whip* cepat antar-adegan, disertai musik latar ceria dan efek suara kartun.

## Engine & adaptasi `animasi-2d`

- Engine berada di `vendor/claude-animation-skills/skills/stick-figure/engine/` (memerlukan **Playwright Chromium** & **FFmpeg**).
- **Wajib adaptasi Bahasa Indonesia:** Ganti generator suara Kokoro/Parakeet bawaan dengan **Edge TTS** (`id-ID-ArdiNeural`) + **Whisper** untuk *word timings* agar selaras dengan pipeline `animasi-2d`.

## Kapan digunakan (DO)

- Explainer "kenapa bisa begini?" atau "what if" sejarah/sains/fakta unik berdurasi 30–45 detik yang butuh ekspresi komedi.

## Hal yang dihindari (DON'T)

- Adegan statis lebih dari 2–3 detik tanpa gerakan kamera atau ekspresi karakter.
