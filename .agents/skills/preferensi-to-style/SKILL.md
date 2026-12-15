---
name: preferensi-to-style
description: >-
  Analisa file acuan visual (gambar atau video) di folder projects/<project>/preferensi/
  dan ubah menjadi file style detail di projects/<project>/styles/style-<nama>.md
  serta mendaftarkannya otomatis ke tabel Katalog Style di projects/<project>/style.md.
  Gunakan saat user memanggil /preferensi-to-style atau meminta menyalin/mengubah referensi gambar/video menjadi style project.
---

# Command Orchestrator — `/preferensi-to-style` (Salin Preferensi Menjadi Style)

Gunakan prosedur ini saat user memanggil `/preferensi-to-style` atau meminta menganalisa gambar/video referensi di `preferensi/` untuk dijadikan dokumen style resmi sebuah project.

## Informasi yang Diperlukan

Ambil dari pesan user jika sudah disebutkan; jika belum ada, tanyakan secara ringkas dalam satu pertanyaan:
1. **Project target (`<project_slug>`)** — lihat tabel **Daftar Project** di `AGENTS.md` (misal: `animasi-2d`, `properti-asi`, `personal`).
2. **File referensi** di `projects/<project>/preferensi/` (jika tidak disebutkan, tampilkan daftar file yang ada di `projects/<project>/preferensi/` lalu konfirmasi mana yang mau dianalisa).
3. **Nama style** (opsional; jika tidak disebutkan, usulkan nama yang deskriptif sesuai visualnya, lalu buat slug file `style-<slug-nama>.md`).

## Langkah Eksekusi

1. **Baca Konteks Project**
   - Baca `projects/<project>/brief.md` dan `projects/<project>/style.md` untuk memahami aturan dasar project dan memastikan nama style belum ada di **Katalog Style**.
   - Cek isi folder `projects/<project>/preferensi/` untuk memastikan file referensi tersedia.

2. **Analisa Media Referensi (Gambar / Video)**
   - **Jika Gambar (`.png`, `.jpg`, `.jpeg`, `.webp`):**
     - Buka langsung dengan `read_file` untuk analisa visual menyeluruh.
     - Ekstrak: gaya visual & mood, komposisi/grid/margin, palet warna dominan + aksen (sertakan estimasi kode hex), tipografi & hierarki teks, elemen grafis/ikon/bingkai, serta zona aman UI platform.
   - **Jika Video (`.mp4`, `.mov`, `.webm`):**
     - Cek metadata teknis dengan `ffprobe` (resolusi, rasio, FPS, durasi).
     - Ekstrak 4–6 frame representatif (misal pada detik awal hook 0–2s, 25%, 50%, 75%, dan akhir) memakai `ffmpeg` ke folder temporary/scratch (di luar folder repo, atau hapus file sementara setelah selesai analisa).
     - Buka frame-frame tersebut dengan `read_file` (atau baca videonya langsung jika ukurannya ringan).
     - Ekstrak: gaya visual, palet warna (hex), gaya teks/subtitle & efek visual, pola gerak & transisi antar-scene, pacing/ritme potongan, serta gaya hook 0–3 detik pertama.

3. **Buat File Style Detail (`projects/<project>/styles/style-<slug-nama>.md`)**
   - Gunakan struktur standar berikut (ringkas, konkret, siap langsung dipakai `writer` dan `editor`):
     ```markdown
     # Style Detail — <Nama Style>

     - **Project:** `<project_slug>`
     - **Nama style:** `<Nama Style>`
     - **Media acuan:** `projects/<project>/preferensi/<nama-file>`
     - **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

     ## Ciri visual
     - ...

     ## Palet warna
     - **Utama:** ... (`#HEX`)
     - **Latar / Teks / Aksen:** ... (`#HEX`)

     ## Teks & efek
     - ...

     ## Layout & komposisi (untuk image/carousel) / Gerak & transisi (untuk video)
     - ...

     ## Kapan digunakan (DO)
     - ...

     ## Hal yang dihindari (DON'T)
     - ...
     ```

4. **Daftarkan ke `projects/<project>/style.md`**
   - Tambahkan baris baru ke tabel **Katalog Style** di `projects/<project>/style.md`:
     ```markdown
     | **<Nama Style>** | [`styles/style-<slug-nama>.md`](styles/style-<slug-nama>.md) | <Cocok untuk konten apa> | `preferensi/<nama-file>` |
     ```
   - Jangan mengubah aturan dasar di `style.md` tanpa persetujuan user.

5. **Laporkan Hasil ke User**
   - Tampilkan tautan ke `styles/style-<slug-nama>.md` dan `style.md`.
   - Berikan ringkasan singkat (ciri visual, palet warna, dan kapan dipakai) agar user bisa langsung koreksi jika ada detail yang ingin disesuaikan.
