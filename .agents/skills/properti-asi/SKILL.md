---
name: properti-asi
description: >-
  Aktifkan konteks project Properti ASI (projects/properti/ASI) untuk riset, penulisan naskah, produksi video/gambar/carousel
  promosi developer properti ASI, atau analisa performa. Gunakan saat user memanggil /properti-asi.
---

# Project Context — Properti ASI (`/properti-asi`)

Project ini dikunci ke direktori `projects/properti/ASI`.
Fokus utama: Promosi developer properti ASI.

## Langkah Wajib Sebelum Eksekusi

1. Baca dokumen identitas & aturan project:
   - `projects/properti/ASI/brief.md`
   - `projects/properti/ASI/style.md` (header & katalog style project)
   - `projects/properti/ASI/learnings.md` (patuhi pola `proven`, hindari pola `avoid`)
   - Cek `projects/properti/ASI/preferensi/` bila perlu acuan visual.
2. **Pemilihan Style Spesifik:**
   - Periksa tabel **Katalog Style** di `projects/properti/ASI/style.md`.
   - Jika style spesifik dipilih atau tersedia, **wajib buka file detail `projects/properti/ASI/styles/style-<nama>.md`** yang tertaut dari `style.md`.
3. **Jalankan SOP Sub-Agent Sesuai Tugas:**
   - Riset / naskah -> ikuti `agents/writer.md`
   - Produksi video / gambar / carousel -> ikuti `agents/editor.md` (patuhi Tool Routing Matrix)
   - Evaluasi / analisa performa -> ikuti `agents/analyst.md`
4. **Isolasi Project:**
   - Jangan pernah mencampur branding, harga, lokasi, CTA, atau aset dengan `properti-sip` atau `properti-sipar`.
   - Simpan output akhir di `projects/properti/ASI/output/` dengan format `YYYYMMDD_<no-urut>_<slug-judul>.<ext>` (contoh: `20261216_01_judul-konten.mp4`).
