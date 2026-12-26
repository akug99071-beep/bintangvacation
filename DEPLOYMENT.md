# 🚀 Deployment Guide - Bintang Vacation

Repository: https://github.com/akug99071-beep/bintangvacation

## 📂 Repository Structure

```
bintangvacation (repo)
├── main branch        → Backend (Express + TypeScript + Prisma)
└── frontend branch    → Frontend (React + Vite + TailwindCSS)
```

---

## 🎯 Deploy ke Railway (Recommended)

### **Step 1: Deploy Backend**

1. **Login Railway**
   ```
   https://railway.app
   Login dengan GitHub
   ```

2. **New Project → Deploy from GitHub**
   ```
   - Pilih repo: akug99071-beep/bintangvacation
   - Branch: main
   - Railway auto-detect Node.js
   ```

3. **Add PostgreSQL Database**
   ```
   - Klik "New" → "Database" → "PostgreSQL"
   - Railway auto-set DATABASE_URL ke backend
   ```

4. **Add Redis**
   ```
   - Klik "New" → "Database" → "Redis"  
   - Railway auto-set REDIS_URL ke backend
   ```

5. **Set Environment Variables**
   ```
   Settings → Variables → Add:
   
   NODE_ENV=production
   JWT_SECRET=your-super-secret-jwt-key-change-this
   JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this
   JWT_EXPIRES_IN=8h
   JWT_REFRESH_EXPIRES_IN=7d
   OPENAI_API_KEY=sk-your-openai-key (optional)
   ```

6. **Deploy!**
   ```
   - Railway auto-deploy
   - Tunggu ~2-3 menit
   - Backend live di: https://your-app.railway.app
   ```

7. **Run Prisma Migration**
   ```
   Di Railway dashboard:
   - Service → Settings → Deploy
   - Atau manual via Railway CLI:
     railway run npx prisma db push
     railway run npx prisma db seed
   ```

---

### **Step 2: Deploy Frontend**

**Option A: Railway (Same Project)**

1. **New Service in Same Project**
   ```
   - Klik "New" → "GitHub Repo"
   - Pilih repo: akug99071-beep/bintangvacation
   - Branch: frontend
   ```

2. **Configure Build**
   ```
   Settings → Build:
   - Build Command: npm run build
   - Start Command: npm run preview
   - Root Directory: (leave blank)
   ```

3. **Set Environment Variable**
   ```
   VITE_API_URL=https://your-backend.railway.app
   ```

4. **Deploy!**
   ```
   - Frontend live di: https://your-frontend.railway.app
   ```

**Option B: Vercel (Faster & Free)**

1. **Login Vercel**
   ```
   https://vercel.com
   Login dengan GitHub
   ```

2. **Import Project**
   ```
   - New Project → Import from GitHub
   - Pilih: akug99071-beep/bintangvacation
   - Branch: frontend
   ```

3. **Configure**
   ```
   Framework Preset: Vite
   Root Directory: (leave blank)
   
   Environment Variables:
   VITE_API_URL = https://your-backend.railway.app
   ```

4. **Deploy!**
   ```
   - Vercel auto-build & deploy
   - Frontend live di: https://your-app.vercel.app
   ```

---

## 🔧 Post-Deployment Setup

### **1. Run Database Migrations**

Railway CLI:
```bash
railway login
railway link
railway run npx prisma db push
railway run npx prisma db seed
```

### **2. Create Admin User**

Backend service akan auto-create admin user saat seed:
```
Email: admin@bintangvacation.com
Password: admin123
```

**⚠️ WAJIB ganti password setelah deployment!**

### **3. Test Application**

1. **Frontend**: Open deployed URL
2. **Backend Health Check**: `https://your-backend.railway.app/health`
3. **Login Admin**: `https://your-frontend.vercel.app/login`

---

## 🌐 Custom Domain (Optional)

### **Railway:**
```
Service → Settings → Domains
→ Add Custom Domain
→ Update DNS records di domain provider
```

### **Vercel:**
```
Project Settings → Domains
→ Add Domain
→ Update DNS records
```

**DNS Records:**
```
A Record:
Type: A
Name: @ (atau subdomain)
Value: (provided by Railway/Vercel)

CNAME Record:
Type: CNAME
Name: www
Value: your-app.railway.app
```

---

## 💰 Cost Estimation

### **Railway Free Tier:**
- $5 credit/month
- Good for ~500 hours runtime
- Covers: Backend + PostgreSQL + Redis
- **Cost if exceed:** ~$5-10/month

### **Vercel Free Tier:**
- Unlimited bandwidth
- 100GB bandwidth/month
- Perfect for frontend
- **Cost:** $0

### **Total Free Tier:**
- Backend: Railway ($5 credit)
- Frontend: Vercel (Free)
- **Upgrade when needed:** ~$5-10/month

---

## 📊 Monitoring

### **Railway:**
```
Dashboard → Metrics
- CPU usage
- Memory
- Request count
- Logs
```

### **Vercel:**
```
Analytics → Overview
- Page views
- Visitors
- Performance
```

---

## 🔄 Auto-Deploy

### **Backend (Railway):**
```
Every git push to main branch
→ Railway auto-build & deploy
```

### **Frontend (Vercel):**
```
Every git push to frontend branch
→ Vercel auto-build & deploy
```

**Workflow:**
```bash
# Update backend
cd C:\Users\User\Documents\btv
git add .
git commit -m "feat: add new feature"
git push origin main
# Railway auto-deploy ✨

# Update frontend
cd C:\Users\User\Documents\bintang-vacation-frontend
git add .
git commit -m "feat: add new feature"
git push origin frontend
# Vercel auto-deploy ✨
```

---

## 🐛 Troubleshooting

### **Backend Error: "Cannot connect to database"**
```
1. Check DATABASE_URL environment variable
2. Restart PostgreSQL service di Railway
3. Check logs: railway logs
```

### **Frontend Error: "Network Error"**
```
1. Check VITE_API_URL correct
2. Check backend is running
3. Check CORS settings di backend
```

### **Prisma Migration Failed**
```
railway run npx prisma generate
railway run npx prisma db push --accept-data-loss
railway run npx prisma db seed
```

---

## 📝 Environment Variables Checklist

### **Backend (.env):**
- [x] NODE_ENV=production
- [x] DATABASE_URL (auto from Railway)
- [x] REDIS_URL (auto from Railway)
- [x] JWT_SECRET
- [x] JWT_REFRESH_SECRET
- [ ] OPENAI_API_KEY (optional)

### **Frontend (.env):**
- [x] VITE_API_URL=https://backend-url

---

## 🎉 Deployment Complete!

Your app is now live:
- **Frontend**: https://your-app.vercel.app
- **Backend API**: https://your-backend.railway.app
- **Admin Panel**: https://your-app.vercel.app/login

**Next Steps:**
1. Update WhatsApp number di frontend
2. Add OpenAI API key untuk AI blog generator
3. Customize content & images
4. Add custom domain
5. Monitor usage & performance

---

**Repository:** https://github.com/akug99071-beep/bintangvacation
**Support:** Create issue di GitHub repo
