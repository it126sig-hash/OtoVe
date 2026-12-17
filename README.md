# Social Media & Content Automation Workspace

Workspace terpusat untuk mengelola produksi konten (video, single image, carousel) lintas akun/project dengan **1 agent utama + 3 sub-agent** (`writer`, `editor`, `analyst`), penyimpanan database di **Supabase**, media cloud sementara di **Cloudflare R2** (retensi 7 hari), dan **Dashboard Mobile di Cloudflare Pages**.

Arsitektur ini dirancang **manual-first (Fase 1)** namun sudah **automation-ready (Fase 2)** — siap disambungkan ke **n8n** atau **Postiz** tanpa mengubah struktur database maupun alur produksi.

---

## Ringkasan arsitektur

| Komponen | Fase 1 (sekarang — tanpa otomasi) | Fase 2 (nanti — otomasi posting) |
|---|---|---|
| **Database & state antrean** | **Supabase** (`projects`, `project_preferences`, `content_items`, `job_logs`, `content_analytics`, `pattern_playbooks`) | Tetap sama (sumber antrean untuk n8n / Postiz) |
| **Storage media** | **Cloudflare R2** (10 GB free, egress gratis, **Lifecycle Rule auto-delete 7 hari**) | Tetap sama (URL publik R2 langsung ditarik Meta / TikTok / Postiz / Telegram) |
| **Dashboard mobile** | **Cloudflare Pages** (repo private) + login **Supabase Auth & RLS** | Tetap sama (panel approval & monitoring) |
| **Posting ke 5 platform** | Manual dari HP via dashboard (**TikTok, Instagram, Facebook, Threads, Shopee Video**) | **n8n** / **Postiz** baca `status = 'scheduled'` → auto-post + kirim Shopee ke Telegram |
| **Produksi konten** | Agent lokal (`writer`, `editor`, `analyst`) + CLI lokal | Tetap sama atau ditambah scheduler lokal |

---

## Command orchestrator (slash commands)

| Command | Fungsi |
|---|---|
| `/help` | Tampilkan daftar seluruh command orchestrator, daftar command project, fungsi, dan contoh pakainya |
| `/<namaproject>` | Kunci konteks ke project tertentu (`/animasi-2d`, `/personal`, `/affiliate-tiktok-shopee`, `/properti-asi`, `/properti-sip`, `/properti-sipar`) |
| `/styles` | Tampilkan daftar semua style yang tersedia (`/styles` untuk semua project, atau `/styles <slug>` untuk 1 project) |
| `/preferensi-to-style` | Analisa gambar atau video di `projects/<project>/preferensi/` menjadi file `styles/style-<nama>.md` dan daftarkan otomatis ke `style.md` |
| `/analisa-produksi` | Analisa gambar/video dari `preferensi/`, `raw/`, atau lampiran chat → tulis ulang naskah → produksi & upload ke Cloudflare R2 |
| `/install-tools` | Cek dan install seluruh tools project (Node.js, Python, FFmpeg, HyperFrames, Whisper, Edge TTS, dependencies npm) |
| `/add` | Tambah project baru (folder, template `brief.md`/`style.md`/`learnings.md`, `AGENTS.md`, slash command, & Supabase) |
| `/delete` | Hapus project dari workspace & Supabase (dengan konfirmasi eksplisit) |

---

## Cara trigger workflow yang benar

### 1. Trigger produksi di chat (paling utama — lewat slash command project)

Selalu awali prompt dengan **slash command project** agar agent otomatis membaca `brief.md`, `style.md` + `styles/style-<nama>.md`, `learnings.md`, dan `preferensi/` yang sesuai.

- **Cek daftar style yang tersedia:**
  > `/styles` atau `/styles animasi-2d`
- **Salin referensi gambar/video jadi style baru:**
  > `/preferensi-to-style untuk animasi-2d dari file preferensi/contoh-baru.mp4`
- **Analisa referensi/raw/lampiran -> tulis ulang -> produksi:**
  > `/analisa-produksi untuk animasi-2d dari preferensi/contoh.mp4 (atau lampirkan gambar/video di chat)`
- **Tahap 1 — Riset & naskah (`writer`):**
  > `/animasi-2d riset 3 ide konten baru, cek database agar tidak dobel, lalu tulis naskah + caption + rekomendasi jadwal post untuk ide terbaik`
- **Tahap 2 — Render & upload ke R2 (`editor`):**
  > `/animasi-2d render video dari naskah tadi pakai style <nama-style>, simpan ke output, lalu mark-generated & upload ke R2`
- **Sekaligus Tahap 1 → Tahap 2 (1x perintah):**
  > `/properti-asi buatkan 1 konten carousel promo minggu ini dari riset, naskah, render, sampai upload ke R2`
- **Tahap 4 — Evaluasi performa (`analyst`):**
  > `/animasi-2d analisa checkpoint 24 jam konten "<judul>": views 12400, likes 420, comments 18, shares 35, saves 90`

### 2. Trigger review & posting dari HP (Dashboard Cloudflare Pages)

