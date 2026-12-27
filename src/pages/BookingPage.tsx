import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card from '../components/ui/Card';
import tourService from '../services/tour.service';
import type { TourPackage } from '../types';

export default function BookingPage() {
  const { id } = useParams<{ id: string }>();
  const [tour, setTour] = useState<TourPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    startDate: '',
    pax: 1,
    notes: '',
  });

  useEffect(() => {
    if (id) {
      loadTour(id);
    }
  }, [id]);

  const loadTour = async (tourId: string) => {
    try {
      const data = await tourService.getTourById(tourId);
      setTour(data);
    } catch (error) {
      console.error('Error loading tour:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Fitur booking sedang dalam pengembangan. Silakan hubungi WhatsApp untuk pemesanan.');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading || !tour) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FBF8FD' }}>
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat...</p>
        </div>
        <Footer />
      </div>
    );
  }

  const totalPrice = tour.price * formData.pax;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <section className="py-section">
        <div className="container-custom max-w-4xl">
          <h1 className="font-headline text-display-sm mb-8 text-center" style={{ color: '#1B1B1E' }}>
            Form Pemesanan Tour
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <h2 className="font-headline text-title-lg mb-6" style={{ color: '#1B1B1E' }}>
                    Informasi Pemesan
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                        Nama Lengkap <span style={{ color: '#BA1A1A' }}>*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                        className="input-field"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                          Email <span style={{ color: '#BA1A1A' }}>*</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                          className="input-field"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                          No. Telepon <span style={{ color: '#BA1A1A' }}>*</span>
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          className="input-field"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                          Tanggal Keberangkatan <span style={{ color: '#BA1A1A' }}>*</span>
                        </label>
                        <input
                          type="date"
                          value={formData.startDate}
                          onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                          className="input-field"
                          required
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>

                      <div>
                        <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                          Jumlah Peserta <span style={{ color: '#BA1A1A' }}>*</span>
                        </label>
                        <input
                          type="number"
                          value={formData.pax}
                          onChange={e => setFormData({ ...formData, pax: Number(e.target.value) })}
                          className="input-field"
                          required
                          min={1}
                          max={tour.capacity}
                        />
                        <p className="text-sm mt-1" style={{ color: '#79747E' }}>
                          Max. {tour.capacity} orang
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                        Catatan Tambahan (Opsional)
                      </label>
                      <textarea
                        value={formData.notes}
                        onChange={e => setFormData({ ...formData, notes: e.target.value })}
                        className="input-field"
                        rows={4}
                        placeholder="Permintaan khusus, alergi makanan, dll."
                      />
                    </div>
                  </div>
                </Card>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <h3 className="font-headline text-title-md mb-4" style={{ color: '#1B1B1E' }}>
                    Ringkasan Pesanan
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div>
                      <p className="text-body-sm" style={{ color: '#79747E' }}>Paket Tour</p>
                      <p className="text-body-md font-semibold" style={{ color: '#1B1B1E' }}>{tour.title}</p>
                    </div>

                    <div>
                      <p className="text-body-sm" style={{ color: '#79747E' }}>Destinasi</p>
                      <p className="text-body-md font-semibold" style={{ color: '#1B1B1E' }}>{tour.destination}</p>
                    </div>

                    <div>
                      <p className="text-body-sm" style={{ color: '#79747E' }}>Durasi</p>
                      <p className="text-body-md font-semibold" style={{ color: '#1B1B1E' }}>{tour.durationDays} hari</p>
                    </div>

                    <div>
                      <p className="text-body-sm" style={{ color: '#79747E' }}>Harga per paket</p>
                      <p className="text-body-md font-semibold" style={{ color: '#1B1B1E' }}>
                        {formatPrice(tour.price)}
                      </p>
                    </div>

                    <div>
                      <p className="text-body-sm" style={{ color: '#79747E' }}>Jumlah Peserta</p>
                      <p className="text-body-md font-semibold" style={{ color: '#1B1B1E' }}>{formData.pax} orang</p>
                    </div>
                  </div>

                  <div className="pt-4 mb-6" style={{ borderTop: '2px solid #C5C6D0' }}>
                    <p className="text-body-md mb-2" style={{ color: '#45464E' }}>Total Pembayaran</p>
                    <p className="font-mono text-display-sm font-bold" style={{ color: '#795900' }}>
                      {formatPrice(totalPrice)}
                    </p>
                  </div>

                  <button type="submit" className="btn-gold w-full">
                    Lanjutkan Pemesanan
                  </button>

                  <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: '#FFF9E5' }}>
                    <p className="text-sm" style={{ color: '#5D4E00' }}>
                      <strong>Note:</strong> Fitur booking online sedang dalam pengembangan. Untuk sementara, silakan hubungi WhatsApp kami.
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
