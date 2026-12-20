---
name: install-tools
description: >-
  Cek dan install seluruh tools yang digunakan di project ini (Node.js, Python,
  FFmpeg, HyperFrames, Whisper, Edge TTS, serta dependencies npm workspace).
  Gunakan saat user memanggil /install-tools atau meminta setup/install tools project.
---

# Command Orchestrator — `/install-tools` (Setup & Install Tools Project)

Gunakan prosedur ini saat user memanggil `/install-tools` untuk memeriksa atau menginstall seluruh tools yang dibutuhkan workspace ini (terutama saat setup di PC baru atau ada tool yang belum terpasang).

## Daftar Tools & Apps yang Dikelola

1. **Runtime & VCS dasar**:
   - `Git` (via WinGet `Git.Git`) — untuk clone & update repo/engine
   - `Node.js` (LTS 18+) (via WinGet `OpenJS.NodeJS.LTS`)
   - `Python` (3.10–3.13, disarankan 3.12+) (via WinGet `Python.Python.3.12`)
2. **4 Video Engine Tools (`animasi-2d` & editing umum)**:
   - `FFmpeg` (via WinGet `Gyan.FFmpeg`)
   - `HyperFrames` (`npm install -g hyperframes`)
   - `Whisper` (`openai-whisper` via `uv tool` atau `pip`)
   - `Edge TTS` (`edge-tts` via `uv tool` atau `pip`)
3. **Dependencies NPM Workspace**:
   - Root: `npm install` (`gsap`, `lottie-web`, `three`)
   - Opsional Dashboard: `npm --prefix dashboard install` (`-IncludeDashboard`)
4. **Animation Styles Kit (`claude-animation-skills` di `vendor/claude-animation-skills`)**:
   - Repo engine: `artemnovitckii/claude-animation-skills` (otomatis di-clone jika belum ada saat pakai `-IncludeAnimationKit`)
   - Kit Node packages (`vendor/claude-animation-skills/kit`): `@fontsource/montserrat`, `playwright`, `three`
   - `Playwright Chromium`: browser headless untuk render WebGL/Three.js & Canvas (`npx playwright install chromium` via `-IncludePlaywright` atau `-IncludeAnimationKit`)
   - `GSAP` (`kit/vendor/gsap.min.js`)
5. **Lemo-Opuscar Style Library (`lemomo-ai/lemo-opuscar` di `vendor/lemo-opuscar`)**:
   - Repo library 99 style film berbasis kode (sparse clone, skip demo media besar) via `-IncludeLemoOpuscar`
   - Core deps (`setup.sh deps` lewat Git Bash): `playwright-core`, `three`, `chromium-headless-shell`, dan Python `.venv` (`numpy`, `scipy`, `soundfile`, `soxr`, `pillow`, `fonttools`)
6. **Konfigurasi**: cek `.env` (salin otomatis dari `.env.example` jika belum ada).

## Langkah Eksekusi

1. **Cek status tools saat ini terlebih dahulu**
   Jalankan:
   ```powershell
   .\scripts\check-env.ps1
   ```
   - Jika semua sudah `[OK]` dan user tidak meminta opsi tambahan (seperti dashboard, playwright, atau animation kit), laporkan hasil pengecekan ke user bahwa seluruh tools sudah siap.

2. **Install tools yang masih `[MISS]` (atau jika user meminta install ulang/opsi tambahan)**
   Jalankan helper script dari root workspace:
   ```powershell
   .\scripts\install-tools.ps1
   ```
   Tambahkan flag sesuai kebutuhan user:
   - `-IncludeLemoOpuscar` — sparse-clone/update `vendor/lemo-opuscar` dan jalankan `setup.sh deps` (core: npm packages, `chromium-headless-shell`, Python `.venv`) via Git Bash.
   - `-IncludeAnimationKit` — clone/update `vendor/claude-animation-skills`, install `kit/node_modules` (`@fontsource/montserrat`, `playwright`, `three`), download `gsap.min.js`, dan install `Playwright Chromium`.
   - `-IncludePlaywright` — sekalian install browser Chromium untuk render HTML→PNG/WebGL (`npx playwright install chromium`).
   - `-IncludeDashboard` — sekalian jalankan `npm --prefix dashboard install`.
   - `-CheckOnly` — hanya cek status tanpa menginstall apa pun.

3. **Verifikasi & Laporkan**
   - Pastikan output akhir dari `.\scripts\check-env.ps1` menampilkan status setiap tool.
   - Jika ada tool baru yang diinstall via WinGet/npm/pip dan belum terbaca di terminal lama, ingatkan user untuk membuka ulang terminal jika diperlukan.
   - Jika `.env` baru saja dibuat dari `.env.example`, ingatkan user untuk mengisi kredensial Supabase & Cloudflare R2.
