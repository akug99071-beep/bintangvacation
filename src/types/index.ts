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

// Tour / Package Types
export interface Tour {
  id: string;
  title: string;
  city: 'jakarta' | 'bandung' | 'yogyakarta' | 'malang';
  duration: string; // "2H1M", "3H2M", "4H3M"
  price: number;
  pricePerPax: number;
  description: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  image: string;
  featured: boolean;
  minPax: number;
  maxPax: number;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
  meals?: string[];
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
  tour: Tour;
  fullName: string;
  email: string;
  phone: string;
  startDate: string;
  pax: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  whatsappUrl: string;
}
