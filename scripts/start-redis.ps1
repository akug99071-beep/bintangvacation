# Start Redis Script
# Script untuk start Redis (portable mode)

Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Start Redis" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Check if Redis is already running
Write-Host "Checking if Redis is already running..." -ForegroundColor Yellow

$redisService = Get-Service -Name "Redis*" -ErrorAction SilentlyContinue
if ($redisService -and $redisService.Status -eq "Running") {
    Write-Host "✓ Redis service is already running!" -ForegroundColor Green
    exit 0
}

$redisProcess = Get-Process -Name "redis-server" -ErrorAction SilentlyContinue
if ($redisProcess) {
    Write-Host "✓ Redis is already running!" -ForegroundColor Green
    exit 0
}

$redisPort = Test-NetConnection -ComputerName localhost -Port 6379 -InformationLevel Quiet -WarningAction SilentlyContinue
if ($redisPort) {
    Write-Host "✓ Something is already listening on port 6379" -ForegroundColor Green
    exit 0
}

Write-Host "Redis is not running.`n" -ForegroundColor Yellow

# Try to start Redis service
Write-Host "Trying to start Redis service..." -ForegroundColor Yellow
$redisService = Get-Service -Name "Redis*" -ErrorAction SilentlyContinue

if ($redisService) {
    try {
        Start-Service $redisService.Name
        Write-Host "✓ Redis service started!" -ForegroundColor Green
        exit 0
    } catch {
        Write-Host "✗ Failed to start Redis service: $_" -ForegroundColor Red
    }
}

# If service not found, try portable mode
Write-Host "`nRedis service not found. Looking for portable installation..." -ForegroundColor Yellow

# Common Redis portable locations
$possiblePaths = @(
    "C:\Redis\redis-server.exe",
    "C:\Program Files\Redis\redis-server.exe",
    "$env:USERPROFILE\Redis\redis-server.exe",
    ".\redis\redis-server.exe"
)

$redisPath = $null
foreach ($path in $possiblePaths) {
    if (Test-Path $path) {
        $redisPath = $path
        break
    }
}

if ($redisPath) {
    Write-Host "✓ Found Redis at: $redisPath" -ForegroundColor Green
    Write-Host "Starting Redis..." -ForegroundColor Yellow
    Start-Process -FilePath $redisPath -NoNewWindow
    Start-Sleep -Seconds 2
    
    # Verify Redis started
    $redisPort = Test-NetConnection -ComputerName localhost -Port 6379 -InformationLevel Quiet -WarningAction SilentlyContinue
    if ($redisPort) {
        Write-Host "✓ Redis started successfully!" -ForegroundColor Green
    } else {
        Write-Host "✗ Failed to start Redis" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "`n✗ Redis not found!" -ForegroundColor Red
    Write-Host "`nPlease install Redis:" -ForegroundColor Yellow
    Write-Host "1. Download from: https://github.com/microsoftarchive/redis/releases" -ForegroundColor Yellow
    Write-Host "2. Or use WSL: sudo apt install redis-server" -ForegroundColor Yellow
    Write-Host "3. Or use Docker: docker run -d -p 6379:6379 redis" -ForegroundColor Yellow
    exit 1
}
