import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import tourService from '../../services/tour.service';
import type { Tour } from '../../types';

export default function ToursListPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCity, setFilterCity] = useState('all');

  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    try {
      const data = await tourService.getTours();
      setTours(data);
    } catch (error) {
      console.error('Error loading tours:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus tour ini?')) return;

    try {
      await tourService.deleteTour(id);
      setTours(tours.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error deleting tour:', error);
      alert('Gagal menghapus tour');
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const filteredTours = filterCity === 'all'
    ? tours
    : tours.filter(t => t.city === filterCity);

  const cities = ['all', 'Bandung', 'Yogyakarta', 'Jakarta', 'Malang'];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-headline text-4xl font-bold mb-2" style={{ color: '#0F224A' }}>
            Tour Packages
          </h1>
          <p className="text-body-lg" style={{ color: '#45464E' }}>
            Kelola semua paket tour
          </p>
        </div>
        <Link to="/admin/tours/new" className="btn-gold inline-flex items-center gap-2 px-6 py-3">
          <span className="material-symbols-outlined">add</span>
          Add New Tour
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        {cities.map(city => (
          <button
            key={city}
            onClick={() => setFilterCity(city)}
            className={`px-5 py-2 rounded-full font-semibold transition-colors ${filterCity === city ? 'text-white' : ''
              }`}
            style={
              filterCity === city
                ? { backgroundColor: '#0F224A' }
                : { backgroundColor: '#EFEDF1', color: '#1B1B1E' }
            }
          >
            {city === 'all' ? 'All Cities' : city}
          </button>
        ))}
      </div>

      {/* Tours Table */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat tours...</p>
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '2px solid #C5C6D0' }}>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Tour</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>City</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Duration</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Price</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Status</th>
                  <th className="text-right py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTours.map((tour) => (
                  <tr key={tour.id} style={{ borderBottom: '1px solid #EFEDF1' }}>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={tour.image}
                          alt={tour.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-semibold" style={{ color: '#1B1B1E' }}>{tour.title}</p>
                          <p className="text-sm" style={{ color: '#45464E' }}>ID: {tour.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{tour.city}</td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{tour.duration}</td>
                    <td className="py-4 px-4 font-mono font-semibold" style={{ color: '#795900' }}>
                      {formatPrice(tour.pricePerPax)}
                    </td>
                    <td className="py-4 px-4">
                      {tour.featured ? (
                        <Badge variant="gold">
                          <span className="material-symbols-outlined text-sm mr-1">star</span>
                          Featured
                        </Badge>
                      ) : (
                        <Badge variant="default">Active</Badge>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/tours/${tour.id}`}
                          target="_blank"
                          className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                          title="View"
                        >
                          <span className="material-symbols-outlined" style={{ color: '#0F224A' }}>visibility</span>
                        </Link>
                        <Link
                          to={`/admin/tours/${tour.id}/edit`}
                          className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                          title="Edit"
                        >
                          <span className="material-symbols-outlined" style={{ color: '#795900' }}>edit</span>
                        </Link>
                        <button
                          onClick={() => handleDelete(tour.id)}
                          className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                          title="Delete"
                        >
                          <span className="material-symbols-outlined" style={{ color: '#BA1A1A' }}>delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
