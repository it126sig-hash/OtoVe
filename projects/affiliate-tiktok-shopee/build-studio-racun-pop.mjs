import fs from "node:fs";
import path from "node:path";

const WORK_DIR = path.resolve("projects/affiliate-tiktok-shopee/raw/studio_racun_pop");
const GSAP_PATH = path.resolve("node_modules/gsap/dist/gsap.min.js");
const PRODUCT_IMG = path.join(WORK_DIR, "product_cutout.png");

const gsapCode = fs.readFileSync(GSAP_PATH, "utf8");
const productDataUri = `data:image/png;base64,${fs.readFileSync(PRODUCT_IMG).toString("base64")}`;

function buildHtml({ variant, duration, ctaText, ctaSub, ctaColor, ctaTextColor }) {
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body {
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background: #6b2e0a;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  }
  #root {
    position: relative;
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background: radial-gradient(circle at 50% 44%, #c4651a 0%, #863c0d 55%, #4e1f05 100%);
  }

  /* Pancaran radial berputar (sunburst) ala studio racun pop */
  .sunburst-wrap {
    position: absolute;
    left: 50%;
    top: 44%;
    width: 2400px;
    height: 2400px;
    margin-left: -1200px;
    margin-top: -1200px;
    opacity: 0.34;
    z-index: 1;
  }
  .sunburst {
    width: 100%;
    height: 100%;
    background: repeating-conic-gradient(
      from 0deg,
      rgba(255, 214, 130, 0.55) 0deg 10deg,
      transparent 10deg 22.5deg
    );
  }

  /* Meja kayu cokelat hangat di bawah panggung */
  .table-surface {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 760px;
    background: linear-gradient(180deg, #8b4c1e 0%, #6d3812 35%, #4d2409 100%);
    border-top: 6px solid rgba(255, 206, 145, 0.25);
    z-index: 2;
  }
  .table-grain {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      rgba(0,0,0,0.06) 0px,
      rgba(0,0,0,0.06) 3px,
      transparent 3px,
      transparent 28px
    );
  }

  /* Alas panggung bundar 3D di tengah */
  .podium-wrap {
    position: absolute;
    left: 50%;
    top: 1085px;
    transform: translateX(-50%);
    width: 720px;
    height: 200px;
    z-index: 4;
  }
  .podium-shadow {
    position: absolute;
    left: 50%;
    top: 86px;
    transform: translateX(-50%);
    width: 740px;
    height: 135px;
    border-radius: 50%;
    background: radial-gradient(ellipse at center, rgba(25, 10, 2, 0.62) 0%, rgba(25, 10, 2, 0) 72%);
  }
  .podium-side {
    position: absolute;
    left: 50%;
    top: 40px;
    transform: translateX(-50%);
    width: 660px;
    height: 120px;
    border-radius: 50%;
    background: linear-gradient(180deg, #d9481a 0%, #a82d0b 100%);
    box-shadow: 0 14px 30px rgba(0,0,0,0.35);
  }
  .podium-top {
    position: absolute;
    left: 50%;
    top: 10px;
    transform: translateX(-50%);
    width: 660px;
    height: 112px;
    border-radius: 50%;
    background: radial-gradient(ellipse at 50% 42%, #fffdf7 0%, #fce8be 72%, #f1cc86 100%);
    border: 4px solid #fff8e6;
  }

  /* Efek cahaya warm white yang memancar dari lampu saat aktif */
  .led-glow {
    position: absolute;
    left: 50%;
    top: 830px;
    transform: translate(-50%, -50%);
    width: 760px;
    height: 520px;
    border-radius: 50%;
    background: radial-gradient(ellipse at center, rgba(255, 240, 185, 0.85) 0%, rgba(255, 210, 105, 0.35) 45%, rgba(255, 180, 60, 0) 75%);
    z-index: 5;
    opacity: 0.25;
  }

  /* Produk utama besar & terpusat */
  .product-stage {
    position: absolute;
    left: 50%;
    top: 560px;
    transform: translateX(-50%);
    width: 860px;
    height: 640px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 6;
  }
  .product-img {
    width: 840px;
    height: 840px;
    object-fit: contain;
    filter: drop-shadow(0 30px 28px rgba(45, 18, 4, 0.55));
  }

  /* Kapsul putih di atas ala iklan-foto.mp4 */
  .capsule-stage {
    position: absolute;
    left: 50%;
    top: 230px;
    transform: translateX(-50%);
    width: 960px;
    display: flex;
    flex-direction: column;
    align-items: center;
    z-index: 10;
  }
  .capsule {
    position: absolute;
    top: 0;
    padding: 24px 48px;
    border-radius: 999px;
    background: #ffffff;
    color: #18130e;
    font-size: 56px;
    font-weight: 900;
    letter-spacing: -1px;
    line-height: 1.1;
    white-space: nowrap;
    box-shadow: 0 14px 36px rgba(38, 14, 2, 0.42);
    opacity: 0;
  }
  .capsule .accent {
    color: #e03116;
  }
  .sub-pill {
    position: absolute;
    top: 132px;
    padding: 12px 30px;
    border-radius: 999px;
    background: rgba(24, 16, 10, 0.72);
    border: 2px solid rgba(255, 224, 140, 0.55);
    color: #fff6df;
    font-size: 32px;
    font-weight: 700;
    white-space: nowrap;
    opacity: 0;
  }

  /* Ilustrasi vektor pendukung di sekitar produk (satu beat per waktu) */
  .prop-layer {
    position: absolute;
    inset: 0;
    z-index: 8;
    pointer-events: none;
  }
  .prop-card {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 20px 30px;
    border-radius: 28px;
    background: #fffaf0;
    color: #1c150e;
    font-size: 34px;
    font-weight: 900;
    border: 4px solid #2b180a;
    box-shadow: 0 14px 28px rgba(35, 12, 2, 0.42);
    opacity: 0;
  }
  .prop-icon {
    width: 66px;
    height: 66px;
    flex-shrink: 0;
  }

  /* Posisi aman ilustrasi (tidak menabrak UI kanan/bawah TikTok & Shopee) */
  #prop-magnet-1 { left: 78px; top: 1275px; }
  #prop-magnet-2 { right: 98px; top: 1390px; }

  #prop-sensor-waves {
    position: absolute;
    left: 655px;
    top: 720px;
    width: 240px;
    height: 240px;
    opacity: 0;
  }
  #prop-sensor-card { left: 90px; top: 1295px; }

  #prop-usb-1 { left: 82px; top: 1280px; }
  #prop-usb-2 { right: 110px; top: 1395px; }

  /* Kartu Harga & CTA akhir */
  .cta-wrap {
    position: absolute;
    left: 50%;
    top: 1255px;
    transform: translateX(-50%);
    width: 880px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    z-index: 12;
    opacity: 0;
  }
  .price-pill {
    padding: 16px 40px;
    border-radius: 999px;
    background: #1a130d;
    border: 4px solid #ffd447;
    color: #ffd447;
    font-size: 46px;
    font-weight: 900;
    box-shadow: 0 12px 28px rgba(0,0,0,0.4);
  }
  .cta-btn {
    width: 100%;
    padding: 28px 42px;
    border-radius: 32px;
    background: ${ctaColor};
    color: ${ctaTextColor};
    text-align: center;
    border: 4px solid #ffffff;
    box-shadow: 0 18px 40px rgba(0,0,0,0.45);
  }
  .cta-btn-main {
    font-size: 44px;
    font-weight: 900;
    line-height: 1.12;
  }
  .cta-btn-sub {
    margin-top: 6px;
    font-size: 26px;
    font-weight: 700;
    opacity: 0.92;
  }
</style>
<script>${gsapCode}</script>
</head>
<body>
  <div
    id="root"
    data-composition-id="main"
    data-start="0"
    data-duration="${duration}"
    data-width="1080"
    data-height="1920"
  >
    <!-- Latar radial berputar -->
    <div class="sunburst-wrap" id="sunburst">
      <div class="sunburst"></div>
    </div>

    <!-- Meja kayu -->
    <div class="table-surface"><div class="table-grain"></div></div>

    <!-- Panggung bundar 3D -->
    <div class="podium-wrap" id="podium">
      <div class="podium-shadow"></div>
      <div class="podium-side"></div>
      <div class="podium-top"></div>
    </div>

    <!-- Cahaya lampu -->
    <div class="led-glow" id="ledGlow"></div>

    <!-- Produk Hero Cutout -->
    <div class="product-stage" id="productStage">
      <img class="product-img" id="productImg" src="${productDataUri}" alt="Lampu LED Sensor Gerak" />
    </div>

    <!-- Kapsul Teks Atas (berubah per beat) -->
    <div class="capsule-stage">
      <div class="capsule" id="cap1">cuma <span class="accent">belasan ribu?</span></div>
      <div class="sub-pill" id="sub1">Lemari gelap langsung terang otomatis!</div>

      <div class="capsule" id="cap2">Lampu LED <span class="accent">Sensor Gerak</span></div>
      <div class="sub-pill" id="sub2">Tempel magnet • Rechargeable USB</div>

      <div class="capsule" id="cap3">tinggal <span class="accent">tempel magnet!</span></div>
      <div class="sub-pill" id="sub3">Tanpa bor, tanpa paku, tanpa kabel</div>

      <div class="capsule" id="cap4">lewat langsung <span class="accent">nyala!</span></div>
      <div class="sub-pill" id="sub4">Otomatis mati sendiri saat ditinggal</div>

      <div class="capsule" id="cap5">tinggal <span class="accent">copot & cas USB</span></div>
      <div class="sub-pill" id="sub5">Hemat tanpa bolak-balik beli baterai</div>

      <div class="capsule" id="cap6">mulai <span class="accent">Rp15.000-an!</span></div>
    </div>

    <!-- Ilustrasi Vektor Pendukung per Beat -->
    <div class="prop-layer">
      <!-- Beat 3: Magnet & Tanpa Bor -->
      <div class="prop-card" id="prop-magnet-1">
        <svg class="prop-icon" viewBox="0 0 64 64" fill="none">
          <path d="M16 14v20c0 9 7 16 16 16s16-7 16-16V14" stroke="#E03116" stroke-width="10" stroke-linecap="round"/>
          <rect x="10" y="10" width="12" height="10" rx="2" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.5"/>
          <rect x="42" y="10" width="12" height="10" rx="2" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.5"/>
        </svg>
        <span>Magnet Kuat</span>
      </div>
      <div class="prop-card" id="prop-magnet-2">
        <svg class="prop-icon" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="24" fill="#FEE2E2" stroke="#E03116" stroke-width="4"/>
          <path d="M22 22l20 20M42 22L22 42" stroke="#E03116" stroke-width="6" stroke-linecap="round"/>
        </svg>
        <span>Tanpa Bor & Kabel</span>
      </div>

      <!-- Beat 4: Gelombang Sensor PIR -->
      <svg id="prop-sensor-waves" viewBox="0 0 240 240" fill="none">
        <path d="M75 120a45 45 0 0 1 90 0" stroke="#FFE066" stroke-width="10" stroke-linecap="round"/>
        <path d="M48 120a72 72 0 0 1 144 0" stroke="#FFD43B" stroke-width="9" stroke-linecap="round" opacity="0.82"/>
        <path d="M22 120a98 98 0 0 1 196 0" stroke="#FFF3BF" stroke-width="8" stroke-linecap="round" opacity="0.58"/>
      </svg>
      <div class="prop-card" id="prop-sensor-card">
        <svg class="prop-icon" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="14" fill="#FFD43B" stroke="#92400E" stroke-width="3.5"/>
          <path d="M32 6v8M32 50v8M6 32h8M50 32h8M14 14l6 6M44 44l6 6M50 14l-6 6M20 44l-6 6" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
        </svg>
        <span>Sensor Gerak Otomatis</span>
      </div>

      <!-- Beat 5: USB Rechargeable -->
      <div class="prop-card" id="prop-usb-1">
        <svg class="prop-icon" viewBox="0 0 64 64" fill="none">
          <rect x="18" y="14" width="28" height="24" rx="5" fill="#E2E8F0" stroke="#1E293B" stroke-width="3.5"/>
          <rect x="24" y="38" width="16" height="10" rx="2" fill="#334155"/>
          <path d="M32 48v10" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
          <path d="M26 22h4M34 22h4" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
        </svg>
        <span>Cas Ulang USB</span>
      </div>
      <div class="prop-card" id="prop-usb-2">
        <svg class="prop-icon" viewBox="0 0 64 64" fill="none">
          <rect x="8" y="20" width="42" height="24" rx="6" fill="#DCFCE7" stroke="#15803D" stroke-width="4"/>
          <rect x="50" y="26" width="6" height="12" rx="2" fill="#15803D"/>
          <rect x="14" y="26" width="30" height="12" rx="3" fill="#22C55E"/>
        </svg>
        <span>Hemat Baterai</span>
      </div>
    </div>

    <!-- CTA Akhir -->
    <div class="cta-wrap" id="ctaWrap">
      <div class="price-pill">Mulai Rp15.000-an</div>
      <div class="cta-btn">
        <div class="cta-btn-main">${ctaText}</div>
        <div class="cta-btn-sub">${ctaSub}</div>
      </div>
    </div>
  </div>

  <script>
    const tl = gsap.timeline({ paused: true });

    // Rotasi sunburst halus sepanjang video
    tl.to("#sunburst", { rotation: 110, duration: ${duration}, ease: "none" }, 0);

    // Gerak mengambang halus produk sepanjang video (looping sine)
    for (let t = 0.8; t < ${duration} - 1; t += 2.4) {
      tl.to("#productImg", { y: -16, rotation: 1.5, duration: 1.2, ease: "sine.inOut" }, t)
        .to("#productImg", { y: 4, rotation: -1.2, duration: 1.2, ease: "sine.inOut" }, t + 1.2);
    }

    // BEAT 1 (0.0 - 4.5s): Hook "cuma belasan ribu?" + Produk jatuh memantul ke panggung
    tl.fromTo("#podium", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.6)" }, 0.05)
      .fromTo("#productStage", { y: -420, scale: 0.72, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.75, ease: "bounce.out" }, 0.12)
      .fromTo("#cap1", { y: -50, scale: 0.8, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 0.15)
      .fromTo("#sub1", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }, 0.55)
      .to("#ledGlow", { opacity: 0.72, scale: 1.1, duration: 0.5, ease: "power2.out" }, 1.6)
      .to(["#cap1", "#sub1"], { opacity: 0, y: -25, duration: 0.3 }, 4.2);

    // BEAT 2 (4.5 - 8.5s): Kenalin produk
    tl.fromTo("#cap2", { y: 35, scale: 0.85, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 4.5)
      .fromTo("#sub2", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 4.9)
      .to("#productStage", { scale: 1.07, duration: 0.6, ease: "power2.out" }, 4.6)
      .to("#productStage", { scale: 1.0, duration: 0.6, ease: "power2.inOut" }, 7.6)
      .to(["#cap2", "#sub2"], { opacity: 0, y: -25, duration: 0.3 }, 8.2);

    // BEAT 3 (8.5 - 13.7s): Pasang Magnet (ilustrasi magnet masuk bergantian)
    tl.fromTo("#cap3", { y: 35, scale: 0.85, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 8.55)
      .fromTo("#sub3", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 8.95)
      .fromTo("#prop-magnet-1", { x: -120, opacity: 0, rotation: -6 }, { x: 0, opacity: 1, rotation: -2, duration: 0.5, ease: "back.out(1.6)" }, 9.5)
      .fromTo("#prop-magnet-2", { x: 120, opacity: 0, rotation: 6 }, { x: 0, opacity: 1, rotation: 2, duration: 0.5, ease: "back.out(1.6)" }, 10.7)
      .to(["#cap3", "#sub3", "#prop-magnet-1", "#prop-magnet-2"], { opacity: 0, y: -20, duration: 0.35 }, 13.3);

    // BEAT 4 (13.7 - 18.8s): Sensor Gerak Otomatis (gelombang sensor + glow menyala terang!)
    tl.fromTo("#cap4", { y: 35, scale: 0.85, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 13.7)
      .fromTo("#sub4", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 14.1)
      .fromTo("#prop-sensor-waves", { scale: 0.5, opacity: 0 }, { scale: 1.15, opacity: 1, duration: 0.6, ease: "power2.out" }, 14.4)
      .to("#ledGlow", { opacity: 1.0, scale: 1.32, duration: 0.45, ease: "power2.out" }, 14.5)
      .to("#prop-sensor-waves", { scale: 0.95, opacity: 0.65, duration: 0.5 }, 15.2)
      .to("#prop-sensor-waves", { scale: 1.18, opacity: 1, duration: 0.5 }, 15.8)
      .fromTo("#prop-sensor-card", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, 14.8)
      .to("#ledGlow", { opacity: 0.45, scale: 1.0, duration: 0.5 }, 18.2)
      .to(["#cap4", "#sub4", "#prop-sensor-waves", "#prop-sensor-card"], { opacity: 0, duration: 0.35 }, 18.4);

    // BEAT 5 (18.8 - 23.6s): Cas USB
    tl.fromTo("#cap5", { y: 35, scale: 0.85, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 18.8)
      .fromTo("#sub5", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 19.2)
      .fromTo("#prop-usb-1", { x: -120, opacity: 0, rotation: -5 }, { x: 0, opacity: 1, rotation: -1.5, duration: 0.5, ease: "back.out(1.6)" }, 20.1)
      .fromTo("#prop-usb-2", { x: 120, opacity: 0, rotation: 5 }, { x: 0, opacity: 1, rotation: 1.5, duration: 0.5, ease: "back.out(1.6)" }, 21.1)
      .to(["#cap5", "#sub5", "#prop-usb-1", "#prop-usb-2"], { opacity: 0, duration: 0.35 }, 23.2);

    // BEAT 6 (23.6 - akhir): Harga & CTA
    tl.fromTo("#cap6", { y: -40, scale: 0.78, opacity: 0 }, { y: 0, scale: 1.04, opacity: 1, duration: 0.5, ease: "back.out(1.8)" }, 23.6)
      .to("#ledGlow", { opacity: 0.88, scale: 1.2, duration: 0.5 }, 23.7)
      .fromTo("#ctaWrap", { y: 90, scale: 0.88, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.6)" }, 24.0)
      .to("#ctaWrap", { scale: 1.04, duration: 0.45, ease: "sine.inOut" }, 26.0)
      .to("#ctaWrap", { scale: 1.0, duration: 0.45, ease: "sine.inOut" }, 26.45);

    window.__timelines = window.__timelines || {};
    window.__timelines["main"] = tl;
    tl.seek(0);
  </script>
</body>
</html>`;
}

const variants = [
  {
    variant: "tiktok",
    dir: path.join(WORK_DIR, "hf-comp-tiktok"),
    duration: 29.0,
    ctaText: "Cek Keranjang Kuning 👇",
    ctaSub: "Mumpung stok aman & harga mulai belasan ribu!",
    ctaColor: "#FFD447",
    ctaTextColor: "#1A130D",
  },
  {
    variant: "shopee",
    dir: path.join(WORK_DIR, "hf-comp-shopee"),
    duration: 29.5,
    ctaText: "Klik Keranjang Oranye ↙️",
    ctaSub: "Mumpung masih ada voucher gratis ongkir!",
    ctaColor: "#EE4D2D",
    ctaTextColor: "#FFFFFF",
  },
];

for (const v of variants) {
  fs.mkdirSync(v.dir, { recursive: true });
  fs.writeFileSync(path.join(v.dir, "index.html"), buildHtml(v), "utf8");
  console.log("Built HyperFrames composition:", path.relative(process.cwd(), path.join(v.dir, "index.html")));
}
