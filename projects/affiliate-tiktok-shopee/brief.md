# Project Brief — Otomasi Affiliate (TikTok & Shopee)

- **Slug:** `affiliate-tiktok-shopee`
- **Platform Utama:** TikTok (TikTok Shop / Keranjang Kuning) & Shopee (Shopee Video / Shopee Affiliate Link)
- **Platform Pendukung (Opsional):** Instagram Reels / Threads (untuk distribusi ulang link Shopee)
- **Format Konten:** Video pendek vertikal (9:16, 15–35 detik) & gambar/carousel produk (4:5 atau 9:16)

## Deskripsi & Tujuan
- **Tujuan utama:** Menghasilkan konversi tinggi (klik & checkout) lewat konten rekomendasi **barang-barang murah, berguna, atau unik lintas kategori** yang memicu pembelian impulsif (*impulse buying*) karena harganya sangat terjangkau.
- **Kategori produk fokus:** **Multi-kategori (bebas / tidak terpaku 1 niche)** selama masuk kriteria:
  - **Rentang harga utama:** Rp5.000 – Rp50.000 (maksimal Rp100.000 jika *value for money* sangat tinggi).
  - **Kriteria wajib produk:** Terjual ribuan+ (minimal 1.000+ terjual), rating ≥ 4.7, toko Star / Star+ / Mall / resmi, visual menarik/jelas manfaatnya dalam 3 detik pertama, dan stok aman.
  - **Contoh kategori potensial:** Aksesoris HP/gadget murah, alat rumah tangga/dapur unik, organizer/storage, alat kebersihan mini, skincare/perawatan harian ekonomis, kebutuhan anak kos/kantor, aksesoris motor/mobil murah.
- **Target audiens:**
  - Usia 18–35 tahun (pelajar, mahasiswa, anak kos, pekerja awal, ibu rumah tangga muda).
  - Sensitif harga, suka berburu barang fungsional murah, promo gratis ongkir, dan "racun belanja" praktis.
- **Pilar Konten:**
  1. **Problem → Solusi Murah** (masalah sepele sehari-hari yang selesai dengan barang belasan ribu)
  2. **Barang Unik / Under Rp20rb–Rp50rb** (*curiosity hook*, "Nyesel baru tahu ada barang murah ini")
  3. **Komparasi / Before–After** (sebelum vs sesudah pakai produk, perbandingan harga)
  4. **Listicle / Carousel Racun Murah** (1–3 barang receh tapi kepake banget)
- **CTA standar:**
  - **TikTok:** *"Cek keranjang kuning di bawah sebelum kehabisan / harga naik!"*
  - **Shopee Video:** *"Klik keranjang oranye di kiri bawah ya, mumpung masih ada voucher gratis ongkir!"*
  - **IG / Threads / Bio:** *"Link produk sudah aku taruh di bio / komentar pertama (kode: #XX)"*
- **Catatan Otomasi (n8n & Supabase):**
  - **Sumber data produk:** Tabel Supabase `content_items` (kolom `affiliate_url`, `research_source_url`, `research_notes`, `metadata`) + preferensi di `project_preferences`.
  - **Alur link affiliate:** Setiap produk wajib punya link affiliate resmi milik akun sendiri (Shopee: generated via Shopee Affiliate Portal/API `s.shopee.co.id/...`; TikTok: ditambahkan langsung ke Showcase / Keranjang Kuning saat upload atau lewat TikTok Shop Affiliate).
  - **Jadwal posting target:** 1–3 konten/hari — slot optimal WIB: **11.30–13.00** (jam istirahat), **17.30–19.00** (pulang kerja), **20.00–21.30** (prime time scroll belanja).
