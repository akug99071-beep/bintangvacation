# Setup Guide untuk Windows

Panduan lengkap untuk menjalankan Bintang Vacation API di Windows tanpa Docker.

## Prerequisites

- Node.js 18+ (sudah terinstall ✓)
- npm (sudah terinstall ✓)

## 1. Install PostgreSQL

### Download PostgreSQL

1. Download PostgreSQL installer dari: https://www.postgresql.org/download/windows/
2. Atau download langsung: https://www.enterprisedb.com/downloads/postgres-postgresql-downloads
3. Pilih versi **PostgreSQL 15** atau **16** (Windows x86-64)

### Install PostgreSQL

1. Jalankan installer yang sudah didownload
2. Ikuti wizard instalasi:
   - **Installation Directory**: Biarkan default (`C:\Program Files\PostgreSQL\15`)
   - **Components**: Pilih semua (PostgreSQL Server, pgAdmin 4, Command Line Tools)
   - **Data Directory**: Biarkan default
   - **Password**: Masukkan password untuk user `postgres` (misalnya: `password`)
     - **PENTING: Ingat password ini!**
   - **Port**: Biarkan default `5432`
   - **Locale**: Default (`[Default locale]`)
3. Klik "Next" dan tunggu hingga instalasi selesai
4. **Jangan centang** "Launch Stack Builder" di akhir instalasi

### Verifikasi Instalasi PostgreSQL

Buka PowerShell dan jalankan:

```powershell
# Check PostgreSQL service
Get-Service -Name postgresql*

# Test connection (ganti password sesuai yang Anda set)
psql -U postgres -h localhost
```

Jika berhasil, Anda akan masuk ke PostgreSQL console. Ketik `\q` untuk keluar.

### Buat Database

Buka PowerShell dan jalankan:

```powershell
# Connect ke PostgreSQL
psql -U postgres -h localhost

# Di dalam psql console, buat database:
CREATE DATABASE bintang_vacation;

# Verifikasi database
\l

# Keluar
\q
```

**Atau via pgAdmin:**

1. Buka pgAdmin 4 (dari Start Menu)
2. Connect ke server PostgreSQL (masukkan password)
3. Klik kanan pada "Databases" → "Create" → "Database"
4. Nama: `bintang_vacation`
5. Klik "Save"

---

## 2. Install Redis

### Metode 1: Memvisoft Redis (Recommended untuk Windows)

1. Download dari: https://github.com/microsoftarchive/redis/releases
2. Download file: `Redis-x64-3.0.504.msi` (atau versi terbaru)
3. Jalankan installer
4. Ikuti wizard:
   - **Port**: Biarkan default `6379`
   - **Add to PATH**: Centang ✓
   - **Max Memory**: 100 MB (atau sesuai kebutuhan)
5. Install sebagai Windows Service

### Metode 2: Menggunakan WSL (Windows Subsystem for Linux)

Jika Anda memiliki WSL:

```bash
# Di WSL terminal
sudo apt update
sudo apt install redis-server

# Start Redis
sudo service redis-server start

# Test
redis-cli ping
# Output: PONG
```

### Metode 3: Redis Stack (Portable)

1. Download Redis Stack dari: https://redis.io/download
2. Extract ZIP ke folder (misalnya: `C:\Redis`)
3. Jalankan manual:

```powershell
cd C:\Redis
.\redis-server.exe
```

### Verifikasi Instalasi Redis

```powershell
# Test Redis connection
redis-cli ping
# Expected output: PONG

# Atau test dengan telnet
Test-NetConnection -ComputerName localhost -Port 6379
```

---

## 3. Update Environment Variables

File `.env` sudah ada, pastikan konfigurasinya sesuai:

```env
# Application
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000
ADMIN_URL=http://localhost:3000/admin

# Database (ganti password jika berbeda)
DATABASE_URL="postgresql://postgres:password@localhost:5432/bintang_vacation?schema=public"

# Redis
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=

# JWT Secrets (sudah OK)
JWT_SECRET=dev-secret-key-change-in-production-use-long-random-string
JWT_REFRESH_SECRET=dev-refresh-secret-key-change-in-production-use-long-random-string
JWT_EXPIRES_IN=8h
JWT_REFRESH_EXPIRES_IN=7d
```

**PENTING:** Ganti `password` di `DATABASE_URL` dengan password PostgreSQL yang Anda buat!

---

## 4. Setup Database Schema

Setelah PostgreSQL running, jalankan migrasi database:

