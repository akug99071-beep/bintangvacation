import { Link } from 'react-router-dom';
import type { Tour } from '../../types';

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Capitalize city name
  const cityName = tour.city.charAt(0).toUpperCase() + tour.city.slice(1);

  // Create gradient placeholder if image is placeholder
  const isPlaceholder = tour.image.includes('unsplash');

  return (
    <Link to={`/tours/${tour.id}`} className="block">
      <article className="card-interactive h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 w-full overflow-hidden">
          {isPlaceholder ? (
            // Gradient placeholder with city name
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #0F224A 0%, #1D2F57 50%, #C9A24D 100%)'
              }}
            >
              <div className="text-center">
                <span className="material-symbols-outlined" style={{
                  fontSize: '48px',
                  color: '#FFFFFF',
                  display: 'block',
                  marginBottom: '8px'
                }}>
                  image
                </span>
                <span className="text-xl font-semibold" style={{ color: '#FFFFFF' }}>
                  {cityName}
                </span>
              </div>
            </div>
          ) : (
            <img
              src={tour.image}
              alt={tour.title}
              className="w-full h-full object-cover"
            />
          )}

          {/* Duration Badge */}
          <span className="badge-gold absolute top-3 right-3">
            {tour.duration}
          </span>

          {/* Featured Badge */}
          {tour.featured && (
            <span className="badge-gold absolute top-3 left-3 flex items-center gap-1">
              <span className="material-symbols-outlined" style={{
                fontSize: '16px',
                fontVariationSettings: "'FILL' 1"
              }}>
                star
              </span>
              <span>Pilihan</span>
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          {/* City Label */}
          <span className="badge-secondary mb-3 w-fit">
            <span className="material-symbols-outlined" style={{ fontSize: '14px', marginRight: '4px' }}>
              location_on
            </span>
            {cityName}
          </span>

          {/* Title */}
          <h3 className="text-title-lg mb-2" style={{ color: '#1B1B1E' }}>
            {tour.title}
          </h3>

          {/* Description */}
          <p className="text-body-md mb-4 flex-1" style={{ color: '#45464E' }}>
            {tour.description}
          </p>

          {/* Footer with Price and CTA */}
          <div className="pt-4 flex items-center justify-between gap-4"
            style={{ borderTop: '1px solid #C5C6D0' }}>
            <div>
              <p className="text-xs mb-1" style={{ color: '#45464E' }}>
                Mulai dari / pax
              </p>
              <p className="font-mono font-semibold" style={{
                color: '#795900',
                fontSize: '14px'
              }}>
                {formatPrice(tour.pricePerPax)}
              </p>
            </div>
            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '14px' }}>
              Lihat Detail
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}
