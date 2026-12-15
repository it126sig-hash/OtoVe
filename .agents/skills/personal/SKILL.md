---
name: personal
description: >-
  Aktifkan konteks project Sosial Media Pribadi (projects/personal) untuk riset, penulisan naskah, produksi video/gambar
  TikTok personal, atau analisa performa. Gunakan saat user memanggil /personal.
---

# Project Context — Sosial Media Pribadi (`/personal`)

Project ini dikunci ke direktori `projects/personal`.
Fokus utama: Grow sosial media pribadi (TikTok — video & gambar).

## Langkah Wajib Sebelum Eksekusi

1. Baca dokumen identitas & aturan project:
   - `projects/personal/brief.md`
   - `projects/personal/style.md` (header & katalog style project)
   - `projects/personal/learnings.md` (patuhi pola `proven`, hindari pola `avoid`)
   - Cek `projects/personal/preferensi/` bila perlu acuan visual.
2. **Pemilihan Style Spesifik:**
   - Periksa tabel **Katalog Style** di `projects/personal/style.md`.
   - Jika style spesifik dipilih atau tersedia, **wajib buka file detail `projects/personal/styles/style-<nama>.md`** yang tertaut dari `style.md`.
3. **Jalankan SOP Sub-Agent Sesuai Tugas:**
   - Riset / naskah -> ikuti `agents/writer.md`
   - Produksi video / gambar / carousel / audio -> ikuti `agents/editor.md` (patuhi Tool Routing Matrix; jangan pakai pipeline animasi 2D kecuali diminta eksplisit)
   - Evaluasi / analisa performa -> ikuti `agents/analyst.md`
4. **Isolasi Project:**
   - Jangan mencampur gaya bahasa, CTA, branding, atau aset dari project lain.
   - Simpan output akhir di `projects/personal/output/` dengan format `YYYYMMDD_<no-urut>_<slug-judul>.<ext>` (contoh: `20261216_01_judul-konten.mp4`).
