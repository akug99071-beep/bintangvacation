import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import TourCard from '../components/tour/TourCard';
import tourService from '../services/tour.service';
import type { Tour } from '../types';

export default function HomePage() {
  const [featuredTours, setFeaturedTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedTours();
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  const loadFeaturedTours = async () => {
    try {
      const tours = await tourService.getTours();
      // Filter featured tours on client side for now
      setFeaturedTours(tours.filter(t => t.status === 'active').slice(0, 3));
    } catch (error) {
      console.error('Error loading featured tours:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF8FD' }}>
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: '#0F224A', color: '#FFFFFF' }}
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(15, 34, 74, 0.95), rgba(15, 34, 74, 0.85), rgba(15, 34, 74, 0.75))',
              zIndex: 1
            }}
          />
          {/* TODO: Add real hero background image */}
        </div>

        <div className="container-custom relative py-16 md:py-24" style={{ zIndex: 2 }}>
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                backgroundColor: 'rgba(201, 164, 77, 0.2)',
                border: '1px solid #C9A24D'
              }}>
              <span className="material-symbols-outlined" style={{
                fontSize: '20px',
                color: '#EBC168',
                fontVariationSettings: "'FILL' 1"
              }}>
                star
              </span>
              <span className="text-sm font-semibold" style={{ color: '#FFFFFF' }}>
                4.9/5 Ulasan Tamu · Jakarta, Bandung, Yogyakarta & Malang
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-display-lg-mobile md:text-display-lg mb-6" style={{ color: '#FFFFFF' }}>
              Jelajah Jawa Lebih Berkelas, Rapi & Transparan
            </h1>

            {/* Description */}
            <p className="text-body-lg mb-8" style={{ color: '#DAE2FF', maxWidth: '600px' }}>
              Paket wisata privat dan grup kecil ke Bandung, Yogyakarta, Malang, dan Jakarta.
              Semua sudah termasuk transportasi AC, hotel pilihan, dan tiket masuk tanpa biaya tersembunyi.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/tours" className="btn-gold">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>explore</span>
                <span>Lihat Paket Tour</span>
              </Link>
              <a
                href="https://wa.me/6281234567890?text=Halo%20Bintang%20Vacation"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>chat</span>
                <span>Chat WhatsApp</span>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8"
              style={{ borderTop: '1px solid rgba(201, 164, 77, 0.3)' }}>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined" style={{ fontSize: '24px', color: '#EBC168' }}>
                  verified
                </span>
                <span className="text-sm" style={{ color: '#FFFFFF' }}>
                  Harga All-In Tanpa Biaya Tersembunyi
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined" style={{ fontSize: '24px', color: '#EBC168' }}>
                  event_available
                </span>
                <span className="text-sm" style={{ color: '#FFFFFF' }}>
                  Gratis Reschedule Hingga H-7
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined" style={{ fontSize: '24px', color: '#EBC168' }}>
                  directions_car
                </span>
                <span className="text-sm" style={{ color: '#FFFFFF' }}>
                  Armada Privat AC & Driver Berpengalaman
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-wider mb-2 block"
                style={{ color: '#795900' }}>
                Paket Pilihan
              </span>
              <h2 className="text-headline-lg-mobile md:text-headline-lg" style={{ color: '#0F224A' }}>
                Paket Wisata 4 Kota Favorit
              </h2>
              <p className="text-body-md mt-3" style={{ color: '#45464E' }}>
                Dirancang khusus untuk liburan akhir pekan maupun cuti keluarga dengan rincian fasilitas yang jelas sejak awal.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat paket tour...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredTours.map(tour => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>

              <div className="text-center mt-12">
                <Link to="/tours" className="btn-primary">
                  <span>Lihat Semua Paket</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                    arrow_forward
                  </span>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16" style={{ backgroundColor: '#F5F3F7' }}>
        <div className="container-custom">
          <h2 className="text-headline-lg-mobile md:text-headline-lg text-center mb-12"
            style={{ color: '#0F224A' }}>
            Mengapa Pilih Kami?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="mb-4 flex justify-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#FFDF9F' }}>
                  <span className="material-symbols-outlined" style={{
                    fontSize: '32px',
                    color: '#795900',
                    fontVariationSettings: "'FILL' 1"
                  }}>
                    map
                  </span>
                </div>
              </div>
              <h3 className="text-title-lg mb-3" style={{ color: '#0F224A' }}>
                Itinerary Rapi
              </h3>
              <p className="text-body-md" style={{ color: '#45464E' }}>
                Rencana perjalanan terstruktur dengan detail waktu, lokasi, dan aktivitas yang jelas
              </p>
            </div>

            <div className="card text-center">
              <div className="mb-4 flex justify-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#FFDF9F' }}>
                  <span className="material-symbols-outlined" style={{
                    fontSize: '32px',
                    color: '#795900',
                    fontVariationSettings: "'FILL' 1"
                  }}>
                    payments
                  </span>
                </div>
              </div>
              <h3 className="text-title-lg mb-3" style={{ color: '#0F224A' }}>
                Harga Transparan
              </h3>
              <p className="text-body-md" style={{ color: '#45464E' }}>
                All-in pricing tanpa biaya tersembunyi. Yang tertera adalah yang Anda bayar
              </p>
            </div>

            <div className="card text-center">
              <div className="mb-4 flex justify-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#FFDF9F' }}>
                  <span className="material-symbols-outlined" style={{
                    fontSize: '32px',
                    color: '#795900',
                    fontVariationSettings: "'FILL' 1"
                  }}>
                    local_taxi
                  </span>
                </div>
              </div>
              <h3 className="text-title-lg mb-3" style={{ color: '#0F224A' }}>
                Transportasi Nyaman
              </h3>
              <p className="text-body-md" style={{ color: '#45464E' }}>
                Mobil/bus ber-AC dengan driver berpengalaman dan tour guide ramah
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16" style={{ backgroundColor: '#FFDF9F' }}>
        <div className="container-custom text-center">
          <h2 className="text-headline-lg-mobile md:text-headline-lg mb-4" style={{ color: '#0F224A' }}>
            Siap Memulai Petualangan?
          </h2>
          <p className="text-body-lg mb-8 max-w-2xl mx-auto" style={{ color: '#261A00' }}>
            Hubungi kami via WhatsApp untuk konsultasi gratis dan penawaran khusus
          </p>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Bintang%20Vacation%2C%20saya%20ingin%20bertanya%20tentang%20paket%20tour"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>chat</span>
            <span>Chat WhatsApp</span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
