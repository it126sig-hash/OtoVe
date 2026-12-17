# Style Detail — Sims

- **Project:** `animasi-2d`
- **Nama style:** `Sims`
- **Sumber engine:** `vendor/claude-animation-skills/skills/sims/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Adegan game simulasi hidup tahun 2004 dilihat dari atas dengan dinding rumah terpotong (*cut-away*), wallpaper bergaris, karakter bergaya kaku dengan pakaian bercat, dan kristal melayang di atas kepala (berubah dari hijau ke merah saat kacau).
- Dilengkapi UI bar kebutuhan (*need bars*) biru mengkilap dan jendela pesan game biru (*pop-up*) di momen akhir.

## Palet & tipografi

- **Palet:** Interior rumah hangat/retro + UI biru mengkilap + kristal hijau/merah.
- **Tipografi:** Gaya UI PC tahun 2000-an pada kotak pesan game (`Keahlian Baru: ...`).

## Gerak & transisi

- Sudut pandang isometrik/atas stabil dengan aksi karakter di dalam ruangan, indikator kebutuhan turun drastis saat terjadi kekacauan.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi & langkah build di `vendor/claude-animation-skills/skills/sims/SKILL.md` (`build.py` + `template.html` → Three.js + HyperFrames → `mp4`).
- Terjemahkan pesan UI & *need bars* ke Bahasa Indonesia, lalu padukan dengan **Edge TTS** + **Whisper**.

## Kapan digunakan (DO)

- Cerita komedi kehidupan sehari-hari ("hidupku kalau jadi game simulasi"), kejadian gagal konyol di rumah/kantor.

## Hal yang dihindari (DON'T)

- Menutupi kristal di atas kepala karakter dengan UI/caption.
