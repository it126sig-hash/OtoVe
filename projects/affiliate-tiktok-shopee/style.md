# Style Header — Otomasi Affiliate (TikTok & Shopee)

Dokumen ini adalah **header / indeks utama** untuk seluruh style di project `affiliate-tiktok-shopee`.
Aturan dasar di bawah berlaku untuk semua konten. Untuk panduan visual dan teknis tiap pendekatan video, panggil file `styles/style-<nama>.md` yang terdaftar pada katalog di bawah.

## Aturan Dasar (Berlaku untuk Semua Style)

- **Tone & Gaya Bahasa:**
  - Santai, *relatable*, seperti teman yang lagi kasih rekomendasi barang bagus tapi murah ("racun jujur").
  - Langsung ke poin (*to the point*), bahasa Indonesia sehari-hari (aku/kamu atau gue/lo — default **aku/kamu** agar netral untuk semua kategori & usia).
  - Persuasif lewat manfaat nyata & harga terjangkau, bukan gaya jualan kaku/hard-selling.
- **Durasi & Pacing:**
  - Video pendek: **15–30 detik** (tempo cepat, potong jeda napas, ganti visual tiap 1.5–3 detik).
  - Carousel: **4–6 slide** (Slide 1 hook + foto produk bersih + harga; Slide 2–4 masalah & demo manfaat; Slide 5–6 harga & CTA).
- **Struktur Konten:**
  1. **Hook (0–3 detik / Slide 1):** Tunjukkan produk langsung beraksi + tekankan masalah sepele atau harga murah yang bikin kaget (misal: *"Cuma belasan ribu tapi bikin meja langsung rapi?"*).
  2. **Demo / Keunggulan Produk (3–20 detik):** Perlihatkan cara pakai, ukuran/bahan singkat, dan hasil before–after nyata. Fokus 2–3 poin terkuat saja.
  3. **Harga/Promo & CTA Jelas (5 detik terakhir):** Sebut rentang harga ("cuma belasan ribu / di bawah 30 ribuan"), ingatkan stok/voucher, arahkan ke keranjang kuning (TikTok) atau keranjang oranye (Shopee).
- **Gaya Visual Umum (Video/Gambar):**
  - **Rasio:** Vertikal 9:16 untuk video pendek; produk harus selalu terlihat jelas.
  - **Hook visual:** Close-up produk saat dipakai, bukan sekadar foto katalog statis.
  - **Teks layar (on-screen text):** Besar, kontras tinggi (teks putih/kuning dengan outline/background gelap), posisi aman (tidak tertutup UI kanan/bawah TikTok & Shopee).
  - **Highlight harga:** Tampilkan badge harga/estimasi (misal `Rp15.000-an`) dengan jelas.
  - **Audio:** Voiceover natural + backsound trending/ringan volume rendah (-20 dB s/d -15 dB).
- **Hal yang Dihindari:**
  - Klaim medis/kesehatan berlebihan ("menyembuhkan", "100% ampuh permanen") yang rawan pelanggaran/banned TikTok & Shopee.
  - Menyebut nama platform kompetitor di dalam video/caption (misal menyebut "Shopee" di TikTok atau "TikTok" di Shopee Video — wajib dibedakan saat export/caption!).
  - Watermark platform lain (jangan upload video ber-watermark TikTok ke Shopee Video atau sebaliknya).
  - Menyebut harga eksak yang berubah-ubah tanpa kata "mulai dari / sekitar / belasan ribu" (karena harga flash sale sering berubah).
  - Produk dengan rating rendah (< 4.6) atau ulasan banyak komplain barang rusak.

## Katalog Style (Detail per Style)

| Nama Style | File Detail | Cocok Untuk | Video Acuan |
|---|---|---|---|
| **etalase polaroid elegan** | [`styles/style-etalase-polaroid-elegan.md`](styles/style-etalase-polaroid-elegan.md) | Produk hadiah, dekorasi, dan produk yang nilai utamanya ada pada tampilan | `preferensi/promo-foto-produk.mp4` |
| **studio racun pop** | [`styles/style-studio-racun-pop.md`](styles/style-studio-racun-pop.md) | Makanan, minuman, dan produk berwarna yang bisa ditampilkan lewat visual dinamis | `preferensi/iklan-foto.mp4` |
| **demo rumah apa adanya** | [`styles/style-demo-rumah-apa-adanya.md`](styles/style-demo-rumah-apa-adanya.md) | Barang fungsional yang manfaatnya perlu dibuktikan lewat cara pakai atau hasil langsung | `preferensi/6285795903747_s_whatsapp_net-AC71E56ED6CE9794DD5325285ED8BBF2.mp4` |

## Cara Memanggil Style

1. Sebutkan nama style persis di brief atau prompt produksi (misal: `style_visual: "demo rumah apa adanya"`).
2. Jika tidak disebutkan, pilih satu style di tabel **Katalog Style** yang paling cocok dengan jenis produk dan jelaskan singkat alasannya pada rencana produksi.
3. Agent **wajib** membaca aturan dasar di file ini **dan** membuka file detail `styles/style-<nama>.md` terkait. Status performa `proven`/`avoid` tetap mengikuti data di `learnings.md`.
4. Untuk menambah style baru, buat file `styles/style-<nama>.md` lalu daftarkan barisnya pada tabel **Katalog Style** di atas.