```powershell
# Generate Prisma Client (sudah dilakukan ✓)
npm run prisma:generate

# Push schema ke database
npm run db:push

# Atau buat migration
npm run prisma:migrate
```

Jika diminta nama migration, masukkan: `init`

### Seed Database (Optional)

Jika ada file seed, jalankan:

```powershell
npm run db:seed
```

---

## 5. Jalankan Aplikasi

```powershell
# Development mode
npm run dev
```

Server akan berjalan di: **http://localhost:3000**

### Test API

Buka browser atau gunakan curl:

```powershell
# Health check
curl http://localhost:3000/health

# Atau di browser
# http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 1.234,
  "database": "connected",
  "redis": "connected"
}
```

---

## 6. Test dengan HTTP Files

Gunakan HTTP test files yang sudah ada di folder `tests/`:

- `tests/auth.http` - Test authentication
- `tests/tour-packages.http` - Test tour packages
- `tests/bookings.http` - Test bookings
- dll.

**Cara menggunakan:**
1. Install extension "REST Client" di VS Code
2. Buka file `.http`
3. Klik "Send Request" di atas setiap request

---

## 7. Troubleshooting

### PostgreSQL tidak bisa connect

```powershell
# Check service running
Get-Service -Name postgresql*

# Start service jika stopped
Start-Service -Name postgresql-x64-15  # Sesuaikan nama service
```

### Redis tidak bisa connect

```powershell
# Check if Redis running
Get-Process redis-server

# Start Redis (jika portable)
cd C:\Redis
.\redis-server.exe

# Start Redis service (jika installed as service)
Start-Service Redis
```

### Error: Port already in use

```powershell
# Check what's using port 3000
netstat -ano | findstr :3000

# Kill process (ganti PID)
taskkill /PID <PID> /F
```

### Database migration error

```powershell
# Reset database (HATI-HATI: akan hapus semua data!)
npm run prisma:migrate reset

# Push schema tanpa migration
npm run db:push
```

### Module not found errors

```powershell
# Clean install
Remove-Item -Recurse -Force node_modules
npm install
```

---

## 8. Menjalankan di Background

### Menggunakan PM2 (Recommended)

```powershell
# Install PM2 globally
npm install -g pm2

# Start aplikasi
pm2 start npm --name "bintang-vacation-api" -- run dev

# Monitor
pm2 monit

# Logs
pm2 logs bintang-vacation-api

# Stop
pm2 stop bintang-vacation-api

# Restart
pm2 restart bintang-vacation-api
```

---

## 9. Prisma Studio (Database GUI)

Untuk melihat data di database dengan GUI:

```powershell
npm run prisma:studio
```

Buka browser di: **http://localhost:5555**

---

## 10. Development Tools

### Recommended VS Code Extensions

- **REST Client** - Test HTTP files
- **Prisma** - Syntax highlighting untuk schema
- **PostgreSQL** - Database explorer
- **Redis** - Redis client
- **ESLint** - Code linting
- **Prettier** - Code formatting

### Database Client Alternatives

- **pgAdmin 4** (included with PostgreSQL)
- **DBeaver** - https://dbeaver.io/
- **TablePlus** - https://tableplus.com/

### Redis Client Alternatives

- **Redis Insight** - https://redis.io/insight/
- **RedisDesktopManager** - https://resp.app/

---

## Summary

Setelah setup selesai, workflow development:

1. ✅ PostgreSQL running di port 5432
2. ✅ Redis running di port 6379
3. ✅ Database schema sudah dimigrate
4. ✅ `npm run dev` untuk start server
5. ✅ Test API via HTTP files atau browser

**Server URL:** http://localhost:3000

**Health Check:** http://localhost:3000/health

**API Base:** http://localhost:3000/api

---

## Quick Start Commands

```powershell
# 1. Pastikan PostgreSQL & Redis running
Get-Service postgresql*, redis*

# 2. Setup database
npm run db:push

# 3. Start development server
npm run dev

# 4. (Optional) Open Prisma Studio
npm run prisma:studio
```

---

## Production Build

Untuk production:

```powershell
# Build TypeScript
npm run build

# Start production server
npm start
```

---

## Troubleshooting Contact

Jika ada masalah:
1. Check logs di terminal
2. Check PostgreSQL logs: `C:\Program Files\PostgreSQL\15\data\log\`
3. Check Redis logs (jika available)
4. Lihat error message di console

---

**Happy Coding! 🚀**
