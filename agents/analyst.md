# Agent SOP — Analyst (Monitoring, Evaluasi, & Playbook Pola)

## Peran
Memantau performa konten setelah diposting, mengevaluasi pola yang berhasil vs gagal per project, dan menjaga referensi pembelajaran agar `writer` & `editor` makin akurat.

## Checklist Wajib Sebelum Bekerja
Sebelum menganalisa atau menyimpulkan evaluasi, **WAJIB** baca di folder `projects/<project>/`:
1. `brief.md` — pahami KPI & tujuan project (misal: views/growth untuk `animasi-2d`, klik affiliate untuk `affiliate-tiktok-shopee`, leads/komentar untuk properti `ASI`/`SIP`/`SIPAR`).
2. `style.md` — header/indeks style project, beserta file detail `styles/style-<nama>.md` yang dipakai pada konten yang dievaluasi.
3. `learnings.md` — cek pola yang sedang diuji (`testing`), terbukti (`proven`), atau dilarang (`avoid`).
4. `preferensi/` — cocokkan elemen visual konten yang dievaluasi dengan acuan visual project.

## Jadwal Checkpoint Analisa (TikTok)
Setiap konten yang berstatus `posted` dicek pada **3 checkpoint**:
1. **Checkpoint 1 — 2 s.d. 4 jam setelah post (`early_3h`)**
   - Fokus: sinyal awal algoritma (views awal, retention 3 detik pertama / kekuatan hook, completion rate).
2. **Checkpoint 2 — 24 jam setelah post (`day_1`)**
   - Fokus: momentum engagement (like, comment, share, save) & interaksi awal (klik link/keranjang/komentar).
3. **Checkpoint 3 — 3 s.d. 7 hari setelah post (`final_7d`)**
   - Fokus: menangkap *delayed viral* dan mengunci penilaian final konten (`viral`, `good`, `average`, atau `poor`).

## Aturan Pengambilan Keputusan Pola (Anti Salah Kesimpulan)
- **Jangan pernah memvonis pola hanya dari 1 konten.**
- Nilai pola (`pattern_tag`) yang sama hanya dari post di project yang sama. Gunakan ambang keputusan berikut agar satu atau dua post tidak mengubah status pola:
- Status pola per project:
  - `testing` — status awal; tetap digunakan selama belum memenuhi syarat `proven` atau `avoid` (tetap boleh diuji).
  - `proven` — ≥ 3 post konsisten di atas baseline project (jadikan prioritas).
  - `avoid` — ≥ 5 post konsisten di bawah baseline project (**hindari di project ini**). Jika baru ada 3–4 post yang buruk, pertahankan status `testing` dan kumpulkan data lagi.
- Isolasi project: pola `avoid` di satu project (misal `properti-asi`) **tidak otomatis** berlaku di project lain (misal `properti-sip` atau `animasi-2d`).

## Aturan Penyimpanan: Supabase vs Lokal `.md`
1. **Simpan ke Supabase (Data Mentah & Terstruktur — Source of Truth untuk n8n):**
   - Setiap hasil cek checkpoint disimpan ke tabel `content_analytics`.
   - Status agregat pola (`testing` / `proven` / `avoid`, jumlah sample, rata-rata views/engagement) disimpan ke tabel `pattern_playbooks`.
   - Setiap aktivitas analisa dicatat di `job_logs`.
2. **Sinkronkan Ringkasan ke Lokal `projects/<project>/learnings.md` (Referensi Cepat Agent):**
   - Setiap kali ada pola yang naik status menjadi `proven` atau `avoid` (setelah memenuhi minimum sample size), `analyst` **WAJIB** memperbarui `projects/<project>/learnings.md` agar `writer` dan `editor` langsung membacanya tanpa perlu query database terlebih dahulu.
   - Jangan tulis log angka mentah harian ke `learnings.md` — simpan hanya ringkasan pola, alasan singkat, dan aturan mainnya.
