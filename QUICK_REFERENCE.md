# Quick Reference Guide

Panduan cepat untuk command yang sering digunakan.

## 🚀 Quick Start

```powershell
# Check semua service
npm run check

# Setup database (pertama kali)
npm run setup:db

# Start aplikasi
npm run dev
```

---

## 📦 Installation

```powershell
# Install dependencies
npm install

# Install specific package
npm install <package-name>

# Install dev dependency
npm install -D <package-name>
```

---

## 🗄️ Database Commands

```powershell
# Generate Prisma Client
npm run prisma:generate

# Push schema ke database (tanpa migration)
npm run db:push

# Create migration
npm run prisma:migrate

# Reset database (DANGER!)
npx prisma migrate reset

# Open Prisma Studio (Database GUI)
npm run prisma:studio
```

---

## 🏃 Running the App

```powershell
# Development mode (auto-reload)
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Run with PM2 (background)
pm2 start npm --name "btv-api" -- run dev
pm2 logs btv-api
pm2 stop btv-api
pm2 restart btv-api
```

---

## 🔍 Service Management

### PostgreSQL

```powershell
# Check status
Get-Service postgresql*

# Start service
Start-Service postgresql-x64-15

# Stop service
Stop-Service postgresql-x64-15

# Connect via psql
psql -U postgres -h localhost

# In psql console:
\l                          # List databases
\c bintang_vacation         # Connect to database
\dt                         # List tables
\q                          # Quit
```

### Redis

```powershell
# Check status
Get-Service Redis*

# Start service
Start-Service Redis

# Stop service
Stop-Service Redis

# Or start portable
.\scripts\start-redis.ps1

# Test connection
redis-cli ping
# Output: PONG

# Monitor Redis
redis-cli monitor
```

---

## 🧪 Testing

```powershell
# Run tests (when available)
npm test

# Run tests with coverage
npm run test:coverage

# Test specific file
npm test -- <file-name>
```

### HTTP File Testing

1. Install "REST Client" extension di VS Code
2. Open file `.http` di folder `tests/`
3. Click "Send Request"

Files:
- `tests/auth.http` - Authentication endpoints
- `tests/tour-packages.http` - Tour package endpoints
- `tests/bookings.http` - Booking endpoints
- `tests/tour-plans.http` - Tour plan endpoints
- `tests/transports.http` - Transport endpoints

---

## 🐛 Debugging

```powershell
# Check logs
# (Logs akan tampil di console saat npm run dev)

# Check specific port usage
netstat -ano | findstr :3000
netstat -ano | findstr :5432
netstat -ano | findstr :6379

# Kill process by PID
taskkill /PID <PID> /F

# Check environment variables
Get-Content .env

# Test database connection
npx prisma db pull --preview-feature
```

---

## 🔐 Environment Variables

```powershell
# Edit .env file
notepad .env
# or
code .env

# Required variables:
DATABASE_URL           # PostgreSQL connection string
JWT_SECRET            # JWT signing secret
JWT_REFRESH_SECRET    # JWT refresh token secret
REDIS_URL             # Redis connection string
```

---

## 📊 Database Seeding

```powershell
# Run seed file (if exists)
npm run db:seed

# Or manually with Prisma Studio
npm run prisma:studio
# Then add data via GUI
```

---

## 🛠️ Common Tasks

### Add New Model

1. Edit `prisma/schema.prisma`
2. Add new model
3. Run: `npm run db:push`
4. Run: `npm run prisma:generate`

### Add New Route

1. Create validator: `src/validators/feature.validator.ts`
2. Create service: `src/services/feature.service.ts`
3. Create controller: `src/controllers/feature.controller.ts`
4. Create routes: `src/routes/feature.routes.ts`
5. Register in `src/app.ts`

### Fix "Module not found" Error

```powershell
# Clean install
Remove-Item -Recurse -Force node_modules
npm install
```

### Fix Database Connection Error

1. Check PostgreSQL is running: `Get-Service postgresql*`
2. Check DATABASE_URL in `.env`
3. Test connection: `psql -U postgres -h localhost`
4. Verify database exists: `\l` in psql

### Fix Redis Connection Error

1. Check Redis is running: `Get-Service Redis*`
2. Check REDIS_URL in `.env`
3. Test connection: `redis-cli ping`
4. Try start: `.\scripts\start-redis.ps1`

---

## 📝 Git Workflow

```powershell
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "feat: add feature description"

# Push
git push origin main

# Pull latest
git pull origin main

# Create branch
git checkout -b feature/feature-name

# Switch branch
git checkout main
```

---

## 🔄 Update Dependencies

```powershell
# Check outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm install <package>@latest

# Update Prisma
npm install -D prisma@latest
npm install @prisma/client@latest
npx prisma generate
```

---

## 🚨 Emergency Commands

```powershell
# Reset everything (CAREFUL!)
Remove-Item -Recurse -Force node_modules
npm install
npx prisma migrate reset
npm run prisma:generate
npm run dev

# Kill all Node processes
Get-Process node | Stop-Process -Force

# Clean npm cache
npm cache clean --force

# Reset Git changes
git reset --hard HEAD
git clean -fd
```

---

## 🌐 Deployment (Coming Soon)

```powershell
# Build for production
npm run build

# Test production build locally
npm start

# Deploy to server
# (Instructions coming in deployment guide)
```

---

## 📚 Useful Links

- **Prisma Docs:** https://www.prisma.io/docs
- **Express Docs:** https://expressjs.com/
- **TypeScript Docs:** https://www.typescriptlang.org/docs
- **Zod Docs:** https://zod.dev/
- **PostgreSQL Docs:** https://www.postgresql.org/docs/
- **Redis Docs:** https://redis.io/docs/

---

## 🆘 Get Help

1. Check error message carefully
2. Check this guide
3. Check SETUP_WINDOWS.md
4. Check README.md
5. Google the error
6. Ask team

---

## 🎯 Shortcuts

| Command | Description |
|---------|-------------|
| `npm run check` | Check all services |
| `npm run dev` | Start dev server |
| `npm run build` | Build production |
| `npm run prisma:studio` | Open DB GUI |
| `Ctrl+C` | Stop server |
| `npx prisma db push` | Sync DB schema |

---

**Happy coding! 🎉**
