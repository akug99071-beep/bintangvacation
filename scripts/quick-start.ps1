# Quick Start Script
# Script all-in-one untuk setup dan jalankan aplikasi

param(
    [switch]$SkipCheck,
    [switch]$SkipInstall,
    [switch]$SkipDB
)

Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Bintang Vacation API" -ForegroundColor Cyan
Write-Host "  Quick Start" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Step 1: Check services
if (-not $SkipCheck) {
    Write-Host "Step 1: Checking services..." -ForegroundColor Cyan
    & "$PSScriptRoot\check-services.ps1"
    Write-Host ""
}

# Step 2: Install dependencies
if (-not $SkipInstall) {
    if (-not (Test-Path "node_modules")) {
        Write-Host "Step 2: Installing dependencies..." -ForegroundColor Cyan
        npm install
        if ($LASTEXITCODE -ne 0) {
            Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
            exit 1
        }
        Write-Host "✓ Dependencies installed`n" -ForegroundColor Green
    } else {
        Write-Host "Step 2: Dependencies already installed ✓`n" -ForegroundColor Green
    }
}

# Step 3: Setup database
if (-not $SkipDB) {
    Write-Host "Step 3: Checking database..." -ForegroundColor Cyan
    
    # Check if database is already setup
    $dbSetup = $false
    try {
        $result = npm run prisma:generate 2>&1
        if ($LASTEXITCODE -eq 0) {
            # Try to connect to database
            $testResult = npx prisma db pull --preview-feature 2>&1
            if ($testResult -like "*Schema loaded*" -or $testResult -like "*already exists*") {
                $dbSetup = $true
            }
        }
    } catch {
        $dbSetup = $false
    }
    
    if (-not $dbSetup) {
        Write-Host "Database not setup yet.`n" -ForegroundColor Yellow
        $setupDB = Read-Host "Setup database now? (y/n)"
        if ($setupDB -eq "y" -or $setupDB -eq "Y") {
            & "$PSScriptRoot\setup-db.ps1"
        } else {
            Write-Host "⚠ Skipping database setup. App may not work properly!" -ForegroundColor Yellow
        }
    } else {
        Write-Host "✓ Database already setup`n" -ForegroundColor Green
    }
}

# Step 4: Final check
Write-Host "Step 4: Final checks..." -ForegroundColor Cyan

$pgRunning = Test-NetConnection -ComputerName localhost -Port 5432 -InformationLevel Quiet -WarningAction SilentlyContinue
$redisRunning = Test-NetConnection -ComputerName localhost -Port 6379 -InformationLevel Quiet -WarningAction SilentlyContinue

if (-not $pgRunning) {
    Write-Host "✗ PostgreSQL is not running!" -ForegroundColor Red
    Write-Host "  Please start PostgreSQL service first." -ForegroundColor Yellow
    exit 1
}

if (-not $redisRunning) {
    Write-Host "⚠ Redis is not running!" -ForegroundColor Yellow
    $startRedis = Read-Host "Try to start Redis? (y/n)"
    if ($startRedis -eq "y" -or $startRedis -eq "Y") {
        & "$PSScriptRoot\start-redis.ps1"
    } else {
        Write-Host "⚠ App may not work properly without Redis!" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Ready to Start!" -ForegroundColor Green
Write-Host "================================`n" -ForegroundColor Cyan

Write-Host "Starting development server..." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server`n" -ForegroundColor Gray

Start-Sleep -Seconds 1

# Start the development server
npm run dev
