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

## Cara Memanggil Style

1. Sebutkan nama style pada brief/prompt produksi (misal: `style: Sinema Spektakuler`).
2. Jika tidak disebutkan, pilih satu style di tabel **Katalog Style** yang paling cocok dengan tujuan & emosi cerita:
   - **Panel Komik** -> ekspresif dan playful
   - **Catatan Sketsa** -> akrab dan menjelaskan
   - **Sinema Spektakuler** -> megah dan dramatis
   - **Stempel Mitos** -> investigatif dan konklusif
3. Agent **wajib** membaca aturan dasar di file ini **dan** membuka file detail `styles/style-<nama>.md` terkait sebelum menulis naskah atau memproduksi visual.
4. Untuk menambah style baru, buat file `styles/style-<nama>.md` lalu daftarkan barisnya pada tabel **Katalog Style** di atas.
