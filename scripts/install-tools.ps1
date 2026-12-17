# Install & verifikasi seluruh tools yang digunakan di workspace ini
param(
    [switch]$CheckOnly,
    [switch]$IncludeDashboard,
    [switch]$IncludePlaywright
)

$ErrorActionPreference = "Stop"

# Tambahkan folder instalasi umum Windows (WinGet & pip/uv user bin) ke PATH sesi ini
$extraPaths = @(
    (Join-Path $env:LOCALAPPDATA "Microsoft\WinGet\Links"),
    (Join-Path $env:USERPROFILE ".local\bin")
) | Where-Object { Test-Path $_ }
if ($extraPaths.Count -gt 0) {
    $env:PATH = ($extraPaths -join ";") + ";" + $env:PATH
}

function Test-Cmd {
    param([string[]]$Commands)
    foreach ($cmd in $Commands) {
        if (Get-Command $cmd -ErrorAction SilentlyContinue) {
            return $true
        }
    }
    return $false
}

function Write-Step {
    param([string]$Message)
    Write-Host "`n==> $Message" -ForegroundColor Cyan
}

Write-Host "=== Setup & Install Tools Workspace ===" -ForegroundColor Cyan

if ($CheckOnly) {
    & "$PSScriptRoot\check-env.ps1"
    exit 0
}

# 1. Cek / Install Node.js
Write-Step "1/7 Cek Node.js"
if (Test-Cmd @("node")) {
    Write-Host "[OK] Node.js sudah terpasang ($(node -v))" -ForegroundColor Green
} elseif (Test-Cmd @("winget")) {
    Write-Host "Menginstall Node.js LTS via winget..." -ForegroundColor Yellow
    winget install --id OpenJS.NodeJS.LTS -e --accept-package-agreements --accept-source-agreements
} else {
    Write-Host "[WARN] Node.js belum terpasang dan winget tidak tersedia. Install manual dari https://nodejs.org/" -ForegroundColor Red
}

# 2. Cek / Install Python
Write-Step "2/7 Cek Python"
if (Test-Cmd @("python", "py")) {
    Write-Host "[OK] Python sudah terpasang" -ForegroundColor Green
} elseif (Test-Cmd @("winget")) {
    Write-Host "Menginstall Python 3.12 via winget..." -ForegroundColor Yellow
    winget install --id Python.Python.3.12 -e --accept-package-agreements --accept-source-agreements
} else {
    Write-Host "[WARN] Python belum terpasang dan winget tidak tersedia. Install manual dari https://www.python.org/" -ForegroundColor Red
}

# 3. Cek / Install FFmpeg
Write-Step "3/7 Cek FFmpeg"
if (Test-Cmd @("ffmpeg")) {
    Write-Host "[OK] FFmpeg sudah terpasang" -ForegroundColor Green
} elseif (Test-Cmd @("winget")) {
    Write-Host "Menginstall FFmpeg via winget..." -ForegroundColor Yellow
    winget install --id Gyan.FFmpeg -e --accept-package-agreements --accept-source-agreements
} else {
    Write-Host "[WARN] FFmpeg belum terpasang dan winget tidak tersedia. Install manual dari https://ffmpeg.org/" -ForegroundColor Red
}

# 4. Cek / Install HyperFrames
Write-Step "4/7 Cek HyperFrames"
if (Test-Cmd @("hyperframes", "hyperframes.cmd")) {
    Write-Host "[OK] HyperFrames sudah terpasang" -ForegroundColor Green
} elseif (Test-Cmd @("npm")) {
    Write-Host "Menginstall HyperFrames secara global via npm..." -ForegroundColor Yellow
    npm install -g hyperframes
} else {
    Write-Host "[WARN] npm tidak ditemukan, lewati instalasi HyperFrames." -ForegroundColor Red
}

# 5. Cek / Install Whisper & Edge TTS (Python tools)
Write-Step "5/7 Cek Whisper & Edge TTS"
$hasUv = Test-Cmd @("uv")
$pythonCmd = if (Test-Cmd @("python")) { "python" } elseif (Test-Cmd @("py")) { "py" } else { $null }

if (Test-Cmd @("whisper", "whisper-ctranslate2", "faster-whisper")) {
    Write-Host "[OK] Whisper sudah terpasang" -ForegroundColor Green
} elseif ($hasUv) {
    Write-Host "Menginstall openai-whisper via uv tool..." -ForegroundColor Yellow
    uv tool install openai-whisper
} elseif ($pythonCmd) {
    Write-Host "Menginstall openai-whisper via pip..." -ForegroundColor Yellow
    & $pythonCmd -m pip install --user -U openai-whisper
} else {
    Write-Host "[WARN] Python/uv tidak ditemukan, lewati instalasi Whisper." -ForegroundColor Red
}

if (Test-Cmd @("edge-tts")) {
    Write-Host "[OK] Edge TTS sudah terpasang" -ForegroundColor Green
} elseif ($hasUv) {
    Write-Host "Menginstall edge-tts via uv tool..." -ForegroundColor Yellow
    uv tool install edge-tts
} elseif ($pythonCmd) {
    Write-Host "Menginstall edge-tts via pip..." -ForegroundColor Yellow
    & $pythonCmd -m pip install --user -U edge-tts
} else {
    Write-Host "[WARN] Python/uv tidak ditemukan, lewati instalasi Edge TTS." -ForegroundColor Red
}

# 6. Install npm dependencies workspace
Write-Step "6/7 Install NPM dependencies workspace (gsap, lottie-web)"
if (Test-Cmd @("npm")) {
    Push-Location (Resolve-Path "$PSScriptRoot\..")
    try {
        if (-not (Test-Path "node_modules")) {
            npm install
        } else {
            Write-Host "[OK] node_modules root sudah ada" -ForegroundColor Green
        }

        if ($IncludeDashboard -and (Test-Path "dashboard\package.json")) {
            Write-Host "Menginstall dependencies dashboard..." -ForegroundColor Yellow
            npm --prefix dashboard install
        }

        if ($IncludePlaywright) {
            Write-Host "Menginstall Playwright Chromium..." -ForegroundColor Yellow
            npx playwright install chromium
        }
    } finally {
        Pop-Location
    }
}

# 7. Siapkan file .env jika belum ada
Write-Step "7/7 Cek file .env"
$rootDir = Resolve-Path "$PSScriptRoot\.."
$envFile = Join-Path $rootDir ".env"
$envExample = Join-Path $rootDir ".env.example"
if (-not (Test-Path $envFile) -and (Test-Path $envExample)) {
    Copy-Item $envExample $envFile
    Write-Host "[OK] File .env dibuat dari .env.example — silakan isi kredensial Supabase & Cloudflare R2." -ForegroundColor Yellow
} elseif (Test-Path $envFile) {
    Write-Host "[OK] File .env sudah tersedia" -ForegroundColor Green
}

Write-Host "`n=== Verifikasi Akhir ===" -ForegroundColor Cyan
& "$PSScriptRoot\check-env.ps1"
