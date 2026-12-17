---
name: help
description: >-
  Tampilkan daftar lengkap seluruh slash command orchestrator dan command project
  beserta fungsi dan contoh pemakaiannya secara dinamis dari AGENTS.md.
  Gunakan saat user memanggil /help atau meminta daftar/bantuan command yang tersedia.
---

# Command Orchestrator — `/help` (Daftar Command & Fungsi)

Gunakan prosedur ini saat user memanggil `/help` untuk melihat seluruh command yang tersedia di workspace ini.

## Langkah Eksekusi

1. **Baca Daftar Terbaru dari `AGENTS.md`**
   - Baca bagian `## Command Orchestrator` dan `## Daftar Project` di `AGENTS.md` (serta cek folder `.agents/skills/` jika perlu) agar daftar selalu sinkron dengan project yang baru ditambah (`/add`) atau dihapus (`/delete`).

2. **Tampilkan Output Ringkas & Siap Pakai**
   - **Bagian 1 — Command Orchestrator (Utilitas & Workflow):** tabel berisi kolom `Command`, `Fungsi`, dan `Contoh Pakai` (`/help`, `/styles`, `/preferensi-to-style`, `/analisa-produksi`, `/install-tools`, `/add`, `/delete`).
   - **Bagian 2 — Command Project (`/<namaproject>`):** tabel berisi `Command`, `Project / Path`, dan `Fokus Utama` sesuai tabel `Daftar Project` di `AGENTS.md`.
   - **Bagian 3 — Alur Singkat (1 baris):**
     - `PC (Chat): /<slug> ... atau /analisa-produksi ... -> render & auto-upload R2`
     - `HP (Dashboard Cloudflare Pages): Download media -> Salin + Tag -> Tandai Sudah Post`
