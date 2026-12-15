---
name: add
description: >-
  Tambah project baru ke workspace orchestrator, membuat struktur folder project, template brief/style header/learnings,
  mendaftarkannya di AGENTS.md, membuat slash command /<slug>, dan sinkronisasi ke Supabase.
  Gunakan saat user menjalankan /add atau meminta menambah project baru.
---

# Command Orchestrator — `/add` (Tambah Project Baru)

Gunakan prosedur ini saat user ingin menambah project baru dengan `/add`.

## Informasi yang Diperlukan

Ambil dari pesan user jika sudah disebutkan; jika belum ada, tanyakan secara ringkas dalam satu pertanyaan:
1. **Slug project** (lowercase, pakai tanda hubung, contoh: `kuliner-bandung`) — ini juga akan menjadi command `/<slug>`.
2. **Nama tampilan** (contoh: `Kuliner Bandung`).
3. **Fokus utama / kategori** (contoh: `review kuliner lokal`, kategori `personal` / `affiliate` / `properti` / `animasi` / `custom`).
4. **Opsional:** folder khusus (default `projects/<slug>`) dan platform target (default `tiktok,instagram,threads`).

## Langkah Eksekusi

1. Jalankan helper CLI dari root workspace:
   ```powershell
   node scripts/manage-project.mjs add <slug> --name "<Nama>" --category "<kategori>" --focus "<fokus utama>" --platforms "<platform1,platform2>"
   ```
   Tambahkan `--folder "projects/<subpath>"` jika user meminta sub-folder khusus (misal `projects/properti/<NAMA>`).
2. Verifikasi output JSON:
   - Folder project terbuat (`brief.md`, `style.md` sebagai header/indeks style, `styles/`, `learnings.md`, `preferensi/`, `raw/`, `output/`).
   - Project tercatat di tabel `## Daftar Project` pada `AGENTS.md`.
   - Slash command skill terbuat di `.agents/skills/<slug>/SKILL.md`.
   - Status sinkronisasi Supabase (`synced` atau `warning` jika offline).
3. Laporkan ke user secara singkat:
   - Lokasi folder project dan file yang perlu diisi (`brief.md`, `style.md`).
   - Command baru `/<slug>` sudah siap dipakai.
   - Jelaskan bahwa detail style khusus bisa dibuat di `styles/style-<nama>.md` dan didaftarkan di `style.md`.
