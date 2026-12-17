---
name: install-tools
description: >-
  Cek dan install seluruh tools yang digunakan di project ini (Node.js, Python,
  FFmpeg, HyperFrames, Whisper, Edge TTS, serta dependencies npm workspace).
  Gunakan saat user memanggil /install-tools atau meminta setup/install tools project.
---

# Command Orchestrator — `/install-tools` (Setup & Install Tools Project)

Gunakan prosedur ini saat user memanggil `/install-tools` untuk memeriksa atau menginstall seluruh tools yang dibutuhkan workspace ini (terutama saat setup di PC baru atau ada tool yang belum terpasang).

## Daftar Tools yang Dikelola

1. **Runtime dasar**: `Node.js` (LTS) dan `Python` (3.12+).
2. **4 Video Engine Tools (`animasi-2d` & editing umum)**:
   - `FFmpeg` (via WinGet `Gyan.FFmpeg`)
   - `HyperFrames` (`npm install -g hyperframes`)
   - `Whisper` (`openai-whisper` via `uv tool` atau `pip`)
   - `Edge TTS` (`edge-tts` via `uv tool` atau `pip`)
3. **Dependencies NPM Workspace**: `npm install` di root (`gsap`, `lottie-web`), serta opsional `dashboard` (`-IncludeDashboard`) dan `Playwright Chromium` (`-IncludePlaywright`).
4. **Konfigurasi**: cek `.env` (salin otomatis dari `.env.example` jika belum ada).

## Langkah Eksekusi

1. **Cek status tools saat ini terlebih dahulu**
   Jalankan:
   ```powershell
   .\scripts\check-env.ps1
   ```
   - Jika semua sudah `[OK]` dan user tidak meminta opsi tambahan (seperti dashboard atau playwright), laporkan hasil pengecekan ke user bahwa seluruh tools sudah siap.

2. **Install tools yang masih `[MISS]` (atau jika user meminta install ulang/opsi tambahan)**
   Jalankan helper script dari root workspace:
   ```powershell
   .\scripts\install-tools.ps1
   ```
   Tambahkan flag sesuai kebutuhan user:
   - `-IncludeDashboard` — sekalian jalankan `npm --prefix dashboard install`.
   - `-IncludePlaywright` — sekalian install browser Chromium untuk render HTML→PNG (`npx playwright install chromium`).
   - `-CheckOnly` — hanya cek status tanpa menginstall apa pun.

3. **Verifikasi & Laporkan**
   - Pastikan output akhir dari `.\scripts\check-env.ps1` menampilkan status setiap tool.
   - Jika ada tool baru yang diinstall via WinGet/npm/pip dan belum terbaca di terminal lama, ingatkan user untuk membuka ulang terminal jika diperlukan.
   - Jika `.env` baru saja dibuat dari `.env.example`, ingatkan user untuk mengisi kredensial Supabase & Cloudflare R2.
