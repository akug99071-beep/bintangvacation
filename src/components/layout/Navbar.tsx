import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import authService from '../../services/auth.service';

export default function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(authService.getCurrentUser());

  useEffect(() => {
    // Update user on location change (after login/logout)
    setCurrentUser(authService.getCurrentUser());
  }, [location]);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Beranda' },
    { path: '/tours', label: 'Paket Tour' },
    { path: '/blog', label: 'Blog' },
    { path: '/faq', label: 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-50"
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #C5C6D0',
        boxShadow: '0 1px 3px rgba(15, 34, 74, 0.05)'
      }}>
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="8" fill="#0F224A" />
              <path d="M18 6L20.9 14.1L29 17L20.9 19.9L18 28L15.1 19.9L7 17L15.1 14.1L18 6Z" fill="#C9A24D" />
            </svg>
            <div className="flex flex-col">
              <span className="font-headline font-semibold leading-none"
                style={{ fontSize: '18px', color: '#0F224A' }}>
                Bintang Vacation
              </span>
              <span className="font-body font-semibold leading-none"
                style={{ fontSize: '11px', color: '#795900', marginTop: '2px' }}>
                Java Curated Travel
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-body font-semibold transition-all"
                style={{
                  fontSize: '14px',
                  color: isActive(link.path) ? '#0F224A' : '#45464E',
                  borderBottom: isActive(link.path) ? '2px solid #C9A24D' : 'none',
                  paddingBottom: '4px',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth & Admin Link */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser?.role === 'admin' && (
              <Link
                to="/admin"
                className="btn-secondary inline-flex items-center gap-2"
                style={{ padding: '0.625rem 1.25rem', fontSize: '14px' }}
              >
                <span className="material-symbols-outlined text-lg">dashboard</span>
                Admin Panel
              </Link>
            )}
            <Link to="/tours" className="btn-primary" style={{ padding: '0.625rem 1.25rem', fontSize: '14px' }}>
              Pesan Trip
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
            style={{ color: '#0F224A' }}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4" style={{ borderTop: '1px solid #C5C6D0' }}>
            <nav className="flex flex-col gap-3 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body py-2 px-4 rounded transition-all"
                  style={{
                    fontSize: '14px',
                    color: isActive(link.path) ? '#0F224A' : '#45464E',
                    backgroundColor: isActive(link.path) ? '#F5F3F7' : 'transparent',
                    fontWeight: isActive(link.path) ? 600 : 400,
                  }}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-3 mt-3" style={{ borderTop: '1px solid #C5C6D0' }}>
                <Link
                  to="/tours"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary w-full"
                  style={{ fontSize: '14px' }}
                >
                  Pesan Trip
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
