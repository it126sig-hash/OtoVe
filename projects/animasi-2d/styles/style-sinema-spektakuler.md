# Guideline & aturan style visual: Sinema Spektakuler

- **Project:** `animasi-2d`
- **Nama style:** `Sinema Spektakuler`
- **Video acuan:** `projects/animasi-2d/preferensi/sinematik.mp4`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

---

## 1. Hasil analisis video acuan (`sinematik.mp4`)

### Spesifikasi teknis file acuan vs target produksi

| Parameter | File acuan (`sinematik.mp4`) | Target produksi (`animasi-2d`) |
|---|---|---|
| Rasio aspek | 9:16 vertikal | 9:16 vertikal |
| Resolusi | 540 × 960 (preview) | **1080 × 1920** (wajib untuk render final) |
| Frame rate | 30 fps | 30 fps |
| Durasi | 6,00 detik (180 frame) — cuplikan hook / loop | 25–45 detik (maks. 60 detik khusus storytelling) |
| Audio | Tidak ada stream audio (visual-only) | Edge TTS (`id-ID-ArdiNeural`) + SFX sinkron + ambience tipis |

### Bedah arsitektur visual (6 layer kedalaman 2.5D)

Video acuan membangun kesan megah dan imersif bukan lewat detail rumit yang ramai, melainkan lewat **ilustrasi 2D semi-painterly tanpa outline hitam tebal** yang disusun menjadi 6 lapisan kedalaman dengan gerak parallax halus:

1. **Layer 1 — Gradien langit atmosferik (paling belakang):** transisi vertikal dua suhu warna — ungu badai dingin di atas menuju magenta, jingga hangat, dan kuning keemasan di garis horizon.
2. **Layer 2 — Awan badai volumetrik:** gumpalan awan ungu gelap bergaya sapuan lembut (*painterly*) di 55% bagian atas frame yang bergerak pelan secara kontinu.
3. **Layer 3 — Siluet kota jauh (*background haze*):** deretan gedung tipis bernuansa peach-lavender yang menyatu dengan kabut emas horizon.
4. **Layer 4 — Subjek hero monumental (tengah mati / *dead center*):** satu menara tinggi simetris tepat di sumbu tengah horizontal (`x = 50%`), menjulang dari tepi bawah hingga `y ≈ 33%`. Pencahayaan dua arah: sisi depan menangkap bias jingga-magenta dari horizon, sisi samping lebih gelap keunguan, ditambah titik jendela menyala halus.
5. **Layer 5 — Siluet kota menengah + detail skala:** gedung berwarna plum-mauve lengkap dengan siluet *tower crane* bergaris tipis untuk mempertegas skala raksasa subjek utama.
6. **Layer 6 — Siluet foreground + kabut pemisah:** siluet bangunan sangat gelap (`#2F1A37`) di 12% bawah frame dengan *rim light* tipis dan kabut hangat di belakangnya. Layer ini bergeser sedikit lebih cepat secara horizontal dibanding layer belakang sehingga tercipta ilusi kamera bergerak (2.5D parallax).

### Bedah ritme & timing (180 frame / 30 fps)

Hasil pengukuran luminansi dan perubahan frame menunjukkan pola pacing yang **terakselerasi** (*escalating cadence*):

| Waktu | Frame | Kejadian visual | Jeda dari beat sebelumnya |
|---|---|---|---|
| `0.00s` | 0 | Sambaran petir pertama + counter **`1×`** langsung muncul (tanpa intro kosong) | — |
| `0.90s` | 27 | Sambaran **`2×`** + flash awan & puncak menara | 0,90 detik |
| `1.80s` | 54 | Sambaran **`3×`** | 0,90 detik |
| `2.47s` | 74 | Sambaran **`4×`** (hujan miring terlihat jelas saat kilat menyala) | 0,67 detik (mulai cepat) |
| `2.97s` | 89 | Sambaran **`5×`** | 0,50 detik (memuncak) |
| `3.80s` | 114 | Sambaran **`6×`** (didahului kilat horizontal di awan atas) | 0,83 detik |
| `4.30s` | 129 | Sambaran **`7×`** | 0,50 detik |
| `4.37s–4.53s` | 131–136 | Stempel merah **`MITOS`** menghantam tengah frame (*impact slam* + *settle*) | +0,07 detik setelah `7×` |
| `5.47s` | 164 | Sambaran **`8×`** (flash klimaks besar — aksi tetap hidup setelah kesimpulan) | 1,17 detik |

