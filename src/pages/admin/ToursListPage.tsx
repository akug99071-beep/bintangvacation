import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import tourService from '../../services/tour.service';
import type { TourPackage } from '../../types';

export default function ToursListPage() {
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDestination, setFilterDestination] = useState('all');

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
    if (!confirm('Yakin ingin menghapus tour package ini?')) return;

    try {
      await tourService.deleteTour(id);
      setTours(tours.filter(t => t.id !== id));
      alert('Tour package berhasil dihapus');
    } catch (error: any) {
      console.error('Error deleting tour:', error);
      const message = error.response?.data?.message || 'Gagal menghapus tour package';
      alert(message);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const filteredTours = filterDestination === 'all'
    ? tours
    : tours.filter(t => t.destination.toLowerCase().includes(filterDestination.toLowerCase()));

  // Extract unique destinations from loaded tours
  const destinations = ['all', ...Array.from(new Set(tours.map(t => t.destination)))];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-headline text-4xl font-bold mb-2" style={{ color: '#0F224A' }}>
            Tour Packages
          </h1>
          <p className="text-body-lg" style={{ color: '#45464E' }}>
            Kelola semua paket tour ({tours.length} paket)
          </p>
        </div>
        <Link to="/admin/tours/new" className="btn-gold inline-flex items-center gap-2 px-6 py-3">
          <span className="material-symbols-outlined">add</span>
          Add New Tour
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        {destinations.map(dest => (
          <button
            key={dest}
            onClick={() => setFilterDestination(dest)}
            className={`px-5 py-2 rounded-full font-semibold transition-colors ${filterDestination === dest ? 'text-white' : ''
              }`}
            style={
              filterDestination === dest
                ? { backgroundColor: '#0F224A' }
                : { backgroundColor: '#EFEDF1', color: '#1B1B1E' }
            }
          >
            {dest === 'all' ? 'All Destinations' : dest}
          </button>
        ))}
      </div>

      {/* Tours Table */}
      {loading ? (
        <div className="text-center py-12">
          <span className="material-symbols-outlined animate-spin text-5xl" style={{ color: '#C9A24D' }}>refresh</span>
          <p className="text-body-lg mt-4" style={{ color: '#45464E' }}>Memuat tour packages...</p>
        </div>
      ) : tours.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-6xl mb-4" style={{ color: '#C5C6D0' }}>luggage</span>
            <p className="text-body-lg mb-2" style={{ color: '#45464E' }}>Belum ada tour package</p>
            <p className="text-body-md mb-6" style={{ color: '#79747E' }}>Tambahkan paket tour pertama Anda</p>
            <Link to="/admin/tours/new" className="btn-primary inline-flex items-center gap-2">
              <span className="material-symbols-outlined">add</span>
              Add New Tour
            </Link>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '2px solid #C5C6D0' }}>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Tour Package</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Destination</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Duration</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Price</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Capacity</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Status</th>
                  <th className="text-right py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTours.map((tour) => (
                  <tr key={tour.id} style={{ borderBottom: '1px solid #EFEDF1' }}>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        {tour.mainPhoto ? (
                          <img
                            src={tour.mainPhoto}
                            alt={tour.title}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#EFEDF1' }}>
                            <span className="material-symbols-outlined" style={{ color: '#79747E' }}>image</span>
                          </div>
                        )}
                        <div>
                          <p className="font-semibold" style={{ color: '#1B1B1E' }}>{tour.title}</p>
                          <p className="text-sm" style={{ color: '#45464E' }}>ID: {tour.id.slice(0, 8)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{tour.destination}</td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{tour.durationDays} hari</td>
                    <td className="py-4 px-4 font-mono font-semibold" style={{ color: '#795900' }}>
                      {formatPrice(tour.price)}
                    </td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{tour.capacity} pax</td>
                    <td className="py-4 px-4">
                      {tour.status === 'active' ? (
                        <Badge variant="gold">
                          <span className="material-symbols-outlined text-sm mr-1">check_circle</span>
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="default">Inactive</Badge>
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

          {filteredTours.length === 0 && tours.length > 0 && (
            <div className="text-center py-8">
              <p className="text-body-md" style={{ color: '#79747E' }}>
                Tidak ada tour package untuk destinasi "{filterDestination}"
              </p>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
