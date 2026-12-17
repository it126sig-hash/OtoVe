# Style Detail — Anthropic

- **Project:** `animasi-2d`
- **Nama style:** `Anthropic`
- **Sumber engine:** `vendor/claude-animation-skills/skills/anthropic/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Film peluncuran yang tenang dengan konsep **locked horizon**: satu garis cakrawala melengkung tetap berada di posisi piksel yang sama sementara dunia di sekitarnya berganti (*hard-cut*).
- Karakter kecil (*traveller*) berjalan dengan kecepatan konstan melintasi berbagai latar (sabana, stepa malam, laut, gurun, es kutub, orbit Bumi, Bulan, Mars).
- Seluruh latar dibuat secara prosedural dengan shader yang tampak fotografis tanpa foto/footage eksternal.

## Palet & tipografi

- **Palet:** Mengikuti atmosfer alami tiap dunia (langit luas yang tenang, kontras hangat/dingin antar-dunia).
- **Tipografi:** Judul serif putih bersih yang menetap di atas garis cakrawala pada momen klimaks; caption Whisper tetap mengikuti aturan dasar `../style.md`.

## Gerak & transisi

- Pergerakan kamera sangat stabil; perubahan dunia terjadi lewat *hard-cut* presisi pada garis cakrawala yang terkunci.
- Ritme lambat-kontemplatif namun visual tetap berubah tiap 2–3 detik melalui pergantian dunia.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/anthropic/SKILL.md` (`build.py` + `template.html` → HyperFrames → `mp4`).
- Gunakan **Edge TTS** (`id-ID-ArdiNeural`) + **Whisper** untuk voiceover dan caption Bahasa Indonesia (jangan pakai audio/teks Inggris bawaan).

## Kapan digunakan (DO)

- Refleksi besar, kisah perjalanan sejarah/peradaban, tema inspiratif, atau narasi filosofis berskala luas.

## Hal yang dihindari (DON'T)

- Menggeser posisi garis cakrawala antar-cut.
- Menambahkan efek komik/stiker ramai yang merusak suasana tenang.