### Ciri khas efek cahaya (reactive lighting)

Setiap sambaran petir bukan sekadar garis putih tempelan, melainkan rangkaian **3 reaksi cahaya serentak** selama 3–4 frame (`0,10–0,13 detik`):
1. **Cloud bloom:** pendar cahaya putih-lavender lembut menerangi bagian dalam awan di sepanjang jalur kilat.
2. **Surface relighting:** badan menara dan siluet terdekat ikut berubah terang/dingin sekejap saat flash mencapai puncak.
3. **Impact spark & decay:** titik cahaya putih pekat + percikan listrik kecil di ujung antena yang memudar perlahan selama 6–10 frame setelah kilat padam.

---

## 2. Aturan komposisi & tata letak (kanvas 1080 × 1920)

| Zona vertikal | Rentang Y | Pixel (1920px) | Fungsi & aturan |
|---|---|---|---|
| Margin aman atas | `0%–14%` | `0–268 px` | Kosong dari teks penting (cadangan UI atas TikTok & awan pembuka). |
| Zona hook headline | `15%–28%` | `288–538 px` | Pertanyaan/klaim hook utama di tengah (`x: 16%–84%`). Wajib kontras tinggi terhadap langit gelap. |
| Zona aksi langit & counter | `28%–46%` | `538–883 px` | Area kilat/fenomena langit dan posisi counter angka di sisi kanan subjek utama (`x ≈ 58%–74%`). |
| Zona hero & verdict stamp | `33%–72%` | `634–1382 px` | Subjek monumental tepat di tengah (`x = 50%`). Jika memakai stempel kesimpulan, letakkan di `y: 47%–64%`. |
| Zona horizon & caption lanjutan | `68%–84%` | `1306–1613 px` | Pita cahaya hangat horizon. Untuk video penuh 25–45 detik, caption narasi (Whisper) diletakkan di area `72%–80%` setelah hook selesai agar aman dari UI bawah TikTok. |
| Siluet foreground & safe bottom | `85%–100%` | `1632–1920 px` | Siluet gelap penyeimbang visual. Dilarang menaruh teks penting di bawah `82%` (tertutup deskripsi/tombol TikTok) atau di sisi kanan `x > 84%` (tertutup tombol like/comment/share). |

**Aturan komposisi wajib:**
- Pertahankan **satu titik fokus monumental** per scene (menara, planet, gunung, kapal, ombak, siluet manusia kecil di depan objek raksasa).
- Sisakan ruang bernapas (*negative space*) di langit atas agar teks hook langsung terbaca dalam 1 detik tanpa kotak latar.
- Gunakan minimal **3 bidang kedalaman** (*background*, *midground/hero*, *foreground*) yang dipisahkan oleh kontras terang-gelap dan kabut tipis (*atmospheric haze*).

---

## 3. Aturan warna & gaya ilustrasi

### Palet acuan (mood Badai Senja — `sinematik.mp4`)

| Peran warna | Kode hex | Pemakaian |
|---|---|---|
| Langit atas | `#744587` | Dasar langit paling atas |
| Awan badai gelap | `#4E2966` | Kontras awan & pelindung keterbacaan teks putih |
| Transisi senja magenta | `#D06BA6` | Tepi awan kena cahaya & gradasi langit tengah |
| Horizon jingga hangat | `#FFAC7C` | Gradasi langit bawah & pantulan hangat pada subjek |
| Cahaya emas horizon | `#FDF882` | Sumber cahaya latar (*backlight*) di belakang skyline |
| Sisi terang hero | `#C44E78` → `#FFAC7C` | Permukaan subjek yang menghadap pendar horizon |
| Sisi gelap hero | `#5D3B6E` / `#B23D73` | Sisi bayangan subjek agar terasa berdimensi |
| Siluet kota menengah | `#89506D` | Lapisan kota midground & crane skala |
| Siluet foreground | `#2F1A37` | Bingkai bawah paling gelap untuk kedalaman |
| Kilat & bloom cahaya | `#FFFFFF` + `#FFF6FF` | Inti kilat, percikan, dan pendar awan |
| Aksen stempel / penegas | `#DC2626` | Stempel `MITOS` / `FAKTA` / penanda peringatan |

