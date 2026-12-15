import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const PROJECT_DIR = path.resolve("projects/affiliate-tiktok-shopee");
const RAW_DIR = path.join(PROJECT_DIR, "raw");
const OUT_DIR = path.join(PROJECT_DIR, "output");
const TMP_DIR = path.join(PROJECT_DIR, "raw", "_carousel_html");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error("Chrome/Edge tidak ditemukan. Set env CHROME_PATH.");
}

function imgDataUri(filename) {
  const buf = fs.readFileSync(path.join(RAW_DIR, filename));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

const baseCss = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    background: #141311;
    color: #ffffff;
  }
  .canvas {
    position: relative;
    width: 1080px;
    height: 1350px;
    overflow: hidden;
  }
  .bg-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
  .scrim-top {
    position: absolute;
    inset: 0 0 auto 0;
    height: 460px;
    background: linear-gradient(180deg, rgba(16,14,12,0.82) 0%, rgba(16,14,12,0.45) 55%, rgba(16,14,12,0) 100%);
  }
  .scrim-bottom {
    position: absolute;
    inset: auto 0 0 0;
    height: 520px;
    background: linear-gradient(0deg, rgba(16,14,12,0.92) 0%, rgba(16,14,12,0.62) 55%, rgba(16,14,12,0) 100%);
  }
  .content {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding: 68px 68px 72px 68px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 26px;
    border-radius: 999px;
    font-size: 26px;
    font-weight: 800;
    letter-spacing: 0.4px;
    text-transform: uppercase;
  }
  .pill-yellow {
    background: #FFD447;
    color: #1A1610;
    box-shadow: 0 10px 28px rgba(0,0,0,0.32);
  }
  .pill-dark {
    background: rgba(20, 18, 15, 0.72);
    color: #FFF7E0;
    border: 2px solid rgba(255, 212, 71, 0.55);
    backdrop-filter: blur(8px);
  }
  .page-num {
    padding: 12px 22px;
    border-radius: 999px;
    background: rgba(20, 18, 15, 0.68);
    border: 1.5px solid rgba(255,255,255,0.22);
    font-size: 24px;
    font-weight: 700;
    color: #F5F2EB;
  }
  .headline-lg {
    font-size: 74px;
    font-weight: 900;
    line-height: 1.08;
    letter-spacing: -1.5px;
    color: #FFFFFF;
    text-shadow: 0 6px 26px rgba(0,0,0,0.55);
  }
  .headline-md {
    font-size: 64px;
    font-weight: 900;
    line-height: 1.12;
    letter-spacing: -1px;
    color: #FFFFFF;
    text-shadow: 0 6px 24px rgba(0,0,0,0.55);
  }
  .highlight {
    color: #FFD447;
  }
  .subtext {
    margin-top: 20px;
    font-size: 32px;
    font-weight: 600;
    line-height: 1.38;
    color: #F3EFE6;
    text-shadow: 0 3px 14px rgba(0,0,0,0.65);
  }
  .bottom-row {
    margin-top: 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }
  .price-tag {
    display: inline-flex;
    flex-direction: column;
    padding: 18px 30px;
    border-radius: 24px;
    background: #FFD447;
    color: #1A1610;
    box-shadow: 0 12px 30px rgba(0,0,0,0.4);
  }
  .price-label {
    font-size: 20px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    opacity: 0.8;
  }
  .price-val {
    font-size: 46px;
    font-weight: 900;
    line-height: 1.05;
  }
  .swipe-hint {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 18px 28px;
    border-radius: 999px;
    background: rgba(255,255,255,0.16);
    border: 2px solid rgba(255,255,255,0.35);
    font-size: 26px;
    font-weight: 800;
    color: #FFFFFF;
    backdrop-filter: blur(8px);
  }
  .chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 26px;
  }
  .chip {
    padding: 14px 24px;
    border-radius: 16px;
    background: rgba(255, 250, 238, 0.94);
    color: #1C1915;
    font-size: 26px;
    font-weight: 800;
    box-shadow: 0 8px 22px rgba(0,0,0,0.3);
  }
