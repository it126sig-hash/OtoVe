---
name: affiliate-tiktok-shopee
description: >-
  Aktifkan konteks project Affiliate TikTok & Shopee (projects/affiliate-tiktok-shopee) untuk riset produk,
  penulisan naskah, produksi video/carousel affiliate, atau analisa performa. Gunakan saat user memanggil /affiliate-tiktok-shopee.
---

# Project Context — Affiliate TikTok & Shopee (`/affiliate-tiktok-shopee`)

Project ini dikunci ke direktori `projects/affiliate-tiktok-shopee`.
Fokus utama: Otomasi konten affiliate TikTok & Shopee (video & gambar).

## Langkah Wajib Sebelum Eksekusi

1. Baca dokumen identitas & aturan project:
   - `projects/affiliate-tiktok-shopee/brief.md`
   - `projects/affiliate-tiktok-shopee/style.md` (header & katalog style project)
   - `projects/affiliate-tiktok-shopee/learnings.md` (patuhi pola `proven`, hindari pola `avoid`)
   - Cek `projects/affiliate-tiktok-shopee/preferensi/` bila perlu acuan visual.
2. **Pemilihan Style Spesifik:**
   - Periksa tabel **Katalog Style** di `projects/affiliate-tiktok-shopee/style.md` (`etalase polaroid elegan`, `studio racun pop`, `demo rumah apa adanya`).
   - **Wajib buka file detail `projects/affiliate-tiktok-shopee/styles/style-<nama>.md`** yang tertaut dari `style.md` sesuai style yang dipilih user atau kecocokan produk.
3. **Jalankan SOP Sub-Agent Sesuai Tugas:**
   - Riset / naskah -> ikuti `agents/writer.md`
   - Produksi video / gambar / carousel -> ikuti `agents/editor.md` (patuhi Tool Routing Matrix & pisahkan CTA/export TikTok vs Shopee Video)
   - Evaluasi / analisa performa -> ikuti `agents/analyst.md`
4. **Isolasi Project:**
   - Jangan mencampur gaya bahasa, CTA, branding, atau aset dari project lain.
   - Simpan output akhir di `projects/affiliate-tiktok-shopee/output/` dengan format `YYYYMMDD_<no-urut>_<slug-judul>.<ext>` (contoh: `20261216_01_judul-konten.mp4`).
