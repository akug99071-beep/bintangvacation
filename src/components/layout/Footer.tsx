import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: '#0F224A', color: '#FFFFFF' }}>
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <rect width="36" height="36" rx="8" fill="#C9A24D" />
                <path d="M18 6L20.9 14.1L29 17L20.9 19.9L18 28L15.1 19.9L7 17L15.1 14.1L18 6Z" fill="#0F224A" />
              </svg>
              <span className="font-headline text-title-lg">Bintang Vacation</span>
            </div>
            <p className="text-body-md leading-relaxed" style={{ color: '#DAE2FF', maxWidth: '400px' }}>
              Jelajahi Bandung, Yogyakarta, dan destinasi Indonesia lainnya dengan paket wisata terpercaya,
              itinerary rapi, dan harga transparan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-body font-semibold mb-4" style={{ fontSize: '16px' }}>
              Navigasi
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-body-md transition-colors"
                  style={{ color: '#DAE2FF' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#C9A24D'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#DAE2FF'}>
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/tours" className="text-body-md transition-colors"
                  style={{ color: '#DAE2FF' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#C9A24D'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#DAE2FF'}>
                  Paket Tour
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-body-md transition-colors"
                  style={{ color: '#DAE2FF' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#C9A24D'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#DAE2FF'}>
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-body-md transition-colors"
                  style={{ color: '#DAE2FF' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#C9A24D'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#DAE2FF'}>
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact - TODO: Replace with real contact */}
          <div>
            <h3 className="font-body font-semibold mb-4" style={{ fontSize: '16px' }}>
              Kontak
            </h3>
            <ul className="space-y-2 text-body-md" style={{ color: '#DAE2FF' }}>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>mail</span>
                <span style={{ wordBreak: 'break-word' }}>info@bintangvacation.com</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>call</span>
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>location_on</span>
                <span>Bandung, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6" style={{ borderTop: '1px solid rgba(201, 164, 77, 0.3)' }}>
          <p className="text-center text-body-md" style={{ color: '#DAE2FF' }}>
            &copy; {currentYear} Bintang Vacation. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
