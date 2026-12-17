# Style Detail — Kurzgesagt

- **Project:** `animasi-2d`
- **Nama style:** `Kurzgesagt`
- **Sumber engine:** `vendor/claude-animation-skills/skills/kurzgesagt/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Explainer vektor datar (*flat-vector*) bertema sains & luar angkasa: latar angkasa biru-ungu gelap dengan bintang berkelip.
- Planet datar dengan pencahayaan satu sisi (sabit gelap + halo cahaya lembut), tag label membulat berwarna cerah, dan caption putih di bagian bawah.

## Palet & tipografi

- **Palet:** Biru-ungu angkasa gelap, warna planet cerah bersaturasi tinggi, serta pill/tag label berwarna kontras.
- **Tipografi:** Sans-serif bersih dan bulat; pill tag muncul di momen *payoff* (maksimal ~18 karakter agar muat satu baris).

## Gerak & transisi

- Objek/planet masuk bergantian dari samping disertai label; tag kesimpulan muncul (*pop*) di akhir.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/kurzgesagt/SKILL.md` (`build.py` + `template.html` → GSAP + HyperFrames → `mp4`).
- Gunakan **Edge TTS** (`id-ID-ArdiNeural`) + **Whisper** untuk narasi sains/edukasi Bahasa Indonesia.

## Kapan digunakan (DO)

- Fun fact sains, perbandingan skala (antariksa, alam, tubuh manusia), dan pertanyaan "apakah mungkin...?".

## Hal yang dihindari (DON'T)

- Label kepanjangan hingga menutupi objek atau keluar dari zona aman 9:16.
