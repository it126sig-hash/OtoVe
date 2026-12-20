# Cek kesiapan environment & 4 video tools (HyperFrames, FFmpeg, Whisper, Edge TTS)
$ErrorActionPreference = "SilentlyContinue"

# Tambahkan folder instalasi umum Windows (WinGet & pip/uv user bin) ke PATH sesi ini
$extraPaths = @(
    (Join-Path $env:LOCALAPPDATA "Microsoft\WinGet\Links"),
    (Join-Path $env:USERPROFILE ".local\bin")
) | Where-Object { Test-Path $_ }
if ($extraPaths.Count -gt 0) {
    $env:PATH = ($extraPaths -join ";") + ";" + $env:PATH
}

function Check-Tool {
    param(
        [string]$Label,
        [string[]]$Commands
    )
    foreach ($cmd in $Commands) {
        $found = Get-Command $cmd -ErrorAction SilentlyContinue
        if ($found) {
            Write-Host ("[OK]   {0,-14} -> {1}" -f $Label, $found.Source) -ForegroundColor Green
            return $true
        }
    }
    Write-Host ("[MISS] {0,-14} -> tidak ditemukan di PATH" -f $Label) -ForegroundColor Yellow
    return $false
}

Write-Host "=== Cek Environment Workspace ===" -ForegroundColor Cyan

# Runtime & VCS dasar
Check-Tool -Label "Git"         -Commands @("git") | Out-Null
Check-Tool -Label "Node.js"     -Commands @("node") | Out-Null
Check-Tool -Label "Python"      -Commands @("python", "py") | Out-Null

# 4 Video Engine Tools (Animasi 2D)
Check-Tool -Label "HyperFrames" -Commands @("hyperframes", "hyperframes.cmd") | Out-Null
if (Test-Path "shared\remotion\node_modules") {
    Write-Host "[OK]   Remotion       -> shared\remotion\node_modules" -ForegroundColor Green
} else {
    Write-Host "[MISS] Remotion       -> belum terpasang (jalankan npm --prefix shared/remotion install)" -ForegroundColor Yellow
}
Check-Tool -Label "FFmpeg"      -Commands @("ffmpeg") | Out-Null
Check-Tool -Label "Whisper"     -Commands @("whisper", "whisper-ctranslate2", "faster-whisper") | Out-Null
Check-Tool -Label "Edge TTS"    -Commands @("edge-tts") | Out-Null

# Cek Animation Styles Kit (claude-animation-skills)
if (Test-Path "vendor\claude-animation-skills\kit\node_modules") {
    Write-Host "[OK]   AnimKit        -> vendor\claude-animation-skills\kit\node_modules" -ForegroundColor Green
} elseif (Test-Path "vendor\claude-animation-skills") {
    Write-Host "[WARN] AnimKit        -> repo ada, jalankan .\scripts\install-tools.ps1 -IncludeAnimationKit" -ForegroundColor Yellow
} else {
    Write-Host "[MISS] AnimKit        -> belum terpasang (jalankan .\scripts\install-tools.ps1 -IncludeAnimationKit)" -ForegroundColor Yellow
}

# Cek Lemo-Opuscar Style Library (lemomo-ai/lemo-opuscar)
if ((Test-Path "vendor\lemo-opuscar\node_modules\.lemo-ok") -and (Test-Path "vendor\lemo-opuscar\.venv\.lemo-core")) {
    Write-Host "[OK]   LemoOpuscar    -> vendor\lemo-opuscar (core deps siap)" -ForegroundColor Green
} elseif (Test-Path "vendor\lemo-opuscar") {
    Write-Host "[WARN] LemoOpuscar    -> repo ada, jalankan .\scripts\install-tools.ps1 -IncludeLemoOpuscar" -ForegroundColor Yellow
} else {
    Write-Host "[MISS] LemoOpuscar    -> belum terpasang (jalankan .\scripts\install-tools.ps1 -IncludeLemoOpuscar)" -ForegroundColor Yellow
}

# Cek file .env
if (Test-Path ".env") {
    Write-Host "[OK]   .env           -> tersedia" -ForegroundColor Green
} else {
    Write-Host "[WARN] .env           -> belum dibuat (copy dari .env.example)" -ForegroundColor Yellow
}
