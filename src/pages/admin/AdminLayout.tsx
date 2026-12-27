import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

// Helper to decode JWT payload
function decodeToken(token: string): { role?: string } | null {
  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload));
    return decoded;
  } catch {
    return null;
  }
}

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    // Check if user is admin
    const token = localStorage.getItem('accessToken');
    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    // Verify admin role from token
    const payload = decodeToken(token);
    if (!payload || payload.role !== 'admin') {
      alert('Access denied. Admin role required.');
      navigate('/', { replace: true });
      return;
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate('/');
  };

  const menuItems = [
    { path: '/admin', icon: 'dashboard', label: 'Dashboard' },
    { path: '/admin/tours', icon: 'luggage', label: 'Tour Packages' },
    { path: '/admin/bookings', icon: 'confirmation_number', label: 'Bookings' },
    { path: '/admin/blogs', icon: 'article', label: 'Blog Posts' },
    { path: '/admin/blogs/generate', icon: 'auto_awesome', label: 'AI Blog Generator' },
    { path: '/admin/faqs', icon: 'quiz', label: 'FAQs' },
    { path: '/admin/users', icon: 'group', label: 'Users' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF8FD' }}>
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-16 z-50" style={{ backgroundColor: '#0F224A' }}>
        <div className="h-full px-4 flex items-center justify-between">
          {/* Left: Logo & Menu Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-opacity-10 hover:bg-white transition-colors"
            >
              <span className="material-symbols-outlined text-white">menu</span>
            </button>
            <Link to="/admin" className="flex items-center gap-2">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 2L4 10L16 18L28 10L16 2Z" fill="#C9A24D" />
                <path d="M16 18L4 26L16 34L28 26L16 18Z" fill="#C9A24D" opacity="0.6" />
              </svg>
              <span className="text-xl font-headline font-bold text-white">Admin Panel</span>
            </Link>
          </div>

          {/* Right: User Menu */}
          <div className="flex items-center gap-4">
            <Link to="/" className="text-white hover:text-gold transition-colors flex items-center gap-2">
              <span className="material-symbols-outlined">home</span>
              <span className="hidden md:inline">View Site</span>
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg hover:bg-opacity-10 hover:bg-white transition-colors text-white flex items-center gap-2"
            >
              <span className="material-symbols-outlined">logout</span>
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 bottom-0 z-40 transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        style={{ width: '240px', backgroundColor: '#FFFFFF', boxShadow: '2px 0 8px rgba(0,0,0,0.1)' }}
      >
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                  ? 'font-semibold'
                  : 'hover:bg-opacity-5'
                  }`}
                style={
                  isActive
                    ? { backgroundColor: '#DADFF5', color: '#0F224A' }
                    : { color: '#45464E' }
                }
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main
        className="pt-16 transition-all"
        style={{
          marginLeft: sidebarOpen ? '240px' : '0',
        }}
      >
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