`;

function wrapHtml(bodyHtml, extraCss = "") {
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<style>${baseCss}${extraCss}</style>
</head>
<body>${bodyHtml}</body>
</html>`;
}

const slides = [
  {
    name: "20261213_lampu-sensor-gerak-carousel_v1_slide1.png",
    html: wrapHtml(`
      <div class="canvas">
        <img class="bg-img" src="${imgDataUri("carousel_slide1_hero.jpg")}" />
        <div class="scrim-top"></div>
        <div class="scrim-bottom"></div>
        <div class="content">
          <div class="top-bar">
            <span class="pill pill-yellow">RACUN UNDER 50RB</span>
            <span class="page-num">1 / 5</span>
          </div>
          <div>
            <div class="headline-lg">CUMA BELASAN RIBU?!<br><span class="highlight">Lemari Gelap</span> Langsung Terang Otomatis</div>
            <div class="subtext">Lampu LED sensor gerak tempel magnet — tanpa bor, tanpa kabel ribet.</div>
            <div class="bottom-row">
              <div class="price-tag">
                <span class="price-label">Harga Mulai</span>
                <span class="price-val">Rp15.000-an</span>
              </div>
              <div class="swipe-hint">Geser →</div>
            </div>
          </div>
        </div>
      </div>
    `),
  },
  {
    name: "20261213_lampu-sensor-gerak-carousel_v1_slide2.png",
    html: wrapHtml(`
      <div class="canvas">
        <img class="bg-img" src="${imgDataUri("carousel_slide2_magnet.jpg")}" />
        <div class="scrim-top"></div>
        <div class="scrim-bottom"></div>
        <div class="content">
          <div class="top-bar">
            <span class="pill pill-dark">01 • PASANG SUPER PRAKTIS</span>
            <span class="page-num">2 / 5</span>
          </div>
          <div>
            <div class="headline-md">Tinggal <span class="highlight">Tempel Magnet</span>,<br>Langsung Beres!</div>
            <div class="subtext">Nggak perlu paku, nggak perlu bor dinding, dan nggak ada kabel berantakan.</div>
            <div class="chip-row">
              <span class="chip">✓ Magnet Kuat</span>
              <span class="chip">✓ Aman untuk Anak Kos</span>
              <span class="chip">✓ Bisa Pindah Tempat</span>
            </div>
          </div>
        </div>
      </div>
    `),
  },
  {
    name: "20261213_lampu-sensor-gerak-carousel_v1_slide3.png",
    html: wrapHtml(`
      <div class="canvas">
        <img class="bg-img" src="${imgDataUri("carousel_slide3_sensor.jpg")}" />
        <div class="scrim-top"></div>
        <div class="scrim-bottom"></div>
        <div class="content">
          <div class="top-bar">
            <span class="pill pill-dark">02 • SENSOR GERAK OTOMATIS</span>
            <span class="page-num">3 / 5</span>
          </div>
          <div>
            <div class="headline-md">Buka Lemari,<br><span class="highlight">Nyala Sendiri!</span></div>
            <div class="subtext">Otomatis menyala saat mendeteksi gerakan di tempat gelap, lalu mati sendiri saat ditinggal.</div>
            <div class="chip-row">
              <span class="chip">✓ Cocok untuk Lemari</span>
              <span class="chip">✓ Dapur & Tangga</span>
              <span class="chip">✓ Cahaya Lembut</span>
            </div>
          </div>
        </div>
      </div>
    `),
  },
  {
    name: "20261213_lampu-sensor-gerak-carousel_v1_slide4.png",
    html: wrapHtml(`
      <div class="canvas">
        <img class="bg-img" src="${imgDataUri("carousel_slide4_usb.jpg")}" />
        <div class="scrim-top"></div>
        <div class="scrim-bottom"></div>
        <div class="content">
          <div class="top-bar">
            <span class="pill pill-dark">03 • RECHARGEABLE USB</span>
            <span class="page-num">4 / 5</span>
          </div>
          <div>
            <div class="headline-md">Baterai Habis?<br>Tinggal <span class="highlight">Copot & Cas USB</span></div>
            <div class="subtext">Hemat banget karena nggak perlu bolak-balik beli baterai. Tinggal lepas dari magnetnya lalu cas.</div>
            <div class="chip-row">
              <span class="chip">✓ Lepas-Pasang Gampang</span>
              <span class="chip">✓ Hemat Listrik</span>
            </div>
          </div>
        </div>
      </div>
    `),
  },
  {
    name: "20261213_lampu-sensor-gerak-carousel_v1_slide5.png",
    html: wrapHtml(
      `
      <div class="canvas cta-canvas">
        <div class="cta-wrap">
          <div class="top-bar">
            <span class="pill pill-yellow">WORTH IT BANGET!</span>
            <span class="page-num">5 / 5</span>
          </div>

          <div class="hero-card">
            <img src="${imgDataUri("carousel_slide1_hero.jpg")}" />
            <div class="hero-badge">Mulai Rp15.000-an</div>
          </div>

          <div class="cta-title">Lampu LED Sensor Gerak Magnetik USB</div>

          <div class="check-list">
            <div class="check-item"><span class="dot">✓</span> Nyala otomatis pas kamu lewat di tempat gelap</div>
            <div class="check-item"><span class="dot">✓</span> Tempel magnet tanpa bor & tanpa kabel</div>
            <div class="check-item"><span class="dot">✓</span> Bisa lepas pasang & dicas ulang pakai USB</div>
          </div>

          <div class="cta-box">
            <div class="cta-main">Cek Keranjang / Link Produk Sekarang!</div>
            <div class="cta-sub">Mumpung stok aman & masih ada promo gratis ongkir</div>
          </div>
        </div>
      </div>
      `,
      `
      .cta-canvas {
        background: radial-gradient(circle at top right, #312B22 0%, #161411 65%);
      }
      .cta-wrap {
        width: 100%;
        height: 100%;
        padding: 64px 68px 68px 68px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .hero-card {
        position: relative;
        width: 100%;
        height: 430px;
        border-radius: 32px;
        overflow: hidden;
        border: 3px solid rgba(255, 212, 71, 0.45);
        box-shadow: 0 20px 44px rgba(0,0,0,0.45);
      }
      .hero-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 42%;
      }
      .hero-badge {
        position: absolute;
        right: 24px;
        bottom: 24px;
        padding: 16px 28px;
        border-radius: 20px;
        background: #FFD447;
        color: #1A1610;
        font-size: 36px;
        font-weight: 900;
        box-shadow: 0 10px 26px rgba(0,0,0,0.4);
      }
      .cta-title {
        font-size: 48px;
        font-weight: 900;
        line-height: 1.15;
        color: #FFFFFF;
      }
      .check-list {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .check-item {
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 29px;
        font-weight: 600;
        color: #F3EFE6;
      }
      .dot {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: rgba(255, 212, 71, 0.18);
        border: 2px solid #FFD447;
        color: #FFD447;
        font-weight: 900;
        flex-shrink: 0;
      }
      .cta-box {
        padding: 30px 34px;
        border-radius: 28px;
        background: #FFD447;
        color: #1A1610;
        text-align: center;
        box-shadow: 0 16px 36px rgba(255, 212, 71, 0.25);
      }
      .cta-main {
        font-size: 38px;
        font-weight: 900;
        line-height: 1.15;
      }
      .cta-sub {
        margin-top: 8px;
        font-size: 24px;
        font-weight: 700;
        opacity: 0.85;
      }
      `
    ),
  },
];

const browser = findBrowser();
for (const slide of slides) {
  const htmlPath = path.join(TMP_DIR, slide.name.replace(".png", ".html"));
  const outPath = path.join(OUT_DIR, slide.name);
  fs.writeFileSync(htmlPath, slide.html, "utf8");
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1080,1350",
      `--screenshot=${outPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: "pipe" }
  );
  console.log("Rendered:", path.relative(process.cwd(), outPath));
}
