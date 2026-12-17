# Style Detail — Graph

- **Project:** `animasi-2d`
- **Nama style:** `Graph`
- **Sumber engine:** `vendor/claude-animation-skills/skills/graph/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Grafik garis minimalis dengan satu garis mulus yang menggambar dirinya sendiri (hitam di atas putih atau putih di atas hitam).
- Satu angka besar ikut menghitung naik (*count-up*) mengikuti ujung garis hingga mendarat di nilai akhir.

## Palet & tipografi

- **Palet:** Monokrom kontras tinggi (hitam/putih) dengan titik fokus pada ujung kurva.
- **Tipografi:** Label polos di atas angka besar yang mudah terbaca dalam sekali lirik di layar HP.

## Gerak & transisi

- Kurva bergerak progresif dengan akselerasi/deselerasi yang terasa dramatis saat mendekati angka puncak.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/graph/SKILL.md` (`build.py` + `template.html` → GSAP + HyperFrames → `mp4`).
- Padukan sebagai segmen data/hook atau video statistik penuh bersama voiceover **Edge TTS** & caption **Whisper**.

## Kapan digunakan (DO)

- Hook berbasis statistik, pertumbuhan angka ("0 ke 100 ribu"), perbandingan tren, atau pembuktian data singkat.

## Hal yang dihindari (DON'T)

- Memasukkan banyak garis/sumbu rumit seperti laporan spreadsheet.
