---
name: properti-sipar
description: >-
  Aktifkan konteks project Properti SIPAR (projects/properti/SIPAR) untuk riset, penulisan naskah, produksi video/gambar/carousel
  promosi developer properti SIPAR, atau analisa performa. Gunakan saat user memanggil /properti-sipar.
---

# Project Context — Properti SIPAR (`/properti-sipar`)

Project ini dikunci ke direktori `projects/properti/SIPAR`.
Fokus utama: Promosi developer properti SIPAR.

## Langkah Wajib Sebelum Eksekusi

1. Baca dokumen identitas & aturan project:
   - `projects/properti/SIPAR/brief.md`
   - `projects/properti/SIPAR/style.md` (header & katalog style project)
   - `projects/properti/SIPAR/learnings.md` (patuhi pola `proven`, hindari pola `avoid`)
   - Cek `projects/properti/SIPAR/preferensi/` bila perlu acuan visual.
2. **Pemilihan Style Spesifik:**
   - Periksa tabel **Katalog Style** di `projects/properti/SIPAR/style.md`.
   - Jika style spesifik dipilih atau tersedia, **wajib buka file detail `projects/properti/SIPAR/styles/style-<nama>.md`** yang tertaut dari `style.md`.
3. **Jalankan SOP Sub-Agent Sesuai Tugas:**
   - Riset / naskah -> ikuti `agents/writer.md`
   - Produksi video / gambar / carousel -> ikuti `agents/editor.md` (patuhi Tool Routing Matrix)
   - Evaluasi / analisa performa -> ikuti `agents/analyst.md`
4. **Isolasi Project:**
   - Jangan pernah mencampur branding, harga, lokasi, CTA, atau aset dengan `properti-asi` atau `properti-sip`.
   - Simpan output akhir di `projects/properti/SIPAR/output/` dengan format `YYYYMMDD_<no-urut>_<slug-judul>.<ext>` (contoh: `20261216_01_judul-konten.mp4`).
