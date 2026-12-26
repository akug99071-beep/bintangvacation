import { useEffect, useState } from 'react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

interface Booking {
  id: string;
  tourTitle: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  startDate: string;
  pax: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export default function BookingsListPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      // TODO: Replace with real API
      setBookings([
        {
          id: '1',
          tourTitle: 'Bandung Heritage 3D2N',
          customerName: 'John Doe',
          customerEmail: 'john@example.com',
          customerPhone: '081234567890',
          startDate: '2024-02-15',
          pax: 4,
          totalPrice: 8000000,
          status: 'pending',
          createdAt: '2024-01-20T10:00:00Z',
        },
      ]);
    } catch (error) {
      console.error('Error loading bookings:', error);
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

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusBadge = (status: Booking['status']) => {
    const variants: Record<Booking['status'], { label: string; variant: 'default' | 'gold' | 'secondary' }> = {
      pending: { label: 'Pending', variant: 'secondary' },
      confirmed: { label: 'Confirmed', variant: 'gold' },
      completed: { label: 'Completed', variant: 'default' },
      cancelled: { label: 'Cancelled', variant: 'secondary' },
    };
    const config = variants[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredBookings = filterStatus === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filterStatus);

  const statuses = ['all', 'pending', 'confirmed', 'completed', 'cancelled'];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold mb-2" style={{ color: '#0F224A' }}>
          Bookings
        </h1>
        <p className="text-body-lg" style={{ color: '#45464E' }}>
          Kelola semua booking pelanggan
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        {statuses.map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-5 py-2 rounded-full font-semibold transition-colors capitalize ${
              filterStatus === status ? 'text-white' : ''
            }`}
            style={
              filterStatus === status
                ? { backgroundColor: '#0F224A' }
                : { backgroundColor: '#EFEDF1', color: '#1B1B1E' }
            }
          >
            {status}
          </button>
        ))}
      </div>

      {/* Bookings Table */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat bookings...</p>
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '2px solid #C5C6D0' }}>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>ID</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Customer</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Tour</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Date</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Pax</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Total</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Status</th>
                  <th className="text-right py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} style={{ borderBottom: '1px solid #EFEDF1' }}>
                    <td className="py-4 px-4 font-mono text-sm" style={{ color: '#45464E' }}>
                      #{booking.id}
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-semibold" style={{ color: '#1B1B1E' }}>{booking.customerName}</p>
                        <p className="text-sm" style={{ color: '#45464E' }}>{booking.customerEmail}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{booking.tourTitle}</td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{formatDate(booking.startDate)}</td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{booking.pax} orang</td>
                    <td className="py-4 px-4 font-mono font-semibold" style={{ color: '#795900' }}>
                      {formatPrice(booking.totalPrice)}
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(booking.status)}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                          title="View Details"
                        >
                          <span className="material-symbols-outlined" style={{ color: '#0F224A' }}>visibility</span>
                        </button>
                        <button
                          className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                          title="Update Status"
                        >
                          <span className="material-symbols-outlined" style={{ color: '#795900' }}>edit</span>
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
