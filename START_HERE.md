# 🚀 START HERE - Bintang Vacation API

Panduan cepat untuk mulai menggunakan aplikasi.

## Status Saat Ini ✅

Aplikasi sudah **SIAP JALAN** dengan status:

- ✅ **Code lengkap** - Semua controller, service, routes sudah ada
- ✅ **Dependencies terinstall** - node_modules sudah ada
- ✅ **Prisma Client generated** - Database ORM siap
- ✅ **PostgreSQL running** - Database server aktif
- ❌ **Redis belum install** - Cache server perlu diinstall

## Langkah Cepat (5 Menit)

### 1. Check Status

```powershell
npm run check
```

Output akan menunjukkan service mana yang perlu di-setup.

### 2. Install Redis (Jika Belum)

**Pilihan A - Windows Service (Recommended):**
1. Download: https://github.com/microsoftarchive/redis/releases
2. Install file `.msi`
3. Redis akan auto-start sebagai Windows Service

**Pilihan B - WSL (Jika punya WSL):**
```bash
sudo apt update
sudo apt install redis-server
sudo service redis-server start
```

**Pilihan C - Skip Redis (Untuk testing):**
Aplikasi tetap bisa jalan, tapi fitur caching tidak akan bekerja.

### 3. Setup Database

```powershell
npm run setup:db
```

Script ini akan:
- Generate Prisma Client
- Push schema ke database
- Create semua tables

### 4. Jalankan Aplikasi

```powershell
npm run dev
```

Server akan jalan di: **http://localhost:3000**

### 5. Test API

Buka browser:
```
http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "database": "connected",
  "redis": "connected" // atau "disconnected" jika Redis belum install
}
```

## ✅ Aplikasi Siap!

Jika health check menunjukkan "ok", aplikasi sudah siap digunakan!

---

## 📚 Dokumentasi Lengkap

- **[SETUP_WINDOWS.md](SETUP_WINDOWS.md)** - Panduan install PostgreSQL & Redis
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Command yang sering digunakan
- **[README.md](README.md)** - Dokumentasi lengkap API

---

## 🧪 Testing API

Gunakan file HTTP di folder `tests/`:

1. Install extension "REST Client" di VS Code
2. Buka file `.http` (contoh: `tests/auth.http`)
3. Klik "Send Request" di atas setiap request

---

## 🛠️ Commands Penting

| Command | Fungsi |
|---------|--------|
| `npm run check` | Cek status semua service |
| `npm run dev` | Start development server |
| `npm run setup:db` | Setup database |
| `npm run prisma:studio` | Open database GUI |
| `npm run build` | Build untuk production |

---

## ❓ Troubleshooting

### "Cannot find module"
```powershell
npm install
```

### "Database does not exist"
```powershell
npm run setup:db
```

### "Redis connection failed"
Redis optional untuk development. Aplikasi tetap jalan tanpa Redis, tapi install Redis untuk performa optimal.

### Port 3000 sudah digunakan
Edit `.env` dan ubah `PORT=3000` ke port lain (misal `PORT=3001`)

---

## 🎯 Next Steps

Setelah aplikasi jalan:

1. **Baca API Documentation** - Check endpoints di README.md
2. **Test dengan HTTP Files** - Coba semua endpoints
3. **Explore Prisma Studio** - Lihat data di database
4. **Start Coding** - Mulai development!

---

## 📞 Need Help?

1. Cek **QUICK_REFERENCE.md** untuk command lengkap
2. Cek **SETUP_WINDOWS.md** untuk setup detail
3. Lihat error message dengan teliti
4. Google the error
5. Ask team

---

**Happy Coding! 🎉**

---

## Quick Cheatsheet

```powershell
# Full setup dari awal
npm install
npm run setup:db
npm run dev

# Daily workflow
npm run check      # Cek status
npm run dev        # Start server
# Ctrl+C            # Stop server

# Database management
npm run prisma:studio     # GUI database
npm run db:push           # Update schema
npm run prisma:generate   # Regenerate client

# Troubleshooting
npm install               # Fix dependencies
npm run setup:db          # Fix database
.\scripts\check-services.ps1  # Check all services
```
