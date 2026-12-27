export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'traveler' | 'admin';
}

export interface AuthResponse {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
    user: User;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Tour Package Types (match backend TourPackage schema)
export interface PackagePhoto {
  id: string;
  photoUrl: string;
  displayOrder: number;
}

export interface PackageFacility {
  id: string;
  facilityType: 'hotel' | 'attraction_ticket' | 'meal' | 'tour_guide' | 'insurance' | 'other';
  description: string;
}

export interface TourPackage {
  id: string;
  title: string;
  description: string;
  destination: string;
  durationDays: number;
  price: number;
  capacity: number;
  status: 'active' | 'inactive';
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  photos?: PackagePhoto[];
  facilities?: PackageFacility[];
  mainPhoto?: string | null; // For list view
  availableSlots?: number;
  isFullyBooked?: boolean;
}

// Alias for backward compatibility
export type Tour = TourPackage;

export interface TourPackageListResponse {
  packages: TourPackage[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Blog Types
export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image?: string;
  city?: string;
  author: string;
  publishedAt?: string;
  readTime: number; // in minutes
  isPublished?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'payment' | 'itinerary' | 'transportation' | 'general';
}

// Booking Types
export interface BookingRequest {
  tourId: string;
  fullName: string;
  email: string;
  phone: string;
  startDate: string;
  pax: number;
  notes?: string;
}

export interface BookingResponse {
  id: string;
  bookingCode: string;
  tour: TourPackage;
  fullName: string;
  email: string;
  phone: string;
  startDate: string;
  pax: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  whatsappUrl: string;
}
