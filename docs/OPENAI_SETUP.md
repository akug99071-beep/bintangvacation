# Setup OpenAI API untuk AI Blog Generator

## Overview

Blog AI Generator menggunakan **OpenAI GPT-4o-mini** untuk generate konten blog berkualitas tinggi tentang destinasi wisata di Indonesia.

## Fitur AI Blog Generator

✅ **Generate artikel lengkap** (400-1500 kata) based on:
- Destinasi (Bandung, Yogyakarta, Jakarta, Malang, dll)
- Tone & style (Informatif, Casual, Inspiratif, Praktis)
- Topics (Tempat Wisata, Kuliner, Budaya, Tips, dll)
- Length (Short, Medium, Long)

✅ **Output terstruktur**:
- SEO-friendly title (<60 char)
- Engaging excerpt (<160 char)
- Markdown content dengan heading & struktur
- Keywords array untuk SEO (5-7 keywords)
- Auto-calculate read time

✅ **Fallback ke mock content** jika API key tidak tersedia

---

## Cara Setup

### 1. Dapatkan OpenAI API Key

1. Buka [platform.openai.com/signup](https://platform.openai.com/signup)
2. Daftar atau login ke akun OpenAI
3. Pergi ke [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
4. Klik **"Create new secret key"**
5. Beri nama (misal: "Bintang Vacation Blog Generator")
6. Copy API key (format: `sk-...`)
7. ⚠️ **SIMPAN API KEY** - tidak bisa dilihat lagi!

### 2. Install OpenAI SDK (Sudah Dilakukan)

```bash
npm install openai
```

### 3. Tambahkan API Key ke `.env`

Edit file `.env` di root project:

```env
# OpenAI API (untuk AI Blog Generator)
OPENAI_API_KEY=sk-your-actual-api-key-here
```

**JANGAN commit API key ke git!** File `.env` sudah ada di `.gitignore`.

### 4. Restart Backend Server

```bash
npm run dev
```

### 5. Test di Admin Panel

1. Login ke admin panel → AI Blog Generator
2. Pilih destinasi & settings
3. Klik **Generate Blog**
4. Tunggu 5-15 detik (tergantung panjang artikel)
5. AI akan generate artikel lengkap!

---

## Model & Pricing

### GPT-4o-mini (Recommended)

**Dipakai di project ini:**
- Model: `gpt-4o-mini`
- Speed: ⚡ Cepat (3-10 detik)
- Quality: ⭐⭐⭐⭐ Sangat baik
- Price: 💰 **$0.150 / 1M input tokens, $0.600 / 1M output tokens**

**Estimasi biaya per blog:**
- Short (400-600 kata): ~$0.001 - $0.002
- Medium (700-1000 kata): ~$0.002 - $0.003
- Long (1200-1500 kata): ~$0.003 - $0.005

**Estimasi untuk 100 blog posts:** ~$0.20 - $0.40

### Alternatif: GPT-3.5-turbo (Lebih Murah)

Jika ingin lebih hemat, ganti di `src/services/openai.service.ts`:

```typescript
model: 'gpt-3.5-turbo', // Ganti dari 'gpt-4o-mini'
```

**Pricing:**
- Input: $0.50 / 1M tokens
- Output: $1.50 / 1M tokens
- Quality: ⭐⭐⭐ Baik (tapi kurang detail dibanding GPT-4o-mini)

---

## Cara Kerja

### 1. Frontend Request

User klik "Generate Blog" di admin panel → Frontend call API:

```javascript
POST /api/blogs/generate
{
  "destination": "Bandung",
  "tone": "informative",
  "topics": ["Tempat Wisata", "Kuliner Lokal", "Tips Perjalanan"],
  "length": "medium"
}
```

### 2. Backend Processing

`blog.controller.ts` → `openai.service.ts`:

1. **Build Prompt** - structured prompt dengan destinasi, tone, topics
2. **Call OpenAI API** - GPT-4o-mini dengan temperature 0.8 (creative)
3. **Parse Response** - JSON response dengan title, excerpt, content, keywords
4. **Calculate Read Time** - word count / 200 (avg reading speed)
5. **Return JSON** - frontend display di preview

### 3. Response

```json
{
  "success": true,
  "data": {
    "title": "Wisata Bandung: Panduan Lengkap Destinasi, Kuliner & Tips 2024",
    "excerpt": "Jelajahi Bandung dengan panduan praktis ini...",
    "content": "## Menjelajahi Keindahan Bandung\n\nBandung...",
    "keywords": ["wisata bandung", "kuliner bandung", "travel bandung"],
    "readTime": 5
  }
}
```

---

## Prompt Engineering

Prompt yang digunakan di `openai.service.ts`:

```
Tulis sebuah artikel blog lengkap tentang wisata [destination]

**Tone**: [tone]
**Topik**: [topics]
**Panjang**: [wordCount] kata
**Bahasa**: Indonesia

Format: JSON
{
  "title": "...",
  "excerpt": "...",
  "content": "markdown...",
  "keywords": [...]
}

Panduan:
1. Intro engaging
2. Bahas topik secara mendalam
3. Tips praktis
4. Subheading untuk struktur
5. CTA untuk booking
6. Tone natural
7. Data & fakta
8. Budget & estimasi biaya
```

**Tips Optimize Prompt:**
- Tambahkan contoh output di prompt untuk guide AI
- Sebutkan format markdown specifik (## heading, bullet points)
- Request angka & data untuk kredibilitas
- Minta CTA untuk conversion

---

## Fallback Mode

Jika **OPENAI_API_KEY tidak set** atau invalid:

```json
{
  "success": true,
  "data": { ...mock content... },
  "message": "Using mock content (OpenAI API key not configured)"
}
```

Frontend tetap berfungsi dengan mock content template.

---

## Monitoring Usage

### Track OpenAI Usage:

1. Buka [platform.openai.com/usage](https://platform.openai.com/usage)
2. Lihat usage per hari/bulan
3. Set **usage limits** untuk prevent overspending:
   - Settings → Limits → Set monthly budget

### Recommended Limits:

- **Dev/Testing**: $5/month
- **Production (Low traffic)**: $10-20/month
- **Production (High traffic)**: $50-100/month

---

## Troubleshooting

### Error: "Failed to generate blog content with AI"

**Causes:**
1. ❌ API key invalid
2. ❌ API key expired atau revoked
3. ❌ Quota exceeded
4. ❌ OpenAI service down

**Solutions:**
1. Check API key di `.env` → regenerate jika perlu
2. Check usage di dashboard → top up jika low balance
3. Wait & retry (may be temporary issue)
4. Check OpenAI status: [status.openai.com](https://status.openai.com)

### Error: Rate Limit

```
Error: Rate limit reached
```

**Solution:**
- Wait 1 minute & retry
- Upgrade OpenAI plan (Tier 1+ → higher limits)

### Slow Response (>30 seconds)

**Solutions:**
- Reduce article length
- Simplify prompt
- Use gpt-3.5-turbo (faster but lower quality)

---

## Best Practices

### ✅ DO:

- Set monthly budget limits
- Monitor usage regularly
- Use mock content untuk testing/development
- Cache generated blogs (jangan regenerate yang sama)
- Validate API key on startup

### ❌ DON'T:

- Commit API key ke git
- Share API key publicly
- Generate 100+ blogs at once (rate limit)
- Use pada public endpoint tanpa auth

---

## Alternative: Self-Hosted AI (Future)

Jika ingin avoid OpenAI costs, bisa pakai:

1. **Llama 2/3** (Meta) - open source
2. **Mistral** - open source, good quality
3. **Gemini** (Google) - ada free tier

Tapi perlu setup infrastructure & lebih complex.

---

## Summary

**Current Setup:**
- ✅ OpenAI SDK installed
- ✅ Service layer created (`openai.service.ts`)
- ✅ Integrated ke blog controller
- ✅ Fallback to mock if no API key
- ✅ ENV variable configured

**To Activate:**
1. Get API key dari [platform.openai.com](https://platform.openai.com)
2. Add ke `.env`: `OPENAI_API_KEY=sk-...`
3. Restart server
4. Test di admin panel!

**Estimated Cost:** ~$0.002 - $0.005 per blog article

🎉 **Happy generating!**
