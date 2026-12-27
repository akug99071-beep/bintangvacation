import { Link } from 'react-router-dom';
import type { TourPackage } from '../../types';

interface TourCardProps {
  tour: TourPackage;
}

export default function TourCard({ tour }: TourCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Get main photo or first photo
  const mainPhoto = tour.mainPhoto || tour.photos?.[0]?.photoUrl || '';
  const hasPhoto = !!mainPhoto;

  return (
    <Link to={`/tours/${tour.id}`} className="block">
      <article className="card-interactive h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 w-full overflow-hidden">
          {hasPhoto ? (
            <img
              src={mainPhoto}
              alt={tour.title}
              className="w-full h-full object-cover"
            />
          ) : (
            // Gradient placeholder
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
                  luggage
                </span>
                <span className="text-xl font-semibold" style={{ color: '#FFFFFF' }}>
                  {tour.destination}
                </span>
              </div>
            </div>
          )}

          {/* Duration Badge */}
          <span className="badge-gold absolute top-3 right-3">
            {tour.durationDays} hari
          </span>

          {/* Active Badge */}
          {tour.status === 'active' && (
            <span className="badge-gold absolute top-3 left-3 flex items-center gap-1">
              <span className="material-symbols-outlined" style={{
                fontSize: '16px',
                fontVariationSettings: "'FILL' 1"
              }}>
                check_circle
              </span>
              <span>Active</span>
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Destination Label */}
          <span className="badge-secondary mb-3 w-fit">
            <span className="material-symbols-outlined" style={{ fontSize: '14px', marginRight: '4px' }}>
              location_on
            </span>
            {tour.destination}
          </span>

          {/* Title */}
          <h3 className="text-title-lg mb-2" style={{ color: '#1B1B1E' }}>
            {tour.title}
          </h3>

          {/* Description */}
          <p className="text-body-md mb-4 flex-1 line-clamp-3" style={{ color: '#45464E' }}>
            {tour.description}
          </p>

          {/* Footer with Price and CTA */}
          <div className="pt-4 flex items-center justify-between gap-4"
            style={{ borderTop: '1px solid #C5C6D0' }}>
            <div>
              <p className="text-xs mb-1" style={{ color: '#45464E' }}>
                Harga paket
              </p>
              <p className="font-mono font-semibold" style={{
                color: '#795900',
                fontSize: '14px'
              }}>
                {formatPrice(tour.price)}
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
