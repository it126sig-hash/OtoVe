---
name: animasi-2d
description: >-
  Aktifkan konteks project Animasi 2D (projects/animasi-2d) untuk riset, penulisan naskah, produksi video animasi 2D
  (HyperFrames, FFmpeg, Whisper, Edge TTS), atau analisa performa. Gunakan saat user memanggil /animasi-2d.
---

# Project Context — Animasi 2D (`/animasi-2d`)

Project ini dikunci ke direktori `projects/animasi-2d`.
Fokus utama: Akun animasi 2D (video engine: HyperFrames, FFmpeg, Whisper, Edge TTS).

## Langkah Wajib Sebelum Eksekusi

1. Baca dokumen identitas & aturan project:
   - `projects/animasi-2d/brief.md`
   - `projects/animasi-2d/style.md` (header & katalog style project)
   - `projects/animasi-2d/learnings.md` (patuhi pola `proven`, hindari pola `avoid`)
   - Cek `projects/animasi-2d/preferensi/` bila perlu acuan video/aset referensi.
2. **Pemilihan Style Spesifik:**
   - Periksa tabel **Katalog Style** di `projects/animasi-2d/style.md` (`Panel Komik`, `Catatan Sketsa`, `Sinema Spektakuler`, `Stempel Mitos`).
   - **Wajib buka file detail `projects/animasi-2d/styles/style-<nama>.md`** yang tertaut dari `style.md` sesuai style yang dipilih user atau yang paling cocok dengan topik.
3. **Jalankan SOP Sub-Agent Sesuai Tugas:**
   - Riset / naskah -> ikuti `agents/writer.md`
   - Produksi animasi 2D -> ikuti `agents/editor.md` (pipeline HyperFrames + GSAP/Lottie-web + FFmpeg + Whisper + Edge TTS)
   - Evaluasi / analisa performa -> ikuti `agents/analyst.md`
4. **Isolasi Project:**
   - Jangan mencampur gaya bahasa, CTA, branding, atau aset dari project lain.
   - Simpan output akhir di `projects/animasi-2d/output/` dengan format `YYYYMMDD_<no-urut>_<slug-judul>.<ext>` (contoh: `20261216_01_judul-konten.mp4`).
