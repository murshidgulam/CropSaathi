$ErrorActionPreference = "Stop"

$adb = "$env:ANDROID_HOME\platform-tools\adb.exe"

if (-not (Test-Path $adb)) {
    $adb = "C:\Users\Admin\AppData\Local\Android\Sdk\platform-tools\adb.exe"
}

if (-not (Test-Path $adb)) {
    Write-Host "ERROR: ADB not found. Check Android SDK installation." -ForegroundColor Red
    exit 1
}

Write-Host "`nStarting ADB..." -ForegroundColor Cyan
& $adb start-server

$devices = & $adb devices

$connected = @(
    $devices | Where-Object { $_ -match '^\S+\s+device$' }
)

if ($connected.Count -eq 0) {
    Write-Host "ERROR: No connected Android emulator found." -ForegroundColor Red
    Write-Host "Start Pixel 6 from Android Studio Device Manager."
    exit 1
}

Write-Host "`nConnected devices:" -ForegroundColor Green
$connected | ForEach-Object { Write-Host $_ }

foreach ($device in $connected) {
    $serial = ($device -split '\s+')[0]

    Write-Host "`nConnecting Expo Metro (8081)..." -ForegroundColor Cyan
    & $adb -s $serial reverse tcp:8081 tcp:8081

    if ($LASTEXITCODE -ne 0) {
        Write-Host "Expo connection failed for $serial" -ForegroundColor Red
        exit 1
    }

    Write-Host "Connecting Backend (3000)..." -ForegroundColor Cyan
    & $adb -s $serial reverse tcp:3000 tcp:3000

    if ($LASTEXITCODE -ne 0) {
        Write-Host "Backend connection failed for $serial" -ForegroundColor Red
        exit 1
    }

    Write-Host "`nVerifying connections..." -ForegroundColor Cyan
    & $adb -s $serial reverse --list
}

Write-Host "`nSUCCESS! Expo and Backend connections are ready." -ForegroundColor Green
