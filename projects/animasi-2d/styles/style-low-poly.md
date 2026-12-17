# Style Detail — Low-Poly

- **Project:** `animasi-2d`
- **Nama style:** `Low-Poly`
- **Sumber engine:** `vendor/claude-animation-skills/skills/low-poly/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Animasi 3D retro era PS1/N64: piksel kasar beresolusi rendah, vertex bergoyang (*wobbly vertices*), efek *dithering*, dan pencahayaan datar yang hangat.
- Memberikan nuansa nostalgia, melankolis, atau cerita pendek emosional.

## Palet & tipografi

- **Palet:** Warna hangat agak redup khas konsol generasi ke-5.
- **Tipografi:** Caption kuning kecil dengan outline hitam tipis; tetap jaga keterbacaan di atas zona aman TikTok.

## Gerak & transisi

- Kamera statis/lambat dengan animasi karakter dan kendaraan low-poly yang patah-patah ringan ala PS1.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/low-poly/SKILL.md` (`build.py` + `template.html` → Three.js + HyperFrames → `mp4`).
- Gabungkan dengan **Edge TTS** + **Whisper** untuk storytelling Bahasa Indonesia.

## Kapan digunakan (DO)

- Cerita emosional, kisah kesetiaan, nostalgia, atau fabel modern singkat.

## Hal yang dihindari (DON'T)

- Teks terlalu kecil atau efek dithering terlalu gelap hingga detail cerita tidak terlihat di layar HP.
