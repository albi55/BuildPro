# install.ps1 - Use this instead of `npm install` when project is in OneDrive
# This script installs dependencies and moves node_modules outside OneDrive
# to prevent sync issues (27k+ files with deep paths break OneDrive)

$ErrorActionPreference = "Stop"
$ProjectDir = $PSScriptRoot
$CacheDir = "C:\Dev\aweb-cache"
$NodeModulesCache = "$CacheDir\node_modules"
$NextCache = "$CacheDir\.next"
$NodeModulesLink = "$ProjectDir\node_modules"
$NextLink = "$ProjectDir\.next"

function Ensure-Junction {
    param([string]$LinkPath, [string]$TargetPath)
    
    # Ensure target directory exists
    if (-not (Test-Path $TargetPath)) {
        New-Item -ItemType Directory -Force -Path $TargetPath | Out-Null
    }

    if (Test-Path $LinkPath) {
        $item = Get-Item $LinkPath
        if ($item.Attributes -match "ReparsePoint") {
            Write-Host "  Junction already exists: $LinkPath -> $TargetPath" -ForegroundColor Green
            return
        }
        # Regular directory - move contents to cache and replace with junction
        Write-Host "  Moving $LinkPath to $TargetPath..." -ForegroundColor Yellow
        Remove-Item -Recurse -Force $TargetPath -ErrorAction SilentlyContinue
        Move-Item $LinkPath $TargetPath
    }

    Write-Host "  Creating junction: $LinkPath -> $TargetPath" -ForegroundColor Cyan
    New-Item -ItemType Junction -Path $LinkPath -Target $TargetPath | Out-Null
}

Write-Host "`n=== OneDrive-safe npm install ===" -ForegroundColor Cyan
Write-Host "Cache location: $CacheDir`n"

# Step 1: Run npm install (this may destroy existing junctions)
Write-Host "[1/2] Running npm install..." -ForegroundColor White
Push-Location $ProjectDir
npm install @args
Pop-Location

# Step 2: Move node_modules and .next out of OneDrive, replace with junctions
Write-Host "`n[2/2] Setting up junctions (keeping files out of OneDrive)..." -ForegroundColor White
Ensure-Junction -LinkPath $NodeModulesLink -TargetPath $NodeModulesCache
Ensure-Junction -LinkPath $NextLink -TargetPath $NextCache

Write-Host "`nDone! node_modules and .next are stored locally at $CacheDir" -ForegroundColor Green
Write-Host "OneDrive will only sync your source code.`n" -ForegroundColor Green
