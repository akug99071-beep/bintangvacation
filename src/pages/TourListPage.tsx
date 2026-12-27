import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import TourCard from '../components/tour/TourCard';
import FilterBar from '../components/tour/FilterBar';
import tourService from '../services/tour.service';
import type { TourPackage } from '../types';

export default function TourListPage() {
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [filteredTours, setFilteredTours] = useState<TourPackage[]>([]);
  const [selectedCity, setSelectedCity] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadTours();
  }, []);

  useEffect(() => {
    filterTours();
  }, [selectedCity, tours]);

  const loadTours = async () => {
    try {
      const data = await tourService.getTours();
      setTours(data);
      setFilteredTours(data);
    } catch (error) {
      console.error('Error loading tours:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTours = () => {
    if (selectedCity === 'all') {
      setFilteredTours(tours);
    } else {
      setFilteredTours(tours.filter(tour => tour.destination.toLowerCase().includes(selectedCity.toLowerCase())));
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF8FD' }}>
      <Navbar />

      {/* Header */}
      <section style={{ backgroundColor: '#0F224A', color: '#FFFFFF' }} className="py-16">
        <div className="container-custom text-center">
          <h1 className="text-headline-lg-mobile md:text-headline-lg mb-4">
            Paket Tour Pilihan
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto" style={{ color: '#DAE2FF' }}>
            Jelajahi paket wisata terbaik kami di Jakarta, Bandung, Yogyakarta, dan Malang
          </p>
        </div>
      </section>

      {/* Filter & Tours */}
      <section className="py-16">
        <div className="container-custom">
          {/* Filter */}
          <div className="mb-8">
            <FilterBar selectedCity={selectedCity} onCityChange={setSelectedCity} />
          </div>

          {/* Tours Grid */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat paket tour...</p>
            </div>
          ) : filteredTours.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-body-lg" style={{ color: '#45464E' }}>
                Tidak ada paket tour untuk kota ini saat ini
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <p className="text-body-md" style={{ color: '#45464E' }}>
                  Menampilkan <strong>{filteredTours.length}</strong> paket tour
                  {selectedCity !== 'all' && ` di ${selectedCity}`}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTours.map(tour => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
