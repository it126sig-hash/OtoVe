# Content Production Dashboard (Cloudflare Pages + Supabase Auth + Cloudflare R2)

Dashboard untuk memantau pipeline konten, preview & download media dari Cloudflare R2, salin caption + hashtag, atur jadwal (`scheduled`), dan tandai status post untuk 5 platform (`TikTok`, `Instagram`, `Facebook`, `Threads`, `Shopee Video`) dari desktop maupun mobile.

## Mode jalan

1. **Mode Cloud (Cloudflare Pages — direkomendasikan untuk akses mobile):**
   - Aktif otomatis saat `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` diisi.
   - Menggunakan login **Supabase Auth** + **RLS** agar data tetap privat meski URL dashboard bisa diakses dari mana saja.
   - Media video/image/carousel diputar dan di-download langsung dari **Cloudflare R2** (`media_url` / `media_urls`).
2. **Mode Lokal (`npm run dashboard` di root workspace):**
   - Jika `VITE_SUPABASE_URL` tidak diset di `dashboard/.env`, dashboard otomatis memakai middleware lokal (`dashboard/api.mjs`) yang membaca `.env` root dan folder lokal `projects/*/output/`.

## Setup sekali di awal

### 1. Jalankan migrasi SQL di Supabase
Jalankan file [20261215_add_r2_facebook_rls.sql](../supabase/migrations/20261215_add_r2_facebook_rls.sql) di **Supabase SQL Editor** (menambah kolom R2, platform `facebook`, index jadwal, dan RLS).

### 2. Buat 1 user login di Supabase Auth
- Buka **Supabase → Authentication → Users → Add user → Create new user**.
- Masukkan email & password kamu (centang *Auto Confirm User*).
- Matikan publik signup di **Authentication → Sign In / Providers** (opsional tapi disarankan agar hanya kamu yang bisa login).

### 3. Set Lifecycle Rule 7 hari di Cloudflare R2
- Buka **Cloudflare Dashboard → R2 → Bucket kamu → Settings → Object lifecycle rules → Add rule**.
- Pilih **Delete uploaded objects after** → isi **7 days**.
- Pastikan **Public Development URL** (`R2_PUBLIC_URL`) atau custom domain R2 aktif.

### 4. Deploy ke Cloudflare Pages (repo boleh Private)
- Buka **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
- Pilih repository ini (bisa tetap **Private**).
- Pengaturan build:
  - **Root directory**: `dashboard`
  - **Build command**: `npm run build`
  - **Build output directory**: `dist`
- Tambahkan **Environment variables** (Production & Preview):
  - `VITE_SUPABASE_URL` = URL project Supabase kamu
  - `VITE_SUPABASE_ANON_KEY` = Anon / Publishable key Supabase (**jangan** pakai `service_role` key)
- Klik **Save and Deploy**.

## Siap integrasi Fase 2 (n8n / Postiz)
Saat siap menyalakan otomasi posting, cukup query baris di Supabase `content_items` dengan filter:
- `status = 'scheduled'`
- `scheduled_at <= now()`
- `media_url is not null`
