# Setup Database Script
# Script untuk setup database pertama kali

Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Database Setup" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Check if PostgreSQL is running
Write-Host "Checking PostgreSQL..." -ForegroundColor Yellow
$pgPort = Test-NetConnection -ComputerName localhost -Port 5432 -InformationLevel Quiet -WarningAction SilentlyContinue

if (-not $pgPort) {
    Write-Host "✗ PostgreSQL is not running!" -ForegroundColor Red
    Write-Host "Please start PostgreSQL service first." -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ PostgreSQL is running`n" -ForegroundColor Green

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "✗ .env file not found!" -ForegroundColor Red
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✓ .env file created`n" -ForegroundColor Green
    Write-Host "⚠ Please update DATABASE_URL in .env with your PostgreSQL password!" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter after updating .env file"
}

# Generate Prisma Client
Write-Host "Generating Prisma Client..." -ForegroundColor Yellow
npm run prisma:generate
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Prisma Client generated`n" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to generate Prisma Client`n" -ForegroundColor Red
    exit 1
}

# Push database schema
Write-Host "Pushing database schema..." -ForegroundColor Yellow
Write-Host "(This will create all tables in the database)`n" -ForegroundColor Gray

$confirm = Read-Host "Continue? (y/n)"
if ($confirm -ne "y" -and $confirm -ne "Y") {
    Write-Host "Setup cancelled." -ForegroundColor Yellow
    exit 0
}

npm run db:push

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✓ Database schema created successfully!`n" -ForegroundColor Green
} else {
    Write-Host "`n✗ Failed to create database schema`n" -ForegroundColor Red
    Write-Host "Common issues:" -ForegroundColor Yellow
    Write-Host "1. Check DATABASE_URL in .env file" -ForegroundColor Yellow
    Write-Host "2. Make sure database 'bintang_vacation' exists" -ForegroundColor Yellow
    Write-Host "3. Check PostgreSQL username and password" -ForegroundColor Yellow
    exit 1
}

# Ask to run Prisma Studio
Write-Host "Setup complete!" -ForegroundColor Green
Write-Host ""
$openStudio = Read-Host "Open Prisma Studio to view database? (y/n)"
if ($openStudio -eq "y" -or $openStudio -eq "Y") {
    Write-Host "Opening Prisma Studio..." -ForegroundColor Yellow
    Write-Host "Press Ctrl+C to close Prisma Studio when done." -ForegroundColor Gray
    npm run prisma:studio
}

Write-Host "`nYou can now run: npm run dev" -ForegroundColor Green
