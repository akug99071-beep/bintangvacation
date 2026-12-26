import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card from '../components/ui/Card';

export default function BookingConfirmPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  useEffect(() => {
    if (!bookingData) {
      navigate('/tours');
    }
  }, [bookingData, navigate]);

  if (!bookingData) {
    return null;
  }

  const { tour, fullName, email, phone, startDate, pax, notes, totalPrice } = bookingData;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  // Generate WhatsApp message
  const generateWhatsAppMessage = () => {
    const message = `Halo Bintang Vacation! 🌟

Saya ingin memesan paket tour:

📋 *Detail Booking*
- Paket: ${tour.title}
- Durasi: ${tour.duration}
- Kota: ${tour.city}

👤 *Data Pemesan*
- Nama: ${fullName}
- Email: ${email}
- WhatsApp: ${phone}

📅 *Detail Perjalanan*
- Tanggal Mulai: ${formatDate(startDate)}
- Jumlah Peserta: ${pax} orang
${notes ? `- Catatan: ${notes}` : ''}

💰 *Harga*
- Harga/pax: ${formatPrice(tour.pricePerPax)}
- Total: ${formatPrice(totalPrice)}

Mohon konfirmasi ketersediaan dan info pembayaran. Terima kasih!`;

    return encodeURIComponent(message);
  };

  const whatsappUrl = `https://wa.me/6281234567890?text=${generateWhatsAppMessage()}`;

  const handleWhatsAppClick = () => {
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');

    // After 2 seconds, redirect to home
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FBF8FD' }}>
      <Navbar />

      <section className="py-section flex-grow">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">
              <span className="material-symbols-outlined" style={{ fontSize: '96px', color: '#0F9966' }}>check_circle</span>
            </div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0F224A' }}>
              Booking Berhasil Dibuat!
            </h1>
            <p className="text-body-lg" style={{ color: '#45464E' }}>
              Data booking Anda sudah kami terima. Klik tombol di bawah untuk konfirmasi via WhatsApp.
            </p>
          </div>

          <Card className="border-2" style={{ borderColor: '#FFDF9F' }}>
            {/* Booking Details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-2xl" style={{ color: '#0F224A' }}>description</span>
                  <h3 className="text-xl font-semibold" style={{ color: '#0F224A' }}>Detail Booking</h3>
                </div>
                <div className="space-y-3 text-body-md">
                  <div className="flex justify-between">
                    <span style={{ color: '#45464E' }}>Paket Tour</span>
                    <span className="font-semibold text-right" style={{ color: '#1B1B1E' }}>{tour.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#45464E' }}>Durasi</span>
                    <span className="font-semibold" style={{ color: '#1B1B1E' }}>{tour.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#45464E' }}>Kota</span>
                    <span className="font-semibold capitalize" style={{ color: '#1B1B1E' }}>{tour.city}</span>
                  </div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #C5C6D0' }} className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-2xl" style={{ color: '#0F224A' }}>person</span>
                  <h3 className="text-xl font-semibold" style={{ color: '#0F224A' }}>Data Pemesan</h3>
                </div>
                <div className="space-y-3 text-body-md">
                  <div className="flex justify-between">
                    <span style={{ color: '#45464E' }}>Nama</span>
                    <span className="font-semibold" style={{ color: '#1B1B1E' }}>{fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#45464E' }}>Email</span>
                    <span className="font-semibold" style={{ color: '#1B1B1E' }}>{email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#45464E' }}>WhatsApp</span>
                    <span className="font-semibold" style={{ color: '#1B1B1E' }}>{phone}</span>
                  </div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #C5C6D0' }} className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-2xl" style={{ color: '#0F224A' }}>event</span>
                  <h3 className="text-xl font-semibold" style={{ color: '#0F224A' }}>Detail Perjalanan</h3>
                </div>
                <div className="space-y-3 text-body-md">
                  <div className="flex justify-between">
                    <span style={{ color: '#45464E' }}>Tanggal Mulai</span>
                    <span className="font-semibold" style={{ color: '#1B1B1E' }}>{formatDate(startDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#45464E' }}>Jumlah Peserta</span>
                    <span className="font-semibold" style={{ color: '#1B1B1E' }}>{pax} orang</span>
                  </div>
                  {notes && (
                    <div>
                      <p className="mb-1" style={{ color: '#45464E' }}>Catatan</p>
                      <p className="font-semibold" style={{ color: '#1B1B1E' }}>{notes}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6" style={{ borderTop: '2px solid #FFDF9F' }}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-semibold" style={{ color: '#1B1B1E' }}>Total Harga</span>
                  <span className="text-4xl font-mono font-bold" style={{ color: '#795900' }}>
                    {formatPrice(totalPrice)}
                  </span>
                </div>

                {/* WhatsApp Button */}
                <button
                  className="btn-gold w-full text-body-lg py-4 mb-3 inline-flex items-center justify-center gap-2"
                  onClick={handleWhatsAppClick}
                >
                  <span className="material-symbols-outlined">chat</span>
                  Konfirmasi via WhatsApp
                </button>

                <p className="text-body-sm text-center text-on-surface-variant">
                  Anda akan diarahkan ke WhatsApp untuk konfirmasi booking dengan tim kami
                </p>
              </div>
            </div>
          </Card>

          {/* Info Box */}
          <div className="mt-8 rounded-xl p-6" style={{ backgroundColor: '#FFDF9F' }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-2xl" style={{ color: '#795900' }}>info</span>
              <h4 className="text-xl font-semibold" style={{ color: '#795900' }}>Langkah Selanjutnya</h4>
            </div>
            <ol className="space-y-2 text-body-md list-decimal list-inside" style={{ color: '#261A00' }}>
              <li>Klik tombol WhatsApp di atas untuk mengirim booking Anda</li>
              <li>Tim kami akan konfirmasi ketersediaan dalam 1-2 jam</li>
              <li>Bayar DP 30% untuk mengamankan booking</li>
              <li>Terima konfirmasi booking & detail perjalanan via email</li>
            </ol>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
