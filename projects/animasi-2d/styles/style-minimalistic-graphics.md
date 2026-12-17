# Style Detail — Minimalistic Graphics

- **Project:** `animasi-2d`
- **Nama style:** `Minimalistic Graphics`
- **Sumber engine:** `vendor/claude-animation-skills/skills/minimalistic-graphics/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Grafis garis tipis (*hairline*) hitam-putih minimalis: anak tangga tipis muncul satu per satu, satu titik putih melompat menaiki tangga, lalu di puncak muncul orbit, cincin, dan percikan cahaya.

## Palet & tipografi

- **Palet:** Hitam pekat dan putih bersih dengan garis sangat tipis.
- **Tipografi:** Satu baris teks huruf kecil (*lowercase*) yang tenang di bagian atas, lalu berganti ke baris kedua saat titik mencapai puncak.

## Gerak & transisi

- Tangga naik berurutan dengan gerakan titik yang memantul ringan dan fokus di puncak (*orbit*).

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/minimalistic-graphics/SKILL.md` (`build.py` + `template.html` → GSAP + HyperFrames → `mp4`).
- Gunakan **Edge TTS** + **Whisper** untuk narasi Bahasa Indonesia jika diperlukan, atau pertahankan teks singkat 2–5 kata per fase.

## Kapan digunakan (DO)

- Konten motivasi tenang, progres harian ("langkah kecil terasa sepele sampai kamu menoleh ke belakang"), atau edukasi konsep bertahap.

## Hal yang dihindari (DON'T)

- Menumpuk banyak teks atau efek warna ramai yang menghilangkan kesederhanaannya.
