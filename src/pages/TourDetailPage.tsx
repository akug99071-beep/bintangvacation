import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import tourService from '../services/tour.service';
import type { TourPackage } from '../types';

export default function TourDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [tour, setTour] = useState<TourPackage | null>(null);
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

  const mainPhoto = tour.photos?.[0]?.photoUrl || '';

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Hero Image */}
      <div className="h-80 md:h-96 overflow-hidden bg-surface-container">
        {mainPhoto ? (
          <img
            src={mainPhoto}
            alt={tour.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: '#EFEDF1' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '64px', color: '#79747E' }}>
              luggage
            </span>
          </div>
        )}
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
                    {tour.destination}
                  </Badge>
                  <Badge variant="default">
                    <span className="material-symbols-outlined text-sm mr-1">schedule</span>
                    {tour.durationDays} hari
                  </Badge>
                  {tour.status === 'active' && (
                    <Badge variant="gold">
                      <span className="material-symbols-outlined text-sm mr-1">check_circle</span>
                      Active
                    </Badge>
                  )}
                </div>
                <h1 className="font-headline text-display-sm mb-4" style={{ color: '#1B1B1E' }}>
                  {tour.title}
                </h1>
                <p className="text-body-lg leading-relaxed" style={{ color: '#45464E' }}>
                  {tour.description}
                </p>
              </div>

              {/* Photos Gallery */}
              {tour.photos && tour.photos.length > 0 && (
                <Card>
                  <h2 className="font-headline text-title-lg mb-4" style={{ color: '#1B1B1E' }}>
                    Galeri Foto
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {tour.photos.map((photo) => (
                      <img
                        key={photo.id}
                        src={photo.photoUrl}
                        alt={tour.title}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </Card>
              )}

              {/* Facilities */}
              {tour.facilities && tour.facilities.length > 0 && (
                <Card>
                  <h2 className="font-headline text-title-lg mb-4" style={{ color: '#1B1B1E' }}>
                    Fasilitas
                  </h2>
                  <ul className="space-y-3">
                    {tour.facilities.map((facility) => (
                      <li key={facility.id} className="flex items-start gap-3">
                        <span className="material-symbols-outlined" style={{ color: '#C9A24D' }}>
                          {facility.facilityType === 'hotel' ? 'hotel' :
                            facility.facilityType === 'meal' ? 'restaurant' :
                              facility.facilityType === 'tour_guide' ? 'person' :
                                facility.facilityType === 'attraction_ticket' ? 'confirmation_number' :
                                  facility.facilityType === 'insurance' ? 'shield' :
                                    'check_circle'}
                        </span>
                        <div>
                          <p className="font-semibold capitalize" style={{ color: '#1B1B1E' }}>
                            {facility.facilityType.replace('_', ' ')}
                          </p>
                          <p className="text-body-md" style={{ color: '#45464E' }}>
                            {facility.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <div className="mb-6">
                  <p className="text-body-md mb-2" style={{ color: '#45464E' }}>
                    Harga Paket
                  </p>
                  <p className="font-mono text-display-sm font-bold" style={{ color: '#795900' }}>
                    {formatPrice(tour.price)}
                  </p>
                  <p className="text-body-sm mt-2" style={{ color: '#79747E' }}>
                    Kapasitas: {tour.capacity} pax
                  </p>
                  {tour.availableSlots !== undefined && (
                    <p className="text-body-sm" style={{ color: tour.availableSlots > 0 ? '#2A7221' : '#BA1A1A' }}>
                      Sisa slot: {tour.availableSlots}
                    </p>
                  )}
                </div>

                <Link to={`/booking/${tour.id}`} className="btn-gold w-full text-center">
                  Pesan Sekarang
                </Link>

                <div className="mt-6 pt-6" style={{ borderTop: '1px solid #C5C6D0' }}>
                  <p className="text-body-sm mb-3" style={{ color: '#45464E' }}>
                    Info lebih lanjut:
                  </p>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full inline-flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined">chat</span>
                    WhatsApp
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
