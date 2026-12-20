# Style Header — Animasi 2D

Dokumen ini adalah **header / indeks utama** untuk seluruh style di project `animasi-2d`.
Aturan dasar di bawah berlaku untuk semua video. Untuk panduan visual, warna, tipografi, gerak, dan teknis yang lebih detail, panggil file `styles/style-<nama>.md` yang terdaftar pada katalog di bawah.

## Aturan Dasar (Berlaku untuk Semua Style)

- **Rasio & Resolusi:** 9:16 (1080x1920), 30fps
- **Durasi Target:** 25–45 detik (sweet spot completion rate TikTok; maksimal 60 detik khusus storytelling/kisah islami yang butuh klimaks)
- **Gaya Visual Umum:** Animasi 2D clean & ekspresif, transisi dinamis (HyperFrames), kontras tinggi agar mudah dibaca di layar HP. Jangan mencampur bahasa visual dari beberapa style dalam satu video tanpa alasan cerita yang jelas.
- **Palet Default (jika style detail tidak menentukan palet khusus):**
  - Primary: `#111827` (Dark Slate — background utama agar objek & teks menonjol)
  - Secondary: `#F9FAFB` (Off-White — teks utama & elemen bersih)
  - Accent: `#F59E0B` (Amber Gold — highlight kata kunci/kisah/fun fact) & `#38BDF8` (Sky Blue — aksen alternatif untuk info/gym)
- **Tipografi / Caption (Whisper):** Font bold sans-serif (Montserrat / Poppins ExtraBold), outline hitam tipis + drop shadow, highlight warna accent per kata aktif, posisi tengah-bawah (di atas zona aman UI TikTok)
- **Voiceover (Edge TTS):**
  - Voice ID: `id-ID-ArdiNeural`
  - Rate / Pitch: `+5%` hingga `+10%`, `default` pitch (khusus kisah islami gunakan `default` atau `+3%` agar lebih hangat & khidmat)
- **Pacing & Hook:** Hook kuat di 0–3 detik pertama (langsung masuk konflik, pertanyaan tajam, atau fakta mengejutkan); perubahan visual / pattern interrupt tiap 2–3 detik; bahasa santai, lugas, dan conversational (khusus kisah islami tetap hangat & sopan)
- **Hal yang Dihindari:**
  - Intro basa-basi ("Halo guys", "Di video kali ini kita akan membahas...")
  - Visual statis lebih dari 3–4 detik tanpa gerak/transisi
  - Teks layar terlalu padat (maks. 3–5 kata per baris caption)
  - Gaya bahasa kaku, menggurui, atau terasa seperti membacakan artikel

## Katalog Style (Detail per Style)

