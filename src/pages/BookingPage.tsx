import { useEffect, useState, type FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card from '../components/ui/Card';
import tourService from '../services/tour.service';
import type { Tour } from '../types';

export default function BookingPage() {
  const { tourId } = useParams<{ tourId: string }>();
  const navigate = useNavigate();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    startDate: '',
    pax: 2,
    notes: '',
  });

  useEffect(() => {
    if (tourId) {
      loadTour(tourId);
    }
  }, [tourId]);

  const loadTour = async (id: string) => {
    try {
      const data = await tourService.getTourById(id);
      setTour(data);
    } catch (error) {
      console.error('Error loading tour:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!tour) return;

    // Calculate total price
    const totalPrice = tour.pricePerPax * formData.pax;

    // Create booking data for confirmation page
    const bookingData = {
      tour,
      ...formData,
      totalPrice,
    };

    // Navigate to confirmation page with booking data
    navigate('/booking/confirm', { state: bookingData });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FBF8FD' }}>
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat form booking...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FBF8FD' }}>
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-body-lg" style={{ color: '#45464E' }}>Tour tidak ditemukan</p>
        </div>
        <Footer />
      </div>
    );
  }

  const totalPrice = tour.pricePerPax * formData.pax;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FBF8FD' }}>
      <Navbar />

      <section className="py-section flex-grow">
        <div className="container-custom max-w-5xl">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="material-symbols-outlined text-5xl" style={{ color: '#C9A24D' }}>confirmation_number</span>
            <h1 className="text-display-lg text-center">Form Pemesanan</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nama Lengkap */}
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Nama Lengkap <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      className="input-field"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Email <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="input-field"
                      placeholder="nama@email.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      No. WhatsApp <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="input-field"
                      placeholder="08123456789"
                    />
                  </div>

                  {/* Start Date */}
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Tanggal Mulai <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.startDate}
                      onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                      className="input-field"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  {/* Pax */}
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Jumlah Peserta <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min={tour.minPax}
                      max={tour.maxPax}
                      value={formData.pax}
                      onChange={e => setFormData({ ...formData, pax: parseInt(e.target.value) })}
                      className="input-field"
                    />
                    <p className="text-body-sm mt-1" style={{ color: '#45464E' }}>
                      Min. {tour.minPax} orang, Max. {tour.maxPax} orang
                    </p>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Catatan (Opsional)
                    </label>
                    <textarea
                      rows={4}
                      value={formData.notes}
                      onChange={e => setFormData({ ...formData, notes: e.target.value })}
                      className="input-field"
                      placeholder="Permintaan khusus, alergi makanan, dll."
                    />
                  </div>

                  {/* Submit */}
                  <button type="submit" className="btn-gold w-full text-body-lg py-4">
                    Lanjutkan ke Konfirmasi →
                  </button>
                </form>
              </Card>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <Card className="border-2 border-gold-container">
                  <h3 className="text-title-md font-semibold text-primary mb-4">📋 Ringkasan Booking</h3>

                  <div className="space-y-3 mb-6">
                    <div>
                      <p className="text-body-sm text-on-surface-variant">Paket Tour</p>
                      <p className="text-body-md font-semibold text-on-surface">{tour.title}</p>
                    </div>
                    <div>
                      <p className="text-body-sm text-on-surface-variant">Durasi</p>
                      <p className="text-body-md font-semibold text-on-surface">{tour.duration}</p>
                    </div>
                    <div>
                      <p className="text-body-sm text-on-surface-variant">Harga per orang</p>
                      <p className="text-body-md font-mono font-semibold text-gold">
                        {formatPrice(tour.pricePerPax)}
                      </p>
                    </div>
                    <div>
                      <p className="text-body-sm text-on-surface-variant">Jumlah peserta</p>
                      <p className="text-body-md font-semibold text-on-surface">{formData.pax} orang</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-outline-variant">
                    <div className="flex justify-between items-center">
                      <p className="text-title-md font-semibold text-on-surface">Total</p>
                      <p className="text-title-lg font-mono font-bold text-gold">
                        {formatPrice(totalPrice)}
                      </p>
                    </div>
                    <p className="text-body-sm text-on-surface-variant mt-2">
                      * Harga sudah termasuk pajak & biaya admin
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
