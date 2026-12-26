# Customer Flow - Bintang Vacation

## Flow Tanpa Login (Customer)

Customer **TIDAK PERLU LOGIN** untuk memesan paket tour. Semua informasi dan pembayaran dilakukan via WhatsApp.

### Journey Customer:

1. **Browse Tours**
   - Customer buka website → lihat paket tour di homepage
   - Klik "Paket Tour" di navbar → lihat semua paket
   - Filter berdasarkan kota (Bandung, Yogyakarta, Jakarta, Malang)

2. **Lihat Detail Tour**
   - Klik tour card → detail lengkap tour
   - Info: highlights, inclusions, exclusions, itinerary
   - Klik tombol "Pesan Sekarang"

3. **Isi Form Booking** (Tanpa Login!)
   - Form booking: nama, email, phone, tanggal, jumlah peserta, catatan
   - Hitung otomatis total harga
   - Submit form

4. **Konfirmasi & Redirect WhatsApp**
   - Halaman konfirmasi booking dengan ringkasan
   - Tombol "Konfirmasi via WhatsApp"
   - Auto-generate WhatsApp message dengan detail booking
   - Redirect ke WhatsApp Web/App dengan pesan pre-filled

5. **Lanjut di WhatsApp**
   - Customer chat dengan admin Bintang Vacation
   - Diskusi detail, konfirmasi ketersediaan
   - Admin kirim info pembayaran (DP/Full Payment)
   - Customer bayar & kirim bukti transfer
   - Admin konfirmasi pembayaran
   - Admin kirim e-ticket & detail perjalanan

### Keuntungan Flow Tanpa Login:

✅ **Lebih cepat** - tidak perlu registrasi  
✅ **Lebih mudah** - langsung ke WhatsApp  
✅ **Personal touch** - chat langsung dengan admin  
✅ **Fleksibel** - bisa custom itinerary via chat  
✅ **Trust** - customer merasa lebih aman chat langsung  

### Pages yang Accessible Tanpa Login:

- ✅ Homepage (/)
- ✅ Paket Tour (/tours)
- ✅ Detail Tour (/tours/:id)
- ✅ Blog (/blog, /blog/:slug)
- ✅ FAQ (/faq)
- ✅ Booking Form (/booking/:tourId)
- ✅ Booking Confirmation (/booking/confirm)

### Admin Panel (Perlu Login):

- 🔒 Dashboard (/admin)
- 🔒 Manage Tours (/admin/tours)
- 🔒 Manage Bookings (/admin/bookings)
- 🔒 Manage Blogs (/admin/blogs)
- 🔒 AI Blog Generator (/admin/blogs/generate)

Admin login via `/login` dengan credentials:
- Email: admin@bintangvacation.com
- Password: admin123

---

## Nomor WhatsApp

Default: **+62 812-3456-7890**

Ganti di file:
- `src/pages/BookingConfirmPage.tsx` → line `whatsappUrl`
- `src/pages/FAQPage.tsx` → link WhatsApp CTA
- `src/components/layout/Footer.tsx` → kontak WhatsApp (jika ada)

Format: `https://wa.me/6281234567890?text=...`
