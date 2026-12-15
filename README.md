# Social Media & Content Automation Workspace

Workspace terpusat untuk mengelola produksi konten (video, single image, carousel) dan otomasi posting/affiliate dengan **1 agent utama + 3 sub-agent** (`writer`, `editor`, `analyst`) serta subfolder terpisah per project.

## Struktur Folder

- `AGENTS.md` — Aturan kerja agent utama (orchestrator) & pembagian penyimpanan Supabase vs lokal `.md`.
- `agents/` — SOP masing-masing sub-agent:
  - `writer.md` — Riset tren/produk & penulisan ulang naskah.
  - `editor.md` — Editing video/image/carousel/audio + Tool Routing Matrix.
  - `analyst.md` — Cek performa pasca-post (3 jam, 24 jam, 3–7 hari) & evaluasi pola.
- `projects/` — Subfolder per akun/project (`brief.md`, `style.md`, `learnings.md`, `preferensi/`, `raw/`, `output/`):
  - `animasi-2d/` — Akun animasi 2D (HyperFrames, FFmpeg, Whisper, Edge TTS).
  - `personal/` — Akun sosial media pribadi.
  - `affiliate-tiktok-shopee/` — Otomasi affiliate TikTok & Shopee.
  - `properti/ASI/`, `properti/SIP/`, `properti/SIPAR/` — Promosi developer properti.
- `shared/` — Script/pipeline bersama.
- `n8n/` — Export workflow n8n (JSON) agar mudah di-import di PC baru.
- `supabase/schema.sql` — Schema database Supabase (`projects`, `content_items`, `job_logs`, `content_analytics`, `pattern_playbooks`).
- `scripts/check-env.ps1` — Script verifikasi instalasi tools di PC lokal.

## Checklist Pindah ke PC Baru

1. Clone / copy repo ini ke PC baru.
2. Jalankan `npm install` di root workspace (untuk memasang `gsap` & `lottie-web`).
3. Copy file `.env` dari PC lama (atau buat dari `.env.example` dan isi kredensial Supabase + n8n).
4. Pindahkan folder `raw/`, `output/`, dan video referensi besar di `preferensi/` secara terpisah (di-ignore dari Git agar repo ringan; gambar referensi di `preferensi/` tetap ikut di Git).
5. Jalankan verifikasi tools:
   ```powershell
   .\scripts\check-env.ps1
   ```
6. Import file workflow JSON dari folder `n8n/` ke instance n8n lokal di PC baru.
