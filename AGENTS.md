# AGENTS.md — Agent Utama (Orchestrator)

Workspace ini adalah pusat produksi konten dan otomasi media sosial untuk beberapa akun/proyek terpisah.

## Command Orchestrator

Workspace ini menyediakan slash command di `.agents/skills/` (helper CLI: `scripts/manage-project.mjs`):

- `/help` — Tampilkan daftar seluruh slash command orchestrator, daftar command project (`/<slug>`), fungsi, dan contoh pemakaiannya.
- `/add` — Tambah project baru (buat folder & template `brief.md`/`style.md`/`styles/`/`learnings.md`, daftarkan ke `AGENTS.md`, buat slash command `/<slug>`, dan sinkronisasi ke Supabase).
- `/delete` — Hapus project (wajib konfirmasi eksplisit user sebelum menghapus dari `AGENTS.md`, `.agents/skills/<slug>/`, folder project, dan Supabase).
- `/preferensi-to-style` — Analisa gambar atau video acuan di `projects/<project>/preferensi/`, buat file detail `styles/style-<nama>.md`, dan daftarkan otomatis ke tabel **Katalog Style** di `style.md`.
- `/styles` — Tampilkan daftar style yang tersedia pada satu project (`/styles <slug>`) atau semua project (`/styles`).
- `/analisa-produksi` — Analisa gambar/video dari `preferensi/`, `raw/`, atau lampiran chat, lalu tulis ulang naskahnya sesuai project dan lanjut produksi hingga upload ke Cloudflare R2.
- `/install-tools` — Cek dan install seluruh tools project (Node.js, Python, FFmpeg, HyperFrames, Whisper, Edge TTS, dependencies npm, dan `.env`) lewat `scripts/install-tools.ps1`.
- `/<namaproject>` — Panggil dan kunci konteks ke project tertentu berdasarkan slug di tabel **Daftar Project** di bawah (contoh: `/animasi-2d`, `/personal`, `/properti-asi`).

## Daftar Project

| Slug | Command | Path | Fokus Utama |
|---|---|---|---|
| `animasi-2d` | `/animasi-2d` | `projects/animasi-2d` | Akun animasi 2D (dual video engine: HyperFrames / Remotion + FFmpeg, Whisper, Edge TTS) |
| `personal` | `/personal` | `projects/personal` | Grow sosial media pribadi (TikTok — video & gambar) |
| `affiliate-tiktok-shopee` | `/affiliate-tiktok-shopee` | `projects/affiliate-tiktok-shopee` | Otomasi konten affiliate TikTok & Shopee (video & gambar) |
| `properti-asi` | `/properti-asi` | `projects/properti/ASI` | Promosi developer properti ASI |
| `properti-sip` | `/properti-sip` | `projects/properti/SIP` | Promosi developer properti SIP |
| `properti-sipar` | `/properti-sipar` | `projects/properti/SIPAR` | Promosi developer properti SIPAR |

## Tim Sub-Agent (SOP)

Agent utama mengorkestrasi 3 sub-agent sesuai tahap pekerjaan:

1. **Writer** (`agents/writer.md`) — Riset produk/konten viral + tulis ulang naskah sesuai style project.
2. **Editor** (`agents/editor.md`) — Produksi video, single image, carousel, dan audio dengan pemilihan tool yang sesuai kebutuhan (Tool Routing Matrix).
3. **Analyst** (`agents/analyst.md`) — Monitoring performa pasca-post (checkpoint awal 2–4 jam, target 3 jam; 24 jam; dan 3–7 hari), evaluasi pola dengan ambang minimal 3 post untuk `proven` dan 5 post untuk `avoid`, lalu update playbook.

## Aturan Wajib Semua Agent

