---
name: properti-sip
description: >-
  Aktifkan konteks project Properti SIP (projects/properti/SIP) untuk riset, penulisan naskah, produksi video/gambar/carousel
  promosi developer properti SIP, atau analisa performa. Gunakan saat user memanggil /properti-sip.
---

# Project Context — Properti SIP (`/properti-sip`)

Project ini dikunci ke direktori `projects/properti/SIP`.
Fokus utama: Promosi developer properti SIP.

## Langkah Wajib Sebelum Eksekusi

1. Baca dokumen identitas & aturan project:
   - `projects/properti/SIP/brief.md`
   - `projects/properti/SIP/style.md` (header & katalog style project)
   - `projects/properti/SIP/learnings.md` (patuhi pola `proven`, hindari pola `avoid`)
   - Cek `projects/properti/SIP/preferensi/` bila perlu acuan visual.
2. **Pemilihan Style Spesifik:**
   - Periksa tabel **Katalog Style** di `projects/properti/SIP/style.md`.
   - Jika style spesifik dipilih atau tersedia, **wajib buka file detail `projects/properti/SIP/styles/style-<nama>.md`** yang tertaut dari `style.md`.
3. **Jalankan SOP Sub-Agent Sesuai Tugas:**
   - Riset / naskah -> ikuti `agents/writer.md`
   - Produksi video / gambar / carousel -> ikuti `agents/editor.md` (patuhi Tool Routing Matrix)
   - Evaluasi / analisa performa -> ikuti `agents/analyst.md`
4. **Isolasi Project:**
   - Jangan pernah mencampur branding, harga, lokasi, CTA, atau aset dengan `properti-asi` atau `properti-sipar`.
   - Simpan output akhir di `projects/properti/SIP/output/` dengan format `YYYYMMDD_<no-urut>_<slug-judul>.<ext>` (contoh: `20261216_01_judul-konten.mp4`).
