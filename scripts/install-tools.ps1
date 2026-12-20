# Install & verifikasi seluruh tools yang digunakan di workspace ini
param(
    [switch]$CheckOnly,
    [switch]$IncludeDashboard,
    [switch]$IncludePlaywright,
    [switch]$IncludeAnimationKit,
    [switch]$IncludeLemoOpuscar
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

# 0. Cek / Install Git
Write-Step "0/8 Cek Git"
if (Test-Cmd @("git")) {
    Write-Host "[OK] Git sudah terpasang ($(git --version))" -ForegroundColor Green
} elseif (Test-Cmd @("winget")) {
    Write-Host "Menginstall Git via winget..." -ForegroundColor Yellow
    winget install --id Git.Git -e --accept-package-agreements --accept-source-agreements
} else {
    Write-Host "[WARN] Git belum terpasang dan winget tidak tersedia. Install manual dari https://git-scm.com/" -ForegroundColor Red
}

# 1. Cek / Install Node.js
Write-Step "1/8 Cek Node.js"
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
Write-Step "6/7 Install NPM dependencies workspace (gsap, lottie-web, three)"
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

        if ($IncludePlaywright -or $IncludeAnimationKit) {
            Write-Host "Menginstall Playwright Chromium..." -ForegroundColor Yellow
            npx playwright install chromium
        }

        if ($IncludeAnimationKit -or (Test-Path "vendor\claude-animation-skills")) {
            Write-Step "6b/8 Setup Animation Styles Kit (claude-animation-skills)"
            if (-not (Test-Path "vendor\claude-animation-skills")) {
                if (Test-Cmd @("git")) {
                    New-Item -ItemType Directory -Force -Path "vendor" | Out-Null
                    git clone --depth 1 https://github.com/artemnovitckii/claude-animation-skills.git vendor/claude-animation-skills
                } else {
                    Write-Host "[WARN] Git tidak ditemukan, lewati clone claude-animation-skills." -ForegroundColor Red
                }
            }
            $kitDir = "vendor\claude-animation-skills\kit"
            if (Test-Path $kitDir) {
                if (-not (Test-Path (Join-Path $kitDir "node_modules"))) {
                    Write-Host "Menginstall dependencies kit (three, playwright, @fontsource/montserrat)..." -ForegroundColor Yellow
                    npm --prefix $kitDir install --no-audit --no-fund
                } else {
                    Write-Host "[OK] kit/node_modules sudah ada" -ForegroundColor Green
                }
                $gsapTarget = Join-Path $kitDir "vendor\gsap.min.js"
                if (-not (Test-Path $gsapTarget)) {
                    New-Item -ItemType Directory -Force -Path (Join-Path $kitDir "vendor") | Out-Null
                    Write-Host "Mengunduh gsap.min.js untuk kit..." -ForegroundColor Yellow
                    Invoke-WebRequest -Uri "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" -OutFile $gsapTarget -UseBasicParsing
                }
            }
        }

        if ($IncludeLemoOpuscar -or (Test-Path "vendor\lemo-opuscar")) {
            Write-Step "6c/8 Setup Lemo-Opuscar Style Library (lemomo-ai/lemo-opuscar)"
            $lemoDir = Join-Path (Get-Location).Path "vendor\lemo-opuscar"
            $gitCmd = Get-Command git -ErrorAction SilentlyContinue
            $gitBash = if ($gitCmd) { Join-Path (Split-Path (Split-Path $gitCmd.Source -Parent) -Parent) "bin\bash.exe" } else { $null }

            if (-not $gitCmd) {
                Write-Host "[WARN] Git tidak ditemukan, lewati setup lemo-opuscar." -ForegroundColor Red
            } elseif (-not $gitBash -or -not (Test-Path $gitBash)) {
                Write-Host "[WARN] Git Bash tidak ditemukan ($gitBash), lewati setup lemo-opuscar." -ForegroundColor Red
            } else {
                if (-not (Test-Path (Join-Path $lemoDir "plugin\skills\lemo-opuscar\scripts\setup.sh"))) {
                    New-Item -ItemType Directory -Force -Path "vendor" | Out-Null
                    Write-Host "Sparse-clone lemo-opuscar ke vendor/lemo-opuscar..." -ForegroundColor Yellow
                    git clone --quiet --depth 1 --filter=blob:none --sparse --branch main https://github.com/lemomo-ai/lemo-opuscar.git $lemoDir
                    if ($LASTEXITCODE -ne 0) {
                        Write-Host "[WARN] Gagal clone lemo-opuscar." -ForegroundColor Red
                    } else {
                        Push-Location $lemoDir
                        try {
                            $env:MSYS_NO_PATHCONV = "1"
                            git sparse-checkout set --no-cone "/*" "!/styles/*/demo/" "!/styleboard/" "!/docs/readme/" "!/docs/cover.jpg" "!/styles/*/poster.jpg"
                            Remove-Item Env:MSYS_NO_PATHCONV -ErrorAction SilentlyContinue
                            git config lemo.managed true
                        } finally {
                            Pop-Location
                        }
                    }
                } else {
                    Write-Host "[OK] vendor/lemo-opuscar sudah ada" -ForegroundColor Green
                }

                $setupSh = Join-Path $lemoDir "plugin\skills\lemo-opuscar\scripts\setup.sh"
                if (Test-Path $setupSh) {
                    $coreReady = (Test-Path (Join-Path $lemoDir "node_modules\.lemo-ok")) -and (Test-Path (Join-Path $lemoDir ".venv\.lemo-core"))
                    if (-not $coreReady -or $IncludeLemoOpuscar) {
                        Write-Host "Menjalankan setup.sh deps (core: npm, headless-shell, python .venv)..." -ForegroundColor Yellow
                        $prevLemoHome = $env:LEMO_OPUSCAR_HOME
                        $env:LEMO_OPUSCAR_HOME = ($lemoDir -replace '\\', '/')
                        $setupShPosix = ($setupSh -replace '\\', '/')
                        try {
                            & $gitBash -lc "'$setupShPosix' deps"
                        } finally {
                            if ($null -eq $prevLemoHome) { Remove-Item Env:LEMO_OPUSCAR_HOME -ErrorAction SilentlyContinue }
                            else { $env:LEMO_OPUSCAR_HOME = $prevLemoHome }
                        }
                    } else {
                        Write-Host "[OK] Lemo-Opuscar core deps sudah terpasang" -ForegroundColor Green
                    }
                }
            }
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