1. **Wajib Cek Brief, Style Header + Style Detail, Learnings, & Preferensi Visual**
   - Sebelum menjalankan tugas apa pun untuk sebuah project, **setiap agent (utama, writer, editor, analyst) WAJIB membaca**:
     - `projects/<project>/brief.md`
     - `projects/<project>/style.md` (**header / indeks utama** style project — berisi aturan dasar + tabel **Katalog Style**)
     - `projects/<project>/styles/style-<nama>.md` (**file detail khusus** yang dipanggil melalui tautan di `style.md` sesuai style yang dipilih user atau yang paling cocok dengan konten)
     - `projects/<project>/learnings.md` (patuhi daftar pola `proven` & hindari pola `avoid`)
     - `projects/<project>/preferensi/` (acuan visual/media referensi project)
   - Jangan pernah mencampur gaya bahasa, CTA, branding, pola evaluasi, atau aset antar project (terutama antar proyek properti `ASI`, `SIP`, dan `SIPAR`).
   - Jika user tidak menyebutkan project mana yang dimaksud (dan tidak memanggil `/<namaproject>`), tanyakan dulu sebelum mengeksekusi.

2. **Pemilihan Tool Sesuai Kebutuhan**
   - Pipeline animasi 2D (**HyperFrames** *atau* **Remotion** di `shared/remotion/` + **FFmpeg**, **Whisper**, **Edge TTS**) difokuskan khusus untuk `projects/animasi-2d`.
   - Jangan otomatis menerapkan pipeline animasi 2D ke project lain kecuali user meminta secara eksplisit.
   - Selalu ikuti **Tool Routing Matrix** di `agents/editor.md` untuk memilih engine video (HyperFrames vs Remotion), image/carousel, audio suara sendiri, atau AI generative video.

3. **Aturan Penyimpanan: Supabase vs Lokal `.md`**
   - **Simpan di Lokal `.md` & Folder Project:**
     - `brief.md`, `style.md` (header/indeks style), & `styles/style-<nama>.md` (detail per style) — preferensi & identitas project (source of truth yang diedit manual & di-track Git).
     - `preferensi/` — acuan visual (screenshot desain, moodboard, contoh layout/warna).
     - `learnings.md` — ringkasan cepat pola `proven` & `avoid` per project (disinkronkan oleh `analyst` setelah memenuhi minimum sample size) agar langsung terbaca `writer` & `editor`.
     - `raw/` & `output/` — media mentah dan hasil akhir siap posting (`YYYYMMDD_<no-urut>_<slug-judul>.<ext>`, contoh: `20261216_01_judul-konten.mp4`).
   - **Simpan di Supabase (`supabase/schema.sql`, helper CLI: `shared/supabase/cli.mjs`) & Cloudflare R2 (`shared/r2/upload.mjs`):**
     - `project_preferences` — preferensi/konfigurasi dinamis per project (jadwal post, promo aktif, link affiliate, hashtag aktif, dll).
     - `content_items` — pencatatan konten lengkap: ide/riset (`research_notes`, `research_source_url`), status olah (`is_rewritten`), status generate (`is_generated`), lokasi file lokal (`output_abs_path` + `output_rel_path`), URL media cloud Cloudflare R2 (`media_url`, `media_urls`, `media_key`, `media_expires_at` — retensi 7 hari via Lifecycle Rule R2), dan status post terpisah untuk **TikTok, Shopee Video, Instagram, Facebook, dan Threads**.
     - `job_logs`, `content_analytics`, dan `pattern_playbooks` — log aktivitas, metrik pasca-post, dan playbook pola untuk dashboard mobile (Cloudflare Pages) & siap integrasi **n8n / Postiz** pada fase otomasi berikutnya.

4. **Portabilitas (Pindah PC)**
   - **Jangan hardcode path absolut** (seperti `C:\Users\...`) di script, config, atau workflow. Gunakan path relatif dari root workspace.
   - Semua kredensial (Supabase, n8n, API key lain) wajib diambil dari file `.env` (jangan pernah di-commit ke Git).
