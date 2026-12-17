# Style Detail — Dan Koe

- **Project:** `animasi-2d`
- **Nama style:** `Dan Koe`
- **Sumber engine:** `vendor/claude-animation-skills/skills/dan-koe/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Seni garis hitam-putih minimalis (*black-and-white line art*) di atas latar hitam pekat.
- Satu titik putih tumbuh menjadi pohon garis tipis yang bercabang dua di setiap langkah, ujung-ujungnya menyala, diikuti cincin pulsa (*pulse ring*) dan percikan halus.

## Palet & tipografi

- **Palet:** Hitam pekat (`#000000`) dan putih bersih (`#FFFFFF`) dengan glow halus pada ujung cabang.
- **Tipografi:** Satu baris teks huruf kecil (*lowercase*) yang tenang, lalu berganti ke baris kedua pada momen *payoff*.

## Gerak & transisi

- Pertumbuhan garis kontinu (*branching*), pulsa cahaya saat cabang mencapai puncak, dan transisi teks yang halus.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/dan-koe/SKILL.md` (`build.py` + `template.html` → GSAP + HyperFrames → `mp4`).
- Gunakan **Edge TTS** + **Whisper** untuk narasi Bahasa Indonesia jika memakai voiceover, atau pertahankan teks singkat 2–5 kata per fase sesuai aturan `../style.md`.

## Kapan digunakan (DO)

- Konten self-improvement, kebiasaan (*habits*), efek majemuk (*compounding*), keputusan hidup, dan refleksi singkat.

## Hal yang dihindari (DON'T)

- Menambah warna-warni mencolok atau teks panjang yang merusak kesan kontemplatif.
