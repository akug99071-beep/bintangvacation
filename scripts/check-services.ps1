# Check Services Status
# Script untuk mengecek status PostgreSQL dan Redis

Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Bintang Vacation - Service Check" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "  [OK] Node.js installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  [FAIL] Node.js not found!" -ForegroundColor Red
    Write-Host "  Please install Node.js 18+ from https://nodejs.org" -ForegroundColor Red
}

Write-Host ""

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "  [OK] npm installed: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "  [FAIL] npm not found!" -ForegroundColor Red
}

Write-Host ""

# Check PostgreSQL Service
Write-Host "Checking PostgreSQL..." -ForegroundColor Yellow
$pgService = Get-Service -Name "postgresql*" -ErrorAction SilentlyContinue

if ($pgService) {
    if ($pgService.Status -eq "Running") {
        Write-Host "  [OK] PostgreSQL service is RUNNING" -ForegroundColor Green
    } else {
        Write-Host "  [FAIL] PostgreSQL service is STOPPED" -ForegroundColor Red
        Write-Host "  Run: Start-Service $($pgService.Name)" -ForegroundColor Yellow
    }
} else {
    Write-Host "  [FAIL] PostgreSQL service not found!" -ForegroundColor Red
    Write-Host "  Please install PostgreSQL from https://www.postgresql.org/download/windows/" -ForegroundColor Yellow
}

Write-Host ""

# Check PostgreSQL Port
Write-Host "Checking PostgreSQL Port (5432)..." -ForegroundColor Yellow
$pgPort = Test-NetConnection -ComputerName localhost -Port 5432 -InformationLevel Quiet -WarningAction SilentlyContinue

if ($pgPort) {
    Write-Host "  [OK] PostgreSQL is listening on port 5432" -ForegroundColor Green
} else {
    Write-Host "  [FAIL] PostgreSQL is NOT listening on port 5432" -ForegroundColor Red
}

Write-Host ""

# Check Redis Service
Write-Host "Checking Redis..." -ForegroundColor Yellow
$redisService = Get-Service -Name "Redis*" -ErrorAction SilentlyContinue

if ($redisService) {
    if ($redisService.Status -eq "Running") {
        Write-Host "  [OK] Redis service is RUNNING" -ForegroundColor Green
    } else {
        Write-Host "  [FAIL] Redis service is STOPPED" -ForegroundColor Red
        Write-Host "  Run: Start-Service $($redisService.Name)" -ForegroundColor Yellow
    }
} else {
    # Check Redis process (if running portable)
    $redisProcess = Get-Process -Name "redis-server" -ErrorAction SilentlyContinue
    if ($redisProcess) {
        Write-Host "  [OK] Redis is running (portable mode)" -ForegroundColor Green
    } else {
        Write-Host "  [FAIL] Redis not found!" -ForegroundColor Red
        Write-Host "  Please install Redis from:" -ForegroundColor Yellow
        Write-Host "  - https://github.com/microsoftarchive/redis/releases" -ForegroundColor Yellow
        Write-Host "  - Or use WSL: sudo apt install redis-server" -ForegroundColor Yellow
    }
}

Write-Host ""

# Check Redis Port
Write-Host "Checking Redis Port (6379)..." -ForegroundColor Yellow
$redisPort = Test-NetConnection -ComputerName localhost -Port 6379 -InformationLevel Quiet -WarningAction SilentlyContinue

if ($redisPort) {
    Write-Host "  [OK] Redis is listening on port 6379" -ForegroundColor Green
} else {
    Write-Host "  [FAIL] Redis is NOT listening on port 6379" -ForegroundColor Red
}

Write-Host ""

# Check if .env file exists
Write-Host "Checking .env file..." -ForegroundColor Yellow
if (Test-Path ".env") {
    Write-Host "  [OK] .env file exists" -ForegroundColor Green
} else {
    Write-Host "  [FAIL] .env file not found!" -ForegroundColor Red
    Write-Host "  Run: Copy-Item .env.example .env" -ForegroundColor Yellow
}

Write-Host ""

# Check if node_modules exists
Write-Host "Checking node_modules..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "  [OK] node_modules exists" -ForegroundColor Green
} else {
    Write-Host "  [FAIL] node_modules not found!" -ForegroundColor Red
    Write-Host "  Run: npm install" -ForegroundColor Yellow
}

Write-Host ""

# Summary
Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Summary" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

$allGood = $pgPort -and $redisPort -and (Test-Path ".env") -and (Test-Path "node_modules")

if ($allGood) {
    Write-Host "[SUCCESS] All systems ready! You can run: npm run dev" -ForegroundColor Green
} else {
    Write-Host "[WARNING] Some services are not ready. Please check above." -ForegroundColor Red
    Write-Host "`nNext steps:" -ForegroundColor Yellow
    if (-not $pgPort) {
        Write-Host "1. Start PostgreSQL service" -ForegroundColor Yellow
    }
    if (-not $redisPort) {
        Write-Host "2. Start Redis service" -ForegroundColor Yellow
    }
    if (-not (Test-Path ".env")) {
        Write-Host "3. Create .env file: Copy-Item .env.example .env" -ForegroundColor Yellow
    }
    if (-not (Test-Path "node_modules")) {
        Write-Host "4. Install dependencies: npm install" -ForegroundColor Yellow
    }
    Write-Host "5. Setup database: npm run db:push" -ForegroundColor Yellow
}

Write-Host ""