### Aturan gaya gambar
1. **Dilarang memakai outline hitam tebal** ala komik atau kartun flat. Bentuk dibedakan lewat kontras nilai terang-gelap (*value*), gradien lembut, dan *rim light*.
2. **Wajib kontras dua suhu warna (*warm vs cool*):** padukan langit atas yang gelap/dingin dengan cahaya horizon/sumber energi yang hangat/terang (atau sebaliknya) agar frame langsung terasa sinematik.
3. **Boleh adaptasi palet sesuai topik**, asalkan tetap menjaga struktur gelap-di-atas + sumber cahaya kontras + minimal 3 tingkat kedalaman siluet:
   - *Fenomena langit / badai / kota:* Ungu-Magenta × Jingga-Emas (palet acuan).
   - *Luar angkasa / sains kosmik:* Indigo pekat `#0B1026` × Sian-Biru nebula `#38BDF8` × Emas bintang `#FDE68A`.
   - *Laut dalam / sejarah / misteri:* Teal gelap `#0F2937` × Cahaya permukaan `#67E8F9` × Aksen amber `#F59E0B`.
   - *Sejarah epik / gurun / gunung:* Slate gelap `#1E1B2E` × Merah-Oker senja `#EA580C` × Kuning pasir `#FCD34D`.

---

## 4. Aturan tipografi, counter & elemen grafis

### A. Hook headline (bagian atas)
- **Font:** Geometric/humanist sans-serif tebal (`Montserrat Bold` / `Plus Jakarta Sans Bold` / `Inter Bold`).
- **Warna:** Putih murni `#FFFFFF`.
- **Panjang teks:** Maksimal **6–8 kata**, dipecah menjadi **2–3 baris rapi** (2–3 kata per baris), rata tengah.
- **Keterbacaan:** **Jangan gunakan kotak/pill latar belakang** dan **jangan pakai stroke hitam kartun**. Gunakan *soft dark drop shadow* berlapis (`0 4px 18px rgba(18, 6, 30, 0.85)`, `0 1px 4px rgba(0, 0, 0, 0.9)`).
- **Perilaku:** Diam stabil sebagai jangkar baca saat latar di belakangnya bergerak dramatis.

### B. Dynamic counter / angka skala
- **Fungsi:** Memperkuat rasa skala, pengulangan, jarak, atau intensitas (`1×`–`8×`, `300.000 km/s`, `100 meter`, `1.000 tahun`).
- **Font:** Sans-serif semi-condensed bold dengan `font-variant-numeric: tabular-nums` agar lebar angka tidak bergeser saat berubah.
- **Hierarki:** Angka utama besar (`~96–120px` di kanvas 1080p), simbol/satuan (`×`, `%`, `m`) sekitar `55–65%` ukuran angka.
- **Animasi:** Setiap angka naik, picu *impact pop* (`scale: 1.35 → 1.0`, durasi `0.12–0.15s`, `ease: "power3.out"`) tepat pada frame kejadian visual (misal frame kilat menyambar).

### C. Stempel kesimpulan (`MITOS` / `FAKTA` / label tegas) — opsional
- Hanya dipakai jika topik memang memuat **uji klaim, plot twist, atau kesimpulan tegas** (jangan dipaksakan pada topik sejarah/keajaiban alam yang tidak sedang membantah klaim).
- **Bentuk:** Bingkai persegi panjang ganda (*double rounded border*), teks kapital condensed bold, sudut miring `-5°` s.d. `-7°`.
- **Tekstur:** Semi-transparan dengan tekstur tinta *grunge/distressed* (objek hero di belakangnya tetap terlihat menembus stempel — jangan dibuat blok merah solid yang menutupi ilustrasi).
- **Animasi masuk (*impact slam*):**
  - Frame 0: bayangan tipis di `scale: 1.25`, `opacity: 0.2`.
  - Frame 1–2 (`0.03–0.07s`): menghantam ke `scale: 1.08`, `opacity: 1`.
  - Frame 3–6 (`0.10–0.20s`): memantul turun & stabil ke `scale: 1.0` disertai sedikit percikan tinta + *camera micro-shake* `3–5px` selama 2–3 frame.

