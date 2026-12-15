---
name: delete
description: >-
  Hapus project dari workspace orchestrator (AGENTS.md, slash command /<slug>, folder project lokal, dan data Supabase)
  setelah konfirmasi eksplisit user. Gunakan saat user menjalankan /delete atau meminta menghapus project.
---

# Command Orchestrator — `/delete` (Hapus Project)

Gunakan prosedur ini saat user ingin menghapus project dengan `/delete`.

## Langkah Wajib (Anti Hapus Tidak Sengaja)

1. Identifikasi `<slug>` project yang ingin dihapus. Jika belum disebutkan, tampilkan daftar project dengan:
   ```powershell
   node scripts/manage-project.mjs list
   ```
   lalu tanyakan project mana yang mau dihapus.
2. **Wajib minta konfirmasi eksplisit dari user sebelum menjalankan perintah hapus**, dengan menyebutkan dampak penghapusan:
   - Menghapus baris project dari `AGENTS.md`
   - Menghapus slash command `.agents/skills/<slug>/`
   - Menghapus folder lokal `projects/<path>/` beserta seluruh media di `raw/` dan `output/` (tanyakan apakah ingin tetap menyimpan file lokal dengan `--keep-files`)
   - Menghapus record project (beserta cascade data terkait) di Supabase
3. **Hanya setelah user mengonfirmasi secara eksplisit**, jalankan:
   ```powershell
   node scripts/manage-project.mjs delete <slug> --confirm
   ```
   (Tambahkan `--keep-files` jika user memilih mempertahankan folder/aset lokal.)
4. Laporkan ringkasan apa saja yang berhasil dihapus.
