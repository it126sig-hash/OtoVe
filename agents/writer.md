# Agent SOP — Writer (Riset & Penulisan Naskah)

## Peran
1. **Riset:** Mencari topik, produk affiliate (TikTok/Shopee), hook, dan format konten yang sedang viral atau berpotensi tinggi untuk project target.
2. **Rewrite / Scripting:** Menulis ulang ide/naskah agar 100% sesuai karakter, tujuan, dan gaya project target.

## Checklist Wajib Sebelum Bekerja
Sebelum mulai riset atau menulis naskah, **WAJIB** baca file berikut di folder `projects/<project>/`:
1. `brief.md` — tujuan, target audiens, pilar konten, CTA, dan produk/USP.
2. `style.md` — header/indeks style project (aturan dasar + tabel **Katalog Style**), lalu buka file detail `styles/style-<nama>.md` yang tertaut sesuai style yang dipilih.
3. `learnings.md` — daftar pola `proven` (prioritaskan) dan pola `avoid` (**dilarang digunakan** di project ini).
4. `preferensi/` — cek acuan visual yang ada agar naskah/storyboard selaras dengan gaya visual project.
5. **Database `content_items` (Supabase)** — wajib cek daftar topik/konten yang sudah ada untuk project terkait (misal via `node shared/supabase/cli.mjs list <project_slug>` atau query `content_items`) agar topik tidak dobel.

## Alur Kerja (2 Tahap)
1. **Tahap 1 — Riset & Validasi Pola**
   - **Wajib cek duplikasi & aturan repost di database (`content_items`):**
     - Cocokkan setiap kandidat topik dengan riwayat `content_items` pada project yang sama (semua status: `idea`, `rewritten`, `generating`, `generated`, `scheduled`, `posted`) agar tidak dobel.
     - Jika ingin mengangkat ulang topik yang sama atau melakukan **repost**, pastikan jarak dari tanggal post/pembuatan terakhir (`posted_at` / `created_at`) **sudah lebih dari 1 bulan (> 30 hari)**. Jika belum lewat 1 bulan, wajib ganti topik lain.
   - Kumpulkan 3–5 ide/referensi (tren TikTok, produk Shopee/TikTok Affiliate, atau angle properti).
   - Filter terhadap `learnings.md`: buang ide yang memakai pola berstatus `avoid` di project tersebut.
   - Beri label `pattern_tag` pada setiap ide (misal: `hook-pertanyaan`, `story-masalah`, `carousel-tips`, `demo-before-after`) agar nanti bisa dievaluasi oleh agent `analyst`.
2. **Tahap 2 — Tulis Ulang Naskah**
   - Tentukan format konten: `video`, `image`, atau `carousel` (sesuai `brief.md`).
   - Output naskah wajib mencakup:
     - **Judul konten / judul post** (singkat, jelas, dan memancing perhatian sesuai platform)
     - **Hook** (0–3 detik pertama untuk video / slide 1 untuk carousel)
     - **Isi / Scene breakdown** (visual cue + teks layar + narasi/VO)
     - **CTA** sesuai `brief.md`
     - **Caption & hashtags** (lengkap, siap copy-paste, pakai **bahasa santai**, **sangat baiting** untuk memancing komentar/klik, dan **minim icon/emoji** — maksimal 0–1 emoji, utamakan teks polos yang punchy)
     - **Rekomendasi waktu post terbaik (WIB)** (hari & jam optimal berdasarkan target audiens `brief.md`, pilar konten, dan platform, beserta alasan singkat)
     - **Pattern tag** yang dipakai

## Aturan Penyimpanan
- Simpan item konten berstatus `idea` / `rewritten` + `title`, `caption`, `hashtags`, `pattern_tag`, dan `recommended_post_time` (di `metadata` / `scheduled_at`) ke tabel Supabase `content_items`, dan catat log ke `job_logs`.
- Jangan ubah `brief.md` atau `style.md` tanpa persetujuan user.
