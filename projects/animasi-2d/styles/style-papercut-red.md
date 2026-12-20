# Style Detail — Red Paper-cut

- **Project:** `animasi-2d`
- **Nama style:** `Red Paper-cut`
- **Sumber engine:** `vendor/lemo-opuscar/styles/papercut-red/`
- **Status:** Acuan visual & aturan produksi (tetap tunduk pada `../brief.md`, `../style.md`, dan `../learnings.md`)

## Ciri visual

- Seni gunting kertas folk (*window-flower paper-cut*): setiap bentuk adalah potongan kertas merah berongga yang ditempel di atas kertas latar berwarna kontras, dengan bayangan tipis antar lapisan.
- Tidak ada sapuan kuas, gradasi cat, atau garis outline vektor — seluruh detail lahir dari motif guntingan (*sawtooth*, bulan sabit, spiral, lipatan simetris).

## Palet & tipografi

- **Palet:** Merah kertas (`#d2201f` / `#c8102e`) sebagai material utama di atas keluarga kertas latar kontras (kertas beras hangat untuk siang atau indigo gelap untuk malam), plus **aksen emas foil** khusus di satu momen klimaks.
- **Tipografi:** Banner kertas merah gelap dengan serif tegas (*Fraunces SemiBold*) berwarna krem; judul berupa huruf guntingan *yang-cut* yang muncul satu per satu.

## Gerak & transisi

- Karakter bersendi bergerak tegas pada **12 fps** (*pop* / *overshoot* singkat), sedangkan kamera, lipatan, dan serpihan kertas bergerak pada **24 fps**.

## Engine & adaptasi `animasi-2d`

- Ikuti spesifikasi visual di `vendor/lemo-opuscar/styles/papercut-red/STYLE.md`.
- Render kanvas **1080×1920 (9:16)** via **HyperFrames** atau runtime `vendor/lemo-opuscar/core/`.
- Gunakan **Edge TTS** (`id-ID-ArdiNeural`) + **Whisper** untuk narasi Bahasa Indonesia.

## Kapan digunakan (DO)

- Storytelling folk, kisah sejarah/budaya, tradisi, atau fun fact asal-usul sesuatu dengan tampilan ikonik dan sangat kontras di layar HP.

## Hal yang dihindari (DON'T)

- Menyamakan warna kertas latar dengan merah tokoh sehingga siluet menyatu.
- Menambahkan efek cahaya belakang (*backlight*) di sepanjang video (simpan hanya untuk momen spesial).
