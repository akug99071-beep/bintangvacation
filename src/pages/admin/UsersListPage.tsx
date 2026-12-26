import { useState } from 'react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: 'traveler' | 'admin';
  isVerified: boolean;
  createdAt: string;
}

export default function UsersListPage() {
  // Mock user data - nanti connect ke backend
  const [users] = useState<User[]>([
    {
      id: '1',
      fullName: 'Admin Bintang Vacation',
      email: 'admin@bintangvacation.com',
      phone: '+62 812-3456-7890',
      role: 'admin',
      isVerified: true,
      createdAt: '2024-01-01T00:00:00Z',
    },
    {
      id: '2',
      fullName: 'John Doe',
      email: 'john@example.com',
      phone: '+62 812-1111-2222',
      role: 'traveler',
      isVerified: true,
      createdAt: '2024-02-15T10:30:00Z',
    },
    {
      id: '3',
      fullName: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+62 813-3333-4444',
      role: 'traveler',
      isVerified: false,
      createdAt: '2024-03-20T14:20:00Z',
    },
  ]);

  const [filterRole, setFilterRole] = useState<'all' | 'admin' | 'traveler'>('all');

  const filteredUsers = filterRole === 'all'
    ? users
    : users.filter(user => user.role === filterRole);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-headline text-4xl font-bold mb-2" style={{ color: '#0F224A' }}>
            Users Management
          </h1>
          <p className="text-body-lg" style={{ color: '#45464E' }}>
            Kelola user dan admin
          </p>
        </div>
      </div>

      {/* Info Notice */}
      <Card className="mb-6" style={{ backgroundColor: '#E8F5E9', border: '1px solid #81C784' }}>
        <div className="flex items-start gap-3">
          <span className="material-symbols-outlined" style={{ color: '#2E7D32' }}>info</span>
          <div>
            <p className="font-semibold mb-1" style={{ color: '#1B5E20' }}>Customer Tanpa Login</p>
            <p className="text-sm" style={{ color: '#2E7D32' }}>
              Customer tidak perlu registrasi/login untuk booking. Semua koordinasi dilakukan via WhatsApp.
              User list ini hanya untuk admin dan future features.
            </p>
          </div>
        </div>
      </Card>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        {(['all', 'admin', 'traveler'] as const).map(role => (
          <button
            key={role}
            onClick={() => setFilterRole(role)}
            className={`px-5 py-2 rounded-full font-semibold transition-colors ${
              filterRole === role ? 'text-white' : ''
            }`}
            style={
              filterRole === role
                ? { backgroundColor: '#0F224A' }
                : { backgroundColor: '#EFEDF1', color: '#1B1B1E' }
            }
          >
            {role === 'all' ? 'All Users' : role === 'admin' ? 'Admin' : 'Traveler'}
          </button>
        ))}
      </div>

      {/* Users Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '2px solid #C5C6D0' }}>
                <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Name</th>
                <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Email</th>
                <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Phone</th>
                <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Role</th>
                <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Status</th>
                <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Joined</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} style={{ borderBottom: '1px solid #EFEDF1' }}>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: '#DADFF5' }}
                      >
                        <span className="material-symbols-outlined" style={{ color: '#0F224A' }}>person</span>
                      </div>
                      <p className="font-semibold" style={{ color: '#1B1B1E' }}>{user.fullName}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4" style={{ color: '#45464E' }}>{user.email}</td>
                  <td className="py-4 px-4" style={{ color: '#45464E' }}>{user.phone}</td>
                  <td className="py-4 px-4">
                    <Badge variant={user.role === 'admin' ? 'gold' : 'default'}>
                      <span className="material-symbols-outlined text-sm mr-1">
                        {user.role === 'admin' ? 'shield' : 'person'}
                      </span>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    {user.isVerified ? (
                      <Badge variant="success">
                        <span className="material-symbols-outlined text-sm mr-1">check_circle</span>
                        Verified
                      </Badge>
                    ) : (
                      <Badge variant="default">
                        <span className="material-symbols-outlined text-sm mr-1">pending</span>
                        Pending
                      </Badge>
                    )}
                  </td>
                  <td className="py-4 px-4" style={{ color: '#45464E' }}>{formatDate(user.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