| Nama Style | File Detail | Cocok Untuk | Video Acuan |
|---|---|---|---|
| **Panel Komik** | [`styles/style-panel-komik.md`](styles/style-panel-komik.md) | Storytelling ringan, humor, kejadian sehari-hari, perbandingan/diagram dalam panel | `preferensi/komik style.mp4` |
| **Catatan Sketsa** | [`styles/style-catatan-sketsa.md`](styles/style-catatan-sketsa.md) | Fun fact, edukasi singkat, urutan waktu, istilah, atau penjelasan bertahap seperti buku catatan | `preferensi/notes style.mp4` |
| **Sinema Spektakuler** | [`styles/style-sinema-spektakuler.md`](styles/style-sinema-spektakuler.md) | Fakta berskala besar, suasana dramatis, fenomena alam, luar angkasa, atau pembuka imersif | `preferensi/sinematik.mp4` |
| **Stempel Mitos** | [`styles/style-stempel-mitos.md`](styles/style-stempel-mitos.md) | Format mitos vs fakta, uji klaim populer, cerita pendek dengan koreksi/kesimpulan tegas | `preferensi/stempel-mitos.mp4` |
| **Anthropic** | [`styles/style-anthropic.md`](styles/style-anthropic.md) | Refleksi besar, kisah perjalanan peradaban/sejarah dengan *locked horizon* | `vendor/claude-animation-skills/skills/anthropic/` |
| **Breakdown** | [`styles/style-breakdown.md`](styles/style-breakdown.md) | *Exploded-view* 3D perangkat/benda lapis demi lapis berlabel | `vendor/claude-animation-skills/skills/breakdown/` |
| **Dan Koe** | [`styles/style-dan-koe.md`](styles/style-dan-koe.md) | *Line art* hitam-putih minimalis: self-improvement, kebiasaan, *compounding* | `vendor/claude-animation-skills/skills/dan-koe/` |
| **Graph** | [`styles/style-graph.md`](styles/style-graph.md) | Grafik garis minimalis + angka besar *count-up* untuk hook statistik/tren | `vendor/claude-animation-skills/skills/graph/` |
| **Kurzgesagt** | [`styles/style-kurzgesagt.md`](styles/style-kurzgesagt.md) | Explainer sains/antariksa *flat-vector* dengan planet & tag label cerah | `vendor/claude-animation-skills/skills/kurzgesagt/` |
| **Low-Poly** | [`styles/style-low-poly.md`](styles/style-low-poly.md) | Cerita emosional/nostalgia 3D retro ala PS1/N64 | `vendor/claude-animation-skills/skills/low-poly/` |
| **Map Route** | [`styles/style-map-route.md`](styles/style-map-route.md) | Peta kota 3D dengan rute otomatis, pin jatuh, & kartu jarak/ETA | `vendor/claude-animation-skills/skills/map-route/` |
| **Minecraft** | [`styles/style-minecraft.md`](styles/style-minecraft.md) | Bangunan *voxel* tersusun blok demi blok untuk analogi proses bertahap | `vendor/claude-animation-skills/skills/minecraft/` |
| **Minimalistic Graphics** | [`styles/style-minimalistic-graphics.md`](styles/style-minimalistic-graphics.md) | Tangga garis tipis + titik putih untuk motivasi tenang & progres bertahap | `vendor/claude-animation-skills/skills/minimalistic-graphics/` |
| **PS2** | [`styles/style-ps2.md`](styles/style-ps2.md) | Adegan komedi/aksi ala game open-world PS2 lengkap dengan HUD & `MISSION PASSED` | `vendor/claude-animation-skills/skills/ps2/` |
| **Roblox** | [`styles/style-roblox.md`](styles/style-roblox.md) | Cerita dunia game *blocky* ceria dengan humor visual & caption 1 kata | `vendor/claude-animation-skills/skills/roblox/` |
| **Sims** | [`styles/style-sims.md`](styles/style-sims.md) | Komedi keseharian ala game simulasi 2004 (*cut-away* rumah, kristal, *need bars*) | `vendor/claude-animation-skills/skills/sims/` |
| **Stick Figure** | [`styles/style-stick-figure.md`](styles/style-stick-figure.md) | Explainer kartun stickman penuh (30–45 dtk) dengan transisi cepat & komedi | `vendor/claude-animation-skills/skills/stick-figure/` |
| **Vox** | [`styles/style-vox.md`](styles/style-vox.md) | Explainer kolase kertas editorial (*pop-up* peta, benang merah, sorot stabilo) | `vendor/claude-animation-skills/skills/vox/` |
| **Zach 3D Films** | [`styles/style-zach-3d-films.md`](styles/style-zach-3d-films.md) | Explainer 3D kartun "what if" / simulasi fisika dengan *slow-motion impact* | `vendor/claude-animation-skills/skills/zach-d-films/` |
| **Shadow Puppet** | [`styles/style-shadow-puppet.md`](styles/style-shadow-puppet.md) | Teater bayangan kulit tembus cahaya berlampu hangat untuk kisah Islami, hikmah, & storytelling malam | `vendor/lemo-opuscar/styles/shadow-puppet/` |
| **Watercolor** | [`styles/style-watercolor.md`](styles/style-watercolor.md) | Jurnal cat air yang melukis sendiri untuk storytelling lembut, kisah Islami, & fun fact alam | `vendor/lemo-opuscar/styles/watercolor/` |
| **Ink Wash** | [`styles/style-ink-wash.md`](styles/style-ink-wash.md) | Lukisan tinta *sumi-e* monokrom + stempel vermilion untuk kisah filosofis & refleksi puitis | `vendor/lemo-opuscar/styles/ink-wash/` |
| **Chalkboard** | [`styles/style-chalkboard.md`](styles/style-chalkboard.md) | Papan tulis hijau kapur: tulis mitos → hapus → tulis fakta (tutorial gym & edukasi cepat) | `vendor/lemo-opuscar/styles/chalkboard/` |
| **Blueprint** | [`styles/style-blueprint.md`](styles/style-blueprint.md) | Gambar teknik *cyanotype* biru-putih untuk biomekanika gym, cara kerja benda, & sains | `vendor/lemo-opuscar/styles/blueprint/` |
| **Red Paper-cut** | [`styles/style-papercut-red.md`](styles/style-papercut-red.md) | Guntingan kertas folk merah berlapis untuk storytelling budaya, sejarah, & asal-usul unik | `vendor/lemo-opuscar/styles/papercut-red/` |

## Cara Memanggil Style

1. Sebutkan nama style pada brief/prompt produksi (misal: `style: Sinema Spektakuler`).
2. Jika tidak disebutkan, pilih satu style di tabel **Katalog Style** yang paling cocok dengan tujuan & emosi cerita:
   - **Panel Komik** -> ekspresif dan playful
   - **Catatan Sketsa** -> akrab dan menjelaskan
   - **Sinema Spektakuler** -> megah dan dramatis
   - **Stempel Mitos** -> investigatif dan konklusif
3. Agent **wajib** membaca aturan dasar di file ini **dan** membuka file detail `styles/style-<nama>.md` terkait sebelum menulis naskah atau memproduksi visual.
4. Untuk menambah style baru, buat file `styles/style-<nama>.md` lalu daftarkan barisnya pada tabel **Katalog Style** di atas.
