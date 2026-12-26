import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import tourService from '../services/tour.service';
import type { Tour } from '../types';

export default function TourDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);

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
          <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat detail tour...</p>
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
          <div className="text-center">
            <p className="text-body-lg mb-4" style={{ color: '#45464E' }}>Tour tidak ditemukan</p>
            <Link to="/tours" className="btn-primary inline-block">
              Kembali ke Paket Tour
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Hero Image */}
      <div className="h-80 md:h-96 overflow-hidden bg-surface-container">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <section className="py-section">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title & Tags */}
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge variant="secondary">
                    <span className="material-symbols-outlined text-sm mr-1">location_on</span>
                    {tour.city}
                  </Badge>
                  <Badge variant="default">
                    <span className="material-symbols-outlined text-sm mr-1">schedule</span>
                    {tour.duration}
                  </Badge>
                  {tour.featured && (
                    <Badge variant="gold">
                      <span className="material-symbols-outlined text-sm mr-1">star</span>
                      Pilihan
                    </Badge>
                  )}
                </div>
                <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0F224A' }}>
                  {tour.title}
                </h1>
                <p className="text-body-lg leading-relaxed" style={{ color: '#45464E' }}>
                  {tour.description}
                </p>
              </div>

              {/* Highlights */}
              <Card>
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-3xl" style={{ color: '#C9A24D' }}>auto_awesome</span>
                  <h2 className="font-headline text-2xl font-semibold" style={{ color: '#0F224A' }}>Highlights</h2>
                </div>
                <ul className="space-y-3">
                  {tour.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-body-md" style={{ color: '#1B1B1E' }}>
                      <span className="material-symbols-outlined text-xl" style={{ color: '#C9A24D' }}>star</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Itinerary */}
              <Card>
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-3xl" style={{ color: '#C9A24D' }}>event</span>
                  <h2 className="font-headline text-2xl font-semibold" style={{ color: '#0F224A' }}>Itinerary</h2>
                </div>
                <div className="space-y-6">
                  {tour.itinerary.map((day) => (
                    <div key={day.day} className="pl-4" style={{ borderLeft: '4px solid #C9A24D' }}>
                      <h3 className="text-xl font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                        Hari {day.day}: {day.title}
                      </h3>
                      <ul className="space-y-2">
                        {day.activities.map((activity, idx) => (
                          <li key={idx} className="text-body-md flex items-start gap-2" style={{ color: '#45464E' }}>
                            <span className="material-symbols-outlined text-sm mt-1" style={{ color: '#C9A24D' }}>circle</span>
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                      {day.meals && day.meals.length > 0 && (
                        <p className="text-body-sm mt-3 flex items-center gap-1" style={{ color: '#45464E' }}>
                          <span className="material-symbols-outlined text-sm">restaurant</span>
                          Makan: {day.meals.join(', ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="material-symbols-outlined text-2xl" style={{ color: '#0F224A' }}>check_circle</span>
                    <h3 className="text-xl font-semibold" style={{ color: '#0F224A' }}>Sudah Termasuk</h3>
                  </div>
                  <ul className="space-y-3">
                    {tour.inclusions.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-body-md" style={{ color: '#1B1B1E' }}>
                        <span className="material-symbols-outlined text-lg" style={{ color: '#0F224A' }}>check</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="material-symbols-outlined text-2xl" style={{ color: '#BA1A1A' }}>cancel</span>
                    <h3 className="text-xl font-semibold" style={{ color: '#BA1A1A' }}>Tidak Termasuk</h3>
                  </div>
                  <ul className="space-y-3">
                    {tour.exclusions.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-body-md" style={{ color: '#1B1B1E' }}>
                        <span className="material-symbols-outlined text-lg" style={{ color: '#BA1A1A' }}>close</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>

            {/* Sidebar - Booking Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <Card className="border-2" style={{ borderColor: '#FFDF9F' }}>
                  <div className="mb-6">
                    <p className="text-body-md mb-2" style={{ color: '#45464E' }}>Harga mulai dari</p>
                    <p className="text-4xl font-mono font-bold" style={{ color: '#795900' }}>
                      {formatPrice(tour.pricePerPax)}
                      <span className="text-base font-normal" style={{ color: '#45464E' }}> /pax</span>
                    </p>
                    <p className="text-body-sm mt-1" style={{ color: '#45464E' }}>
                      Min. {tour.minPax} orang, Max. {tour.maxPax} orang
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Link to={`/booking/${tour.id}`} className="btn-gold w-full text-center block py-4 text-lg inline-flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined">confirmation_number</span>
                      Pesan Sekarang
                    </Link>
                    <a
                      href={`https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20paket%20${encodeURIComponent(tour.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary w-full text-center block inline-flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined">chat</span>
                      Tanya via WhatsApp
                    </a>
                  </div>

                  <div className="mt-6 pt-6" style={{ borderTop: '1px solid #C5C6D0' }}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="material-symbols-outlined text-xl" style={{ color: '#0F224A' }}>info</span>
                      <h4 className="text-base font-semibold" style={{ color: '#1B1B1E' }}>Info Penting</h4>
                    </div>
                    <ul className="space-y-2 text-body-sm" style={{ color: '#45464E' }}>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-sm" style={{ color: '#0F224A' }}>check</span>
                        Reschedule H-7 tanpa biaya
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-sm" style={{ color: '#0F224A' }}>check</span>
                        DP 30% untuk konfirmasi
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-sm" style={{ color: '#0F224A' }}>check</span>
                        Tour guide berpengalaman
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-sm" style={{ color: '#0F224A' }}>check</span>
                        Transportasi AC nyaman
                      </li>
                    </ul>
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
