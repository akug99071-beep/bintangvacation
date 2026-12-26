import { useEffect, useState } from 'react';
import Card from '../../components/ui/Card';

interface Stats {
  totalTours: number;
  totalBookings: number;
  totalBlogs: number;
  totalUsers: number;
  pendingBookings: number;
  revenue: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalTours: 0,
    totalBookings: 0,
    totalBlogs: 0,
    totalUsers: 0,
    pendingBookings: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // TODO: Replace with real API calls
      setStats({
        totalTours: 12,
        totalBookings: 45,
        totalBlogs: 8,
        totalUsers: 123,
        pendingBookings: 5,
        revenue: 125000000,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const statCards = [
    {
      icon: 'luggage',
      label: 'Total Tours',
      value: stats.totalTours,
      color: '#0F224A',
      bgColor: '#DADFF5',
    },
    {
      icon: 'confirmation_number',
      label: 'Total Bookings',
      value: stats.totalBookings,
      color: '#C9A24D',
      bgColor: '#FFDF9F',
    },
    {
      icon: 'pending_actions',
      label: 'Pending Bookings',
      value: stats.pendingBookings,
      color: '#BA1A1A',
      bgColor: '#FFDAD6',
    },
    {
      icon: 'article',
      label: 'Blog Posts',
      value: stats.totalBlogs,
      color: '#0F224A',
      bgColor: '#DADFF5',
    },
    {
      icon: 'group',
      label: 'Total Users',
      value: stats.totalUsers,
      color: '#795900',
      bgColor: '#FFDF9F',
    },
    {
      icon: 'payments',
      label: 'Revenue',
      value: formatCurrency(stats.revenue),
      color: '#0F9966',
      bgColor: '#D0F4EA',
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold mb-2" style={{ color: '#0F224A' }}>
          Dashboard
        </h1>
        <p className="text-body-lg" style={{ color: '#45464E' }}>
          Selamat datang di Admin Panel Bintang Vacation
        </p>
      </div>

      {/* Stats Grid */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat data...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {statCards.map((stat, index) => (
              <Card key={index}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-body-sm mb-2" style={{ color: '#45464E' }}>
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold font-mono" style={{ color: stat.color }}>
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: stat.bgColor }}
                  >
                    <span className="material-symbols-outlined text-3xl" style={{ color: stat.color }}>
                      {stat.icon}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <Card>
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-2xl" style={{ color: '#0F224A' }}>
                bolt
              </span>
              <h2 className="font-headline text-2xl font-semibold" style={{ color: '#0F224A' }}>
                Quick Actions
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href="/admin/tours/new"
                className="btn-primary text-center inline-flex items-center justify-center gap-2 py-3"
              >
                <span className="material-symbols-outlined">add</span>
                Add Tour
              </a>
              <a
                href="/admin/blogs/generate"
                className="btn-gold text-center inline-flex items-center justify-center gap-2 py-3"
              >
                <span className="material-symbols-outlined">auto_awesome</span>
                Generate Blog AI
              </a>
              <a
                href="/admin/bookings"
                className="btn-secondary text-center inline-flex items-center justify-center gap-2 py-3"
              >
                <span className="material-symbols-outlined">visibility</span>
                View Bookings
              </a>
              <a
                href="/admin/users"
                className="btn-secondary text-center inline-flex items-center justify-center gap-2 py-3"
              >
                <span className="material-symbols-outlined">group</span>
                Manage Users
              </a>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