### D. Integrasi caption narasi (video penuh 25–45 detik)
- Pada 0–4 detik pertama (fase hook visual), biarkan **hook headline atas** menjadi satu-satunya teks besar; tunda caption bawah atau sinkronkan agar tidak menduplikasi kalimat yang sama persis secara bertumpuk.
- Saat masuk penjelasan/body (`> 4 detik`), sembunyikan/transisikan headline atas lalu tampilkan caption Whisper ringkas (3–5 kata/baris) di zona aman bawah (`y ≈ 72%–80%`), tetap memakai tipografi bersih + bayangan lembut (atau highlight kuning lembut `#FDE68A` / `#F59E0B` pada kata kunci).

---

## 5. Aturan gerak, pacing & VFX (HyperFrames + GSAP)

1. **Aturan Frame-0 (Zero Dead Air):** Efek aksi pertama (kilat pertama, objek muncul, ledakan cahaya, atau counter `1×`) wajib terjadi pada `0.00–0.20 detik`. Jangan pernah membuka dengan layar statis menunggu narasi.
2. **Atmosfer Hidup Berkelanjutan (*Living Canvas*):** Bahkan saat jeda antar-aksi, minimal 2 lapisan lingkungan harus terus bergerak halus:
   - Awan bergeser pelan (`8–20px` per 6 detik).
   - Parallax horizontal/zoom halus pada siluet foreground vs midground (`translate3d` dengan rasio kecepatan berbeda, misal foreground `1.0x`, midground `0.45x`, hero `0.15x` atau `scale: 1.0 → 1.04`).
   - Partikel lingkungan (hujan miring tipis, debu bercahaya, kabut tipis, atau percikan).
3. **Variasi Organik di Setiap Beat:** Jika efek berulang (seperti petir menyambar 8 kali), **wajib variasikan path SVG, arah datang (kiri/tengah/kanan), dan intensitas flash** di tiap sambaran — jangan pernah me-loop 1 bentuk petir yang identik.
4. **Pacing Bereskalasi:** Untuk urutan repetisi atau perbandingan skala, mulai dengan tempo mudah dicerna (`~0.8–0.9s` per beat), percepat menjelang klimaks (`~0.5–0.65s`), daratkan punchline/kesimpulan, lalu tutup dengan 1 beat klimaks agar penonton tetap terpaku.
5. **Transisi Antar-Scene (untuk video penuh 25–45 detik):**
   - Gunakan **flash transition** (kilatan cahaya putih-ungu 2–3 frame saat berpindah adegan), **dolly push-in/pull-out**, **whip-pan vertikal menembus awan**, atau **atmospheric cross-dissolve** (`0.35–0.5s`).
   - Hindari transisi panel komik, *slide* kaku seperti PowerPoint, atau pantulan karet (*elastic bounce*) yang merusak suasana megah.
6. **Aturan Teknis HyperFrames:**
   - Semua animasi harus deterministik berdasarkan timeline GSAP (jangan pakai `Math.random()` tanpa seed atau `requestAnimationFrame` bebas agar hasil render 30fps konsisten).
   - Gunakan properti ramah GPU (`transform: translate3d/scale/rotate`, `opacity`, `filter: brightness/drop-shadow` secukupnya) dan pastikan ukuran kanvas `1080×1920`.

---

## 6. Aturan audio & penulisan naskah (untuk Writer & Editor)

