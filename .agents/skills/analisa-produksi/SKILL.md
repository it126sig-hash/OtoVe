---
name: analisa-produksi
description: >-
  Analisa gambar atau video dari folder preferensi/, raw/, atau lampiran chat, lalu tulis ulang
  naskahnya sesuai brief/style/learnings project dan lanjut produksi hingga upload ke Cloudflare R2.
  Gunakan saat user memanggil /analisa-produksi atau meminta menganalisa referensi/lampiran untuk ditulis ulang dan diproduksi.
---

# Command Orchestrator — `/analisa-produksi` (Analisa -> Tulis Ulang -> Produksi)

Gunakan prosedur ini saat user memanggil `/analisa-produksi` atau meminta menganalisa gambar/video (dari `preferensi/`, `raw/`, atau lampiran chat) lalu menulis ulang naskah dan memproduksinya sesuai identitas project.

## Informasi yang Diperlukan

Ambil dari prompt user jika sudah disebutkan; jika belum ada, tanyakan secara ringkas dalam satu pertanyaan:
1. **Project target (`<project_slug>`)** — lihat tabel **Daftar Project** di `AGENTS.md` (misal: `animasi-2d`, `personal`, `affiliate-tiktok-shopee`, `properti-asi`).
2. **Sumber media** — file di `projects/<project>/preferensi/`, `projects/<project>/raw/`, atau gambar/video yang dilampirkan langsung di chat.
3. **Opsional:** nama style dari **Katalog Style** `style.md` (jika tidak disebut, pilih yang paling cocok) dan apakah mau **review naskah dulu** sebelum render atau **langsung produksi**.

## Alur Eksekusi (4 Tahap)

### Tahap 1 — Konteks project & cek duplikasi database
1. Baca `projects/<project>/brief.md`, `projects/<project>/style.md`, file detail `projects/<project>/styles/style-<nama>.md` yang relevan, dan `projects/<project>/learnings.md` (utamakan pola `proven`, **hindari** pola `avoid`).
2. Cek `content_items` di Supabase (`node shared/supabase/cli.mjs list <project_slug>`) agar topik tidak dobel; jika mengangkat ulang/repost topik yang sama, pastikan jaraknya **> 30 hari**.

### Tahap 2 — Analisa media sumber (gambar / video)
- **Jika Gambar (`.png`, `.jpg`, `.jpeg`, `.webp`):**
  - Buka langsung dengan `read_file`.
  - Bedah: hook visual, pesan inti, struktur copy/slide, CTA, komposisi/hierarki teks, dan faktor yang membuatnya menarik perhatian.
- **Jika Video (`.mp4`, `.mov`, `.webm`):**
  - Cek metadata teknis via `ffprobe` (resolusi, FPS, durasi).
  - Ekstrak 4–6 keyframe representatif via `ffmpeg` ke folder temporary/scratch (hapus setelah selesai) lalu analisa visualnya dengan `read_file`. Jika ada dialog/VO penting, transkrip dengan Whisper (atau baca audio/subtitle yang tersedia).
  - Bedah: hook 0–3 detik pertama, alur cerita/argumen, pacing/ritme potongan, teks layar/caption, transisi, dan CTA.

### Tahap 3 — Tulis ulang naskah (`agents/writer.md`)
1. Adaptasi & tulis ulang total agar 100% orisinal, selaras dengan audiens, USP/produk, dan CTA di `brief.md` (jangan copy-paste mentah dari referensi).
2. Susun output lengkap:
   - **Judul konten**
   - **Hook** (0–3 detik pertama / slide 1)
   - **Scene / Slide breakdown** (visual cue + teks layar + narasi/VO)
   - **CTA** sesuai `brief.md`
   - **Caption & hashtags** (bahasa santai, sangat baiting, minim emoji maks. 0–1)
   - **Rekomendasi waktu post terbaik (WIB)**
   - **Pattern tag** untuk evaluasi `analyst`
3. Catat ke Supabase lewat `shared/supabase/cli.mjs`:
   - `idea-add` -> `mark-rewritten` (simpan `script` & `caption`).
4. Jika user tidak meminta langsung render tanpa jeda, tampilkan ringkasan hasil analisa + naskah singkat agar user bisa menyetujui atau revisi sebelum masuk Tahap 4. Jika user sudah meminta langsung produksi penuh, lanjut ke Tahap 4.

### Tahap 4 — Produksi & upload ke Cloudflare R2 (`agents/editor.md`)
1. Produksi media mengikuti **Tool Routing Matrix** di `agents/editor.md` dan aturan visual di `style.md` + `styles/style-<nama>.md` (gunakan bahan dari `raw/` bila relevan).
2. Simpan hasil akhir di `projects/<project>/output/` dengan format nama wajib:
   `YYYYMMDD_<no-urut>_<slug-judul>.<ext>` (nomor urut 2 digit per tanggal di project tersebut, misal `20261216_01_judul-konten.mp4`).
3. Jalankan:
   ```powershell
   node shared/supabase/cli.mjs mark-generated <content_id> <file_or_dir_path> --caption "..." --hashtags "tag1,tag2" --schedule "YYYY-MM-DDTHH:MM:00+07:00"
   ```
   agar file otomatis ter-upload ke **Cloudflare R2** (retensi 7 hari) dan siap preview/download dari **Dashboard Cloudflare Pages** di HP.
4. Serahkan laporan ringkas ke user:
   - Path file lokal & URL Cloudflare R2
   - Judul, Caption & Hashtags final
   - Rekomendasi waktu post (WIB) & status di Supabase