Setelah Tahap 2 selesai (status menjadi **Siap Post / `generated`** dan media sudah di R2):
1. Buka URL dashboard Cloudflare Pages di HP → login akun **Supabase Auth**.
2. Pilih konten berstatus **Siap Post**.
3. Tap **Download Media** (unduh langsung dari R2) dan tap **Salin + Tag** (caption + hashtag).
4. *(Opsional)* Isi **Jadwal Post** lalu klik **Approve & Jadwalkan** (mengubah status ke `scheduled` untuk kesiapan Fase 2).
5. Upload ke **TikTok, Instagram, Facebook, Threads, Shopee Video**, lalu tap tombol platform di bagian **Tandai Sudah Post**.

### 3. Trigger manual lewat CLI (opsional)

Helper CLI: `shared/supabase/cli.mjs`

```powershell
# Cek koneksi & daftar konten project
node shared/supabase/cli.mjs list animasi-2d

# Simpan ide baru
node shared/supabase/cli.mjs idea-add animasi-2d "Judul konten" --type video --pattern "hook-pertanyaan"

# Tandai selesai render + auto-upload ke Cloudflare R2 + set jadwal
node shared/supabase/cli.mjs mark-generated <content_id> projects/animasi-2d/output/20261216_01_judul-konten.mp4 --caption "..." --hashtags "animasi,reels" --schedule "2026-12-16T19:00:00+07:00"

# Upload ulang media ke R2 (file tunggal atau folder carousel)
node shared/supabase/cli.mjs r2-upload <content_id> projects/animasi-2d/output/20261216_01_judul-konten.mp4

# Jadwalkan konten (status -> scheduled)
node shared/supabase/cli.mjs schedule <content_id> "2026-12-16T19:00:00+07:00"

# Tandai sudah dipost (tiktok | instagram | facebook | threads | shopee_video)
node shared/supabase/cli.mjs mark-posted <content_id> tiktok --url "https://..."
```

---

## Struktur folder

- `AGENTS.md` — Aturan kerja agent utama (orchestrator), daftar project, & aturan penyimpanan.
- `.agents/skills/` — Slash commands (`/help`, `/add`, `/delete`, `/styles`, `/preferensi-to-style`, `/analisa-produksi`, `/install-tools`, `/<slug>`).
- `agents/` — SOP masing-masing sub-agent (`writer.md`, `editor.md`, `analyst.md`).
- `projects/` — Subfolder terpisah per project (`brief.md`, `style.md`, `styles/`, `learnings.md`, `preferensi/`, `raw/`, `output/`):
  - `animasi-2d/` — Akun animasi 2D (HyperFrames, FFmpeg, Whisper, Edge TTS).
  - `personal/` — Akun sosial media pribadi.
  - `affiliate-tiktok-shopee/` — Konten affiliate TikTok & Shopee.
  - `properti/ASI/`, `properti/SIP/`, `properti/SIPAR/` — Promosi developer properti.
- `dashboard/` — Aplikasi React/Vite siap deploy ke **Cloudflare Pages** (lihat `dashboard/README.md`).
- `shared/supabase/` — Client & CLI helper Supabase (`db.mjs`, `cli.mjs`).
- `shared/r2/` — Helper upload media ke Cloudflare R2 (`upload.mjs`).
- `supabase/` — Schema utama (`schema.sql`) & file migrasi (`migrations/`).
- `n8n/` — Export workflow n8n (JSON) untuk Fase 2.
- `scripts/` — Helper management project (`manage-project.mjs`), cek environment (`check-env.ps1`), & install tools (`install-tools.ps1`).

---

## Setup awal (Cloudflare Pages + Supabase + R2)

1. **Jalankan migrasi SQL di Supabase:** copy-paste `supabase/migrations/20261215_add_r2_facebook_rls.sql` ke **Supabase SQL Editor** (untuk database baru, jalankan `supabase/schema.sql`).
2. **Buat akun login dashboard:** di **Supabase → Authentication → Users → Add user** (centang *Auto Confirm User*).
3. **Set auto-delete 7 hari di Cloudflare R2:** di **Cloudflare → R2 → Bucket → Settings → Object lifecycle rules → Add rule → Delete uploaded objects after 7 days**.
4. **Deploy dashboard ke Cloudflare Pages:**
   - **Workers & Pages → Create → Pages → Connect to Git** (repo boleh **Private**).
   - **Root directory:** `dashboard` | **Build command:** `npm run build` | **Output directory:** `dist`.
   - **Environment variables:** `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (pakai anon/publishable key).

---

## Checklist pindah ke PC baru

1. Clone repo ini ke PC baru.
2. Jalankan `npm install` di root workspace (untuk `gsap` & `lottie-web`) dan `npm --prefix dashboard install` jika ingin menjalankan dashboard secara lokal.
3. Salin file `.env` dari PC lama (atau buat dari `.env.example` dan isi kredensial Supabase + Cloudflare R2).
4. Pindahkan folder `raw/`, `output/`, dan video referensi besar di `preferensi/` secara terpisah (di-ignore dari Git agar repo tetap ringan; gambar referensi di `preferensi/` tetap ikut di Git).
5. Jalankan verifikasi tools lokal:
   ```powershell
   .\scripts\check-env.ps1
   ```
