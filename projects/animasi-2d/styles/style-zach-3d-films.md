# Style Detail — Zach 3D Films

- **Project:** `animasi-2d`
- **Nama style:** `Zach 3D Films`
- **Sumber engine:** `vendor/claude-animation-skills/skills/zach-d-films/` (alias `zach-3d-films/`)
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Explainer 3D kartun "what if" / "bisakah X menghentikan Y?" (9:16) menggunakan Three.js prosedural: karakter 3D, properti, latar langit studio biru, bayangan lembut, *depth of field*, *bloom*, dan grain ringan.
- Ciri khas utama: benturan gerak lambat (*slow-motion impact*), percikan efek, dan overlay gelombang gaya merah (*red force ripple*) di momen klimaks.

## Palet & tipografi

- **Palet:** Langit studio biru cerah, material 3D kartun bersih, aksen merah terang untuk gelombang gaya/bahaya.
- **Tipografi:** Caption 1–3 kata yang tegas dan sinkron dengan voiceover.

## Gerak & transisi

- *Quick whip cuts* antar-angle, diikuti *slow-motion* dramatis tepat saat benturan/eksperimen terjadi.

## Engine & adaptasi `animasi-2d`

- Engine berada di `vendor/claude-animation-skills/skills/zach-d-films/engine/` (memerlukan **Playwright Chromium**, **Three.js**, & **FFmpeg**).
- **Wajib adaptasi Bahasa Indonesia:** Gunakan **Edge TTS** (`id-ID-ArdiNeural`) + **Whisper** untuk voiceover & timing caption Bahasa Indonesia sebagai pengganti Kokoro/Parakeet.

## Kapan digunakan (DO)

- Eksperimen "what if", simulasi fisika/sejarah/tubuh manusia, atau pertanyaan "bisakah X menahan Y?".

## Hal yang dihindari (DON'T)

- Adegan tanpa *payoff* visual yang jelas atau caption panjang yang menutupi titik benturan.