### Panduan Writer (kapan memilih style ini)
- **Cocok untuk:** Fun fact berskala besar, fenomena alam, luar angkasa, sejarah epik, uji mitos ilmiah, dan pertanyaan pembuka yang memicu rasa takjub atau tegang.
- **Struktur naskah ideal (25–45 detik):**
  1. **0–5 detik (Hook Visual Sinematik):** Pertanyaan/klaim tajam 1 kalimat + demonstrasi visual bereskalasi (seperti counter `1×`→`8×` + stempel `MITOS`).
  2. **5–25 detik (Penjelasan Fakta & Skala):** 2–3 scene sinematik baru yang menjelaskan *mengapa* hal itu terjadi dengan perbandingan visual berskala besar.
  3. **25–38 detik (Klimaks / Fakta Penutup + CTA):** Satu fakta pemuncak yang bikin melongo + CTA singkat natural di akhir.

### Panduan Audio (melengkapi referensi yang tanpa suara)
- **Voiceover:** Edge TTS `id-ID-ArdiNeural`, rate `+5%` s.d. `+8%` (khusus momen dramatis/kisah agung gunakan `+0%` s.d. `+3%` agar berwibawa).
- **SFX wajib sinkron ke frame:**
  - *Crack / thunder snap* tepat di frame puncak kilat (bukan telat 0,3 detik).
  - *Heavy rubber stamp thud / sub-bass hit* tepat pada frame impact stempel (`MITOS`).
  - *Subtle tick / rise* tipis saat counter bertambah.
- **Ambience & BGM:** Suara hujan/angin/drone sinematik sangat pelan (`-22` s.d. `-26 LUFS` di bawah VO) agar suara narator tetap jernih di speaker HP.

---

## 7. Ringkasan aturan wajib (DO) & larangan (DON'T)

### Wajib dilakukan (DO)
- Render di **1080 × 1920, 30 fps** sesuai `../style.md`.
- Mulai aksi visual utama langsung di `0.00–0.20s` (Frame-0 Hook).
- Gunakan komposisi **1 hero monumental di tengah** + minimal **3 layer parallax** + gradasi langit dua suhu warna.
- Pastikan setiap VFX energi (petir, cahaya, ledakan) **memicu reaksi cahaya pada awan dan permukaan subjek**.
- Variasikan bentuk/arah VFX di tiap kemunculan berulang.
- Pertahankan teks hook singkat (maks. 6–8 kata) di area `15%–28%` dengan *soft dark drop shadow*.

### Dilarang dilakukan (DON'T)
- **Jangan** memakai outline hitam tebal, karakter chibi/komik, atau panel kotak bergaris hitam di dalam style ini (itu milik `Panel Komik`).
- **Jangan** menaruh teks di dalam kotak warna solid/pill yang memutus suasana sinematik.
- **Jangan** menempelkan efek kilat/api tanpa mengubah pencahayaan awan dan subjek di sekitarnya.
- **Jangan** membiarkan seluruh frame statis lebih dari 1,5 detik tanpa gerak atmosfer (awan/parallax/partikel).
- **Jangan** menaruh stempel `MITOS` secara solid/opaque hingga menutupi subjek hero, atau memakainya pada topik yang bukan koreksi klaim.
- **Jangan** menaruh teks penting di zona tertutup UI TikTok (`y < 14%`, `y > 82%`, atau `x > 84%`).
- **Jangan** memakai style dramatis ini untuk kisah Islami yang seharusnya hangat/khidmat atau konten humor ringan sehari-hari.

---

## 8. Checklist QA sebelum render final

- [ ] Kanvas 9:16 `1080×1920`, 30 fps, durasi sesuai target `style.md`.
- [ ] Aksi visual pertama sudah menyala di `0.00–0.20s`.
- [ ] Minimal 3 lapisan kedalaman terlihat jelas dengan gerak parallax & atmosfer hidup.
- [ ] Setiap impact/flash memicu reaksi cahaya di latar dan subjek, dengan jalur efek yang bervariasi.
- [ ] Hook headline maks. 3 baris, terbaca jelas tanpa kotak latar, aman dari UI TikTok.
- [ ] Counter/angka (jika ada) memakai *tabular-nums* dan pop sinkron dengan beat impact.
- [ ] Stempel (jika dipakai) semi-transparan, miring `-5°` s.d. `-7°`, dan masuk dengan animasi slam.
- [ ] Audio VO jernih di atas ambience/SFX, dan SFX impact jatuh tepat di frame kejadian.
