# 📚 Documentation Index

Panduan lengkap untuk Bintang Vacation API.

---

## 🎯 Untuk Pemula

Baru pertama kali buka project ini? Mulai dari sini:

1. **[START_HERE.md](../START_HERE.md)** ⭐ **MULAI DI SINI!**
   - Quick start guide (5 menit)
   - Paling cocok untuk: Setup pertama kali
   
2. **[SETUP_WINDOWS.md](../SETUP_WINDOWS.md)** 💻
   - Panduan install PostgreSQL & Redis
   - Troubleshooting umum
   - Paling cocok untuk: Setup environment

---

## 🛠️ Untuk Developer

Sudah setup dan siap coding? Baca ini:

1. **[DEVELOPER_NOTES.md](../DEVELOPER_NOTES.md)** 👨‍💻 **WAJIB BACA!**
   - Architecture overview
   - Code conventions
   - Best practices
   - Common tasks
   - Paling cocok untuk: Onboarding developer baru

2. **[QUICK_REFERENCE.md](../QUICK_REFERENCE.md)** 📖
   - Command cheatsheet
   - Shortcuts & tips
   - Emergency commands
   - Paling cocok untuk: Daily reference

---

## 📊 Untuk Project Manager

Mau tau progress dan status project? Lihat ini:

1. **[PROJECT_STATUS.md](../PROJECT_STATUS.md)** 📊
   - Status lengkap project
   - What's done, what's not
   - Architecture overview
   - Statistics
   - Paling cocok untuk: Progress tracking

2. **[SUMMARY.md](../SUMMARY.md)** 📝
   - Ringkasan apa yang sudah dikerjakan
   - Next steps
   - Quick overview
   - Paling cocok untuk: Quick update

---

## 📚 Untuk Reference

Butuh dokumentasi lengkap? Ada di sini:

1. **[README.md](../README.md)** 📚
   - Complete API documentation
   - All endpoints
   - Database schema
   - Project structure
   - Paling cocok untuk: Complete reference

---

## 🗂️ Documentation Map

```
Root/
├── START_HERE.md           ⭐ Start here!
├── SETUP_WINDOWS.md        💻 Installation guide
├── QUICK_REFERENCE.md      📖 Command reference
├── DEVELOPER_NOTES.md      👨‍💻 Developer guide
├── PROJECT_STATUS.md       📊 Project status
├── SUMMARY.md              📝 Summary
├── README.md               📚 Main documentation
│
├── docs/
│   └── INDEX.md            📑 This file
│
├── scripts/
│   ├── check-services.ps1  🔍 Check services
│   ├── setup-db.ps1        🗄️ Setup database
│   ├── start-redis.ps1     🚀 Start Redis
│   └── quick-start.ps1     ⚡ Quick start
│
└── tests/
    ├── auth.http           🧪 Auth tests
    ├── tour-packages.http  🧪 Tour package tests
    ├── bookings.http       🧪 Booking tests
    └── ...
```

---

## 🎓 Learning Path

### Path 1: Setup & Run (New User)
1. START_HERE.md
2. SETUP_WINDOWS.md (if needed)
3. Run `npm run check`
4. Run `npm run dev`

### Path 2: Development (Developer)
1. DEVELOPER_NOTES.md
2. QUICK_REFERENCE.md
3. README.md (API endpoints)
4. Code!

### Path 3: Maintenance (Existing Developer)
1. QUICK_REFERENCE.md (for commands)
2. README.md (for API reference)
3. DEVELOPER_NOTES.md (for conventions)

### Path 4: Review (Manager/Lead)
1. SUMMARY.md (quick overview)
2. PROJECT_STATUS.md (detailed status)
3. README.md (complete picture)

---

## 📋 Documentation by Use Case

### "Saya baru clone repo ini, apa yang harus saya lakukan?"
→ Baca **START_HERE.md**

### "Bagaimana cara install PostgreSQL dan Redis?"
→ Baca **SETUP_WINDOWS.md**

### "Aplikasi error, bagaimana cara debug?"
→ Baca **QUICK_REFERENCE.md** (Troubleshooting section)

### "Saya mau add endpoint baru, bagaimana caranya?"
→ Baca **DEVELOPER_NOTES.md** (Common Tasks)

### "Apa saja command yang sering dipakai?"
→ Baca **QUICK_REFERENCE.md**

### "Bagaimana architecture aplikasi ini?"
→ Baca **DEVELOPER_NOTES.md** (Architecture Overview)

### "Project ini sudah sampai mana?"
→ Baca **PROJECT_STATUS.md** atau **SUMMARY.md**

### "Mana dokumentasi lengkap API-nya?"
→ Baca **README.md**

### "Bagaimana cara test endpoints?"
→ Lihat folder `tests/` → gunakan REST Client extension

---

## 🔧 Helper Scripts

Located in `scripts/` folder:

| Script | Command | Fungsi |
|--------|---------|--------|
| **check-services.ps1** | `npm run check` | Check status semua service |
| **setup-db.ps1** | `npm run setup:db` | Setup database otomatis |
| **start-redis.ps1** | `.\scripts\start-redis.ps1` | Start Redis portable |
| **quick-start.ps1** | `npm run quick-start` | All-in-one setup |

---

## 🧪 Testing Files

Located in `tests/` folder:

| File | Endpoints |
|------|-----------|
| **auth.http** | Register, Login, Verify Email |
| **tour-packages.http** | List, Get, Book packages |
| **tour-plans.http** | Create, Update plans |
| **transports.http** | List, Book transports |
| **bookings.http** | List, Get bookings |
| **payment.http** | Payment, Transactions |
| **activity.http** | Activity recommendations |

**How to use:**
1. Install "REST Client" extension in VS Code
2. Open `.http` file
3. Click "Send Request" above each request

---

## 📞 Quick Links

- **GitHub:** (Add your GitHub URL)
- **API Base URL:** http://localhost:3000/api
- **Health Check:** http://localhost:3000/health
- **Prisma Studio:** http://localhost:5555 (run `npm run prisma:studio`)

---

## 🎯 Quick Actions

### First Time Setup
```powershell
# 1. Check status
npm run check

# 2. Setup database
npm run setup:db

# 3. Start app
npm run dev
```

### Daily Workflow
```powershell
# Start server
npm run dev

# In another terminal: Open Prisma Studio
npm run prisma:studio

# Test endpoints using HTTP files
# (Open tests/*.http in VS Code)
```

### Maintenance
```powershell
# Update dependencies
npm update

# Update database schema
npm run db:push

# Check all services
npm run check
```

---

## 📊 Documentation Statistics

- **Total Documentation Files:** 7
- **Total Helper Scripts:** 4
- **Total Test Files:** 7
- **Total Pages (approx):** 50+
- **Last Updated:** 22 Desember 2024

---

## 💡 Tips

1. **Bookmark this file** untuk quick reference ke dokumentasi lain
2. **Start with START_HERE.md** jika baru pertama kali
3. **Keep QUICK_REFERENCE.md open** saat development
4. **Read DEVELOPER_NOTES.md** sebelum coding
5. **Check PROJECT_STATUS.md** untuk tau progress

---

## 🆘 Need Help?

1. ✅ Check documentation (this index)
2. ✅ Check QUICK_REFERENCE.md (troubleshooting section)
3. ✅ Check error message carefully
4. ✅ Google the error
5. ✅ Ask team/community

---

**Documentation Version:** 1.0.0  
**Last Updated:** 22 Desember 2024  
**Maintained by:** Bintang Vacation Team

---

**Happy Coding! 🚀**
