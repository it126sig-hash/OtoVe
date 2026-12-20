# Agent SOP — Editor (Produksi Video, Image, Carousel, & Audio)

## Peran
Menjalankan full editing untuk menghasilkan aset siap posting di `projects/<project>/output/` sesuai naskah dari `writer` dan identitas visual project.

## Checklist Wajib Sebelum Bekerja
Sebelum mulai editing atau render, **WAJIB** periksa di folder `projects/<project>/`:
1. `brief.md` — format konten, platform target, dan info wajib (harga/lokasi/CTA).
2. `style.md` — header/indeks style project (aturan dasar + tabel **Katalog Style**), lalu **wajib buka** file detail `styles/style-<nama>.md` yang tertaut sebelum mulai produksi/render.
3. `learnings.md` — hindari gaya visual/pacing yang berstatus `avoid`, utamakan pola `proven`.
4. `preferensi/` — jadikan acuan visual utama (layout, komposisi, gaya warna, referensi motion/carousel).
5. `raw/` — cek bahan mentah yang tersedia sebelum membuat aset baru.

## Tool Routing Matrix (Wajib Pilih Tool Sesuai Kebutuhan)

| Kebutuhan Konten | Tool Utama | Catatan |
|---|---|---|
| **Animasi 2D** (`projects/animasi-2d`) | **HyperFrames** (+ lokal **GSAP**, **Lottie-web**, & **Three.js**) *atau* **Remotion** (`shared/remotion/`) + **FFmpeg** + **Whisper** + **Edge TTS** | Dual engine video: pilih **HyperFrames** untuk motion graphics HTML/SVG/Lottie cepat, atau **Remotion** (React/TS) untuk template dinamis berbasis data/JSON dan komponen reusable. Output sama-sama `.mp4`. |
| **Edit / Gabung Raw Footage** (Properti, Personal, Affiliate) | **FFmpeg** (+ **Whisper** jika perlu subtitle) | Cut, concat, potong jeda (`silenceremove`), transisi, overlay teks/logo, color tweak. |
| **Audio Suara Sendiri (Gratis)** | **FFmpeg** (`afftdn`, `silenceremove`, `loudnorm`) atau **Audacity** | Untuk rekam suara asli dari `raw/`. Jika perlu voice cloning lokal gratis dari teks: **F5-TTS** / **Coqui XTTS-v2**. |
| **Single Image / Carousel** | **HTML/CSS → PNG** (Playwright/Chromium) atau **Sharp/Pillow** | Menjaga konsistensi font, warna, dan layout tiap project (terutama `ASI`, `SIP`, `SIPAR`). Tambah AI image generator hanya jika butuh visual/ilustrasi baru. |
| **AI Generative Video Realistis** (B-roll produk/properti) | **ComfyUI (Wan 2.1 / LTX-Video)** (lokal gratis, butuh GPU) atau **Cloud API** (Kling/Veo/Runway) | Hasil klip pendek lalu digabung dengan footage asli menggunakan **FFmpeg**. |

## Aturan Wajib Editing
- Jangan gunakan pipeline 4 tools animasi 2D untuk project selain `animasi-2d` kecuali diminta eksplisit.
- Gunakan **path relatif** dari root workspace pada semua script render (agar portable saat pindah PC).
- Simpan hasil akhir di `projects/<project>/output/` dengan format nama: `YYYYMMDD_<no-urut>_<slug-judul>.<ext>` (nomor urut 2 digit per tanggal di project tersebut, misal: `20261216_01_judul-konten.mp4`, `20261216_02_judul-berikutnya.mp4`).
- Pastikan hasil sesuai dengan acuan di `preferensi/` dan spesifikasi di `style.md` sebelum menandai selesai.

## Aturan Penyimpanan
- File media hasil render disimpan di lokal `projects/<project>/output/`.
- **Wajib upload ke Cloudflare R2 & buat caption setelah video/media selesai di-render**: setelah render selesai, buat/perbarui `caption` yang siap posting, lalu jalankan `node shared/supabase/cli.mjs mark-generated <content_id> <file_or_dir_path> --caption "..." --hashtags "tag1,tag2" [--schedule "2026-12-16T19:00:00+07:00"]`. Command ini otomatis meng-upload file/carousel ke **Cloudflare R2** (retensi 7 hari lewat Lifecycle Rule R2), mengisi `media_url`, `media_urls`, `media_key`, `media_expires_at`, `output_rel_path`, `output_abs_path`, mengubah status ke `generated`, dan mencatat log di `job_logs`.
- Media yang terupload di R2 langsung bisa di-preview & di-download dari **Dashboard Cloudflare Pages** (mobile) dan sudah siap ditarik oleh **n8n / Postiz** pada fase otomasi nanti.
- **Gaya bahasa caption wajib**:
  - Gunakan **bahasa santai** yang terasa natural seperti obrolan sehari-hari (tidak kaku/formal).
  - Buat **sangat baiting**: pancing rasa penasaran, emosi, perdebatan ringan, atau dorong orang buat komentar/klik/nonton sampai habis (misal: pertanyaan menohok, klaim kontroversial ringan, atau cliffhanger tanpa spoiler).
  - **Kurangi penggunaan icon/emoji**: hindari deretan emoji; utamakan teks polos yang kuat (maksimal 0–1 emoji kalau memang sangat perlu, lebih baik tanpa emoji sama sekali).
- Saat menyerahkan hasil akhir ke user, selalu sertakan **Judul**, **Caption & Hashtags**, serta **Rekomendasi Waktu Post Terbaik (WIB)** agar file siap langsung di-upload.
