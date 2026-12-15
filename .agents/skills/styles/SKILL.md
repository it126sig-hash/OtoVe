---
name: styles
description: >-
  Tampilkan daftar seluruh style yang tersedia pada satu project tertentu atau semua project
  berdasarkan tabel Katalog Style di projects/<project>/style.md dan folder projects/<project>/styles/.
  Gunakan saat user memanggil /styles atau meminta melihat daftar/list style yang ada.
---

# Command Orchestrator — `/styles` (Daftar Style Project)

Gunakan prosedur ini saat user memanggil `/styles` (dengan atau tanpa `<project_slug>`) untuk melihat daftar style yang tersedia di workspace.

## Langkah Eksekusi

1. **Tentukan Target Project**
   - Jika user menyebut `<project_slug>` (contoh: `/styles animasi-2d`, `/styles properti-asi`) atau sedang dalam konteks satu project, tampilkan daftar style **khusus project tersebut**.
   - Jika user hanya mengetik `/styles` tanpa menyebut project, tampilkan daftar style untuk **semua project** yang terdaftar di tabel **Daftar Project** pada `AGENTS.md`.

2. **Baca Katalog Style & Folder `styles/`**
   - Untuk setiap project target:
     - Baca tabel **Katalog Style** di `projects/<project>/style.md`.
     - Cek juga daftar file `.md` di `projects/<project>/styles/` untuk memastikan tidak ada file `style-<nama>.md` yang belum terdaftar di tabel `style.md`.

3. **Format Output ke User**
   - Tampilkan dalam tabel ringkas per project berisi: **Nama Style**, **Cocok Untuk**, **File Detail** (tautan clickable), dan **Media Acuan**.
   - Jika sebuah project belum memiliki file detail di `styles/`, tampilkan keterangan singkat: *"Belum ada style detail (menggunakan aturan dasar `style.md`). Gunakan `/preferensi-to-style` untuk membuat dari gambar/video referensi."*
   - Tutup dengan 1 baris contoh cara memanggil style:
     - `Contoh pakai: /<slug> buatkan konten ... pakai style <Nama Style>`
