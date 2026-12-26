# Design Document

## Overview

Bintang Vacation adalah platform digital untuk perencanaan dan pemesanan liburan yang dibangun dengan arsitektur modern dan scalable. Platform ini menyediakan fitur Tour Packages, Tour Plan, dan Transport dengan fokus pada user experience yang seamless dan manajemen konten yang efisien untuk Admin.

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Layer                             │
│  ┌──────────────────┐              ┌──────────────────┐         │
│  │  Web Application │              │ Admin Dashboard  │         │
│  │   (React/Vue)    │              │   (React/Vue)    │         │
│  └──────────────────┘              └──────────────────┘         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS/REST API
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API Gateway Layer                           │
│                    (Authentication, Rate Limiting)               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Application Layer                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Tour       │  │  Tour Plan   │  │  Transport   │          │
│  │   Service    │  │   Service    │  │   Service    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Booking    │  │    Auth      │  │    Admin     │          │
│  │   Service    │  │   Service    │  │   Service    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       Data Layer                                 │
│  ┌──────────────────┐              ┌──────────────────┐         │
│  │  PostgreSQL DB   │              │   Redis Cache    │         │
│  │  (Primary Data)  │              │  (Sessions/Cache)│         │
│  └──────────────────┘              └──────────────────┘         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    External Services                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Payment    │  │    Email     │  │    File      │          │
│  │   Gateway    │  │   Service    │  │   Storage    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

### Technology Stack

**Frontend:**
- Framework: React.js with TypeScript
- State Management: Redux Toolkit / Zustand
- UI Library: Tailwind CSS + Shadcn/ui
- Routing: React Router v6
- Form Handling: React Hook Form + Zod validation
- API Client: Axios with React Query

**Backend:**
- Framework: Node.js with Express.js / NestJS
- Language: TypeScript
- Authentication: JWT + bcrypt
- Validation: Joi / Zod
- ORM: Prisma / TypeORM
- API Documentation: Swagger/OpenAPI

**Database:**
- Primary: PostgreSQL 15+
- Cache: Redis 7+
- File Storage: AWS S3 / Cloudinary

**External Services:**
- Payment: Midtrans / Xendit
- Email: SendGrid / AWS SES
- Monitoring: Sentry / DataDog

## Components and Interfaces

### Component Architecture

```
Application Layer Components:

┌─────────────────────────────────────────────────────────────┐
│                     Tour Service                             │
│  - TourPackageController                                     │
│  - TourPackageService                                        │
│  - TourPackageRepository                                     │
│  Responsibilities: CRUD tour packages, search, filter        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   Tour Plan Service                          │
│  - TourPlanController                                        │
│  - TourPlanService                                           │
│  - TourPlanRepository                                        │
│  - ActivityRecommendationService                             │
│  Responsibilities: Create/manage itineraries, activities     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                  Transport Service                           │
│  - TransportController                                       │
│  - TransportService                                          │
│  - TransportRepository                                       │
│  Responsibilities: Manage transport options and bookings     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   Booking Service                            │
│  - BookingController                                         │
│  - BookingService                                            │
│  - BookingRepository                                         │
│  - PaymentProcessor                                          │
│  Responsibilities: Handle bookings, payments, e-tickets      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Auth Service                              │
│  - AuthController                                            │
│  - AuthService                                               │
│  - UserRepository                                            │
│  - TokenService                                              │
│  Responsibilities: Registration, login, verification         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Admin Service                             │
│  - AdminController                                           │
│  - AdminService                                              │
│  Responsibilities: Admin operations, content management      │
└─────────────────────────────────────────────────────────────┘
```

## Data Models

### Entity Relationship Diagram

```
┌──────────────────┐         ┌──────────────────┐
│      User        │         │   TourPackage    │
├──────────────────┤         ├──────────────────┤
│ id (PK)          │         │ id (PK)          │
│ email (unique)   │         │ title            │
│ password_hash    │         │ description      │
│ full_name        │         │ destination      │
│ phone            │         │ duration_days    │
│ role             │         │ price            │
│ is_verified      │         │ capacity         │
│ verification_tkn │         │ status           │
│ created_at       │         │ published_at     │
│ updated_at       │         │ created_at       │
└──────────────────┘         │ updated_at       │
         │                   └──────────────────┘
         │                            │
         │ 1                          │
         │                            │ 1
         │                            │
         │ N                          │ N
         │                            │
┌────────▼──────────┐         ┌──────▼───────────┐
│    TourPlan       │         │     Booking      │
├───────────────────┤         ├──────────────────┤
│ id (PK)           │         │ id (PK)          │
│ user_id (FK)      │         │ booking_ref      │
│ trip_name         │         │ user_id (FK)     │
│ destination       │         │ booking_type     │
│ start_date        │         │ package_id (FK?) │
│ end_date          │         │ transport_id(FK?)│
│ shareable_link    │    ┌────┤ tour_plan_id(FK?)│
│ created_at        │    │    │ travel_date      │
│ updated_at        │    │    │ participants     │
└───────────────────┘    │    │ total_price      │
         │               │    │ status           │
         │ 1             │    │ payment_status   │
         │               │    │ created_at       │
         │ N             │    │ updated_at       │
         │               │    └──────────────────┘
┌────────▼──────────┐    │             │
│  TourPlanDay      │    │             │ 1
├───────────────────┤    │             │
│ id (PK)           │    │             │ 1
│ tour_plan_id (FK) │    │    ┌────────▼─────────┐
│ day_number        │    │    │   ETicket        │
│ date              │    │    ├──────────────────┤
│ created_at        │    │    │ id (PK)          │
└───────────────────┘    │    │ booking_id (FK)  │
         │               │    │ pdf_url          │
         │ 1             │    │ sent_at          │
         │               │    │ created_at       │
         │ N             │    └──────────────────┘
         │               │
┌────────▼──────────┐    │
│  TourPlanActivity │    │
├───────────────────┤    │
│ id (PK)           │    │
│ day_id (FK)       │    │
│ activity_name     │    │
│ time              │    │
│ location          │    │
│ notes             │    │
│ order_index       │    │
│ created_at        │    │
└───────────────────┘    │
                         │
┌────────────────────────┘
│
│
┌────────▼──────────┐         ┌──────────────────┐
│  Transport        │         │ ActivityRecom    │
├───────────────────┤         ├──────────────────┤
│ id (PK)           │         │ id (PK)          │
│ vehicle_type      │         │ name             │
│ capacity          │         │ description      │
│ pricing_model     │         │ destination      │
│ daily_rate        │         │ category         │
│ hourly_rate       │         │ duration_minutes │
│ status            │         │ status           │
│ created_at        │         │ created_at       │
│ updated_at        │         │ updated_at       │
└───────────────────┘         └──────────────────┘
         │
         │ 1
         │
         │ N
         │
┌────────▼──────────┐
│ TransportPhoto    │
├───────────────────┤
│ id (PK)           │
│ transport_id (FK) │
│ photo_url         │
│ display_order     │
│ created_at        │
└───────────────────┘

┌───────────────────┐
│ PackageFacility   │
├───────────────────┤
│ id (PK)           │
│ package_id (FK)   │
│ facility_type     │
│ description       │
│ created_at        │
└───────────────────┘

┌───────────────────┐
│  PackagePhoto     │
├───────────────────┤
│ id (PK)           │
│ package_id (FK)   │
│ photo_url         │
│ display_order     │
│ created_at        │
└───────────────────┘

┌───────────────────┐
│ PaymentTransaction│
├───────────────────┤
│ id (PK)           │
│ booking_id (FK)   │
│ payment_method    │
│ amount            │
│ gateway_ref       │
│ status            │
│ processed_at      │
│ created_at        │
└───────────────────┘
```

### Database Schema Details

#### Core Tables

**users**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  role VARCHAR(20) DEFAULT 'traveler' CHECK (role IN ('traveler', 'admin')),
  is_verified BOOLEAN DEFAULT FALSE,
  verification_token VARCHAR(255),
  token_expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

**tour_packages**
```sql
CREATE TABLE tour_packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  destination VARCHAR(100) NOT NULL,
  duration_days INTEGER NOT NULL CHECK (duration_days > 0),
  price DECIMAL(12,2) NOT NULL CHECK (price >= 0),
  capacity INTEGER NOT NULL CHECK (capacity > 0),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_packages_destination ON tour_packages(destination);
CREATE INDEX idx_packages_status ON tour_packages(status);
CREATE INDEX idx_packages_price ON tour_packages(price);
CREATE INDEX idx_packages_duration ON tour_packages(duration_days);
```

**tour_plans**
```sql
CREATE TABLE tour_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  trip_name VARCHAR(200) NOT NULL,
  destination VARCHAR(100) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  shareable_link VARCHAR(255) UNIQUE,
  link_expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT valid_date_range CHECK (end_date > start_date)
);

CREATE INDEX idx_tourplans_user ON tour_plans(user_id);
CREATE INDEX idx_tourplans_link ON tour_plans(shareable_link);
CREATE INDEX idx_tourplans_dates ON tour_plans(start_date, end_date);
```

**tour_plan_days**
```sql
CREATE TABLE tour_plan_days (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tour_plan_id UUID NOT NULL REFERENCES tour_plans(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tour_plan_id, day_number)
);

CREATE INDEX idx_plandays_tourplan ON tour_plan_days(tour_plan_id);
```

**tour_plan_activities**
```sql
CREATE TABLE tour_plan_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_id UUID NOT NULL REFERENCES tour_plan_days(id) ON DELETE CASCADE,
  activity_name VARCHAR(200) NOT NULL,
  time TIME,
  location VARCHAR(200),
  notes TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activities_day ON tour_plan_activities(day_id);
CREATE INDEX idx_activities_order ON tour_plan_activities(day_id, order_index);
```

**transports**
```sql
CREATE TABLE transports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_type VARCHAR(50) NOT NULL CHECK (vehicle_type IN 
    ('car_with_driver', 'car_without_driver', 'airport_transfer', 'tourist_bus')),
  capacity INTEGER NOT NULL CHECK (capacity BETWEEN 1 AND 60),
  pricing_model VARCHAR(20) NOT NULL CHECK (pricing_model IN ('daily', 'hourly', 'fixed')),
  daily_rate DECIMAL(12,2),
  hourly_rate DECIMAL(12,2),
  status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'unavailable')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transports_type ON transports(vehicle_type);
CREATE INDEX idx_transports_status ON transports(status);
CREATE INDEX idx_transports_capacity ON transports(capacity);
```

**bookings**
```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference VARCHAR(20) NOT NULL UNIQUE,
  user_id UUID NOT NULL REFERENCES users(id),
  booking_type VARCHAR(20) NOT NULL CHECK (booking_type IN ('tour_package', 'transport')),
  package_id UUID REFERENCES tour_packages(id),
  transport_id UUID REFERENCES transports(id),
  tour_plan_id UUID REFERENCES tour_plans(id),
  travel_date DATE NOT NULL,
  num_participants INTEGER NOT NULL CHECK (num_participants > 0),
  contact_phone VARCHAR(20) NOT NULL,
  contact_email VARCHAR(255) NOT NULL,
  total_price DECIMAL(12,2) NOT NULL CHECK (total_price >= 0),
  status VARCHAR(20) DEFAULT 'pending_payment' CHECK (status IN 
    ('pending_payment', 'confirmed', 'completed', 'cancelled')),
  payment_status VARCHAR(20) DEFAULT 'unpaid' CHECK (payment_status IN 
    ('unpaid', 'paid', 'refunded')),
  cancellation_reason TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT valid_booking_type CHECK (
    (booking_type = 'tour_package' AND package_id IS NOT NULL) OR
    (booking_type = 'transport' AND transport_id IS NOT NULL)
  )
);

CREATE INDEX idx_bookings_user ON bookings(user_id);
CREATE INDEX idx_bookings_reference ON bookings(booking_reference);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_type ON bookings(booking_type);
CREATE INDEX idx_bookings_date ON bookings(travel_date);
```

**activity_recommendations**
```sql
CREATE TABLE activity_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  destination VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN 
    ('attraction', 'restaurant', 'shopping', 'outdoor_activity', 'cultural_experience')),
  duration_minutes INTEGER CHECK (duration_minutes BETWEEN 1 AND 1440),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending_review')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activities_destination ON activity_recommendations(destination);
CREATE INDEX idx_activities_category ON activity_recommendations(category);
CREATE INDEX idx_activities_status ON activity_recommendations(status);
```

**Supporting Tables**

**package_photos**
```sql
CREATE TABLE package_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id UUID NOT NULL REFERENCES tour_packages(id) ON DELETE CASCADE,
  photo_url VARCHAR(500) NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_package_photos_package ON package_photos(package_id);
```

**package_facilities**
```sql
CREATE TABLE package_facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id UUID NOT NULL REFERENCES tour_packages(id) ON DELETE CASCADE,
  facility_type VARCHAR(50) NOT NULL CHECK (facility_type IN 
    ('hotel', 'attraction_ticket', 'meal', 'tour_guide', 'insurance', 'other')),
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_facilities_package ON package_facilities(package_id);
```

**transport_photos**
```sql
CREATE TABLE transport_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transport_id UUID NOT NULL REFERENCES transports(id) ON DELETE CASCADE,
  photo_url VARCHAR(500) NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transport_photos_transport ON transport_photos(transport_id);
```

**activity_photos**
```sql
CREATE TABLE activity_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id UUID NOT NULL REFERENCES activity_recommendations(id) ON DELETE CASCADE,
  photo_url VARCHAR(500) NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activity_photos_activity ON activity_photos(activity_id);
```

**e_tickets**
```sql
CREATE TABLE e_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL UNIQUE REFERENCES bookings(id),
  pdf_url VARCHAR(500) NOT NULL,
  sent_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_etickets_booking ON e_tickets(booking_id);
```

**payment_transactions**
```sql
CREATE TABLE payment_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id),
  payment_method VARCHAR(50) NOT NULL CHECK (payment_method IN 
    ('bank_transfer', 'credit_card', 'e_wallet')),
  amount DECIMAL(12,2) NOT NULL CHECK (amount > 0),
  gateway_reference VARCHAR(255),
  gateway_response JSONB,
  status VARCHAR(20) NOT NULL CHECK (status IN 
    ('pending', 'processing', 'success', 'failed', 'cancelled')),
  processed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_booking ON payment_transactions(booking_id);
CREATE INDEX idx_transactions_status ON payment_transactions(status);
CREATE INDEX idx_transactions_gateway ON payment_transactions(gateway_reference);
```

## Low-Level Design

### API Endpoints

#### Authentication Endpoints

**POST /api/auth/register**
```typescript
Request Body:
{
  email: string;          // max 255 chars, valid email format
  password: string;       // 8-128 chars
  fullName: string;       // max 100 chars
  phone: string;          // max 20 chars
}

Response (201):
{
  success: true;
  message: "Registration successful. Please check your email for verification.";
  data: {
    userId: string;
    email: string;
  }
}

Response (400):
{
  success: false;
  error: "Email already registered" | "Invalid email format" | "Password too short";
}
```

**POST /api/auth/verify-email**
```typescript
Request Body:
{
  token: string;
}

Response (200):
{
  success: true;
  message: "Email verified successfully";
}

Response (400):
{
  success: false;
  error: "Invalid or expired token";
}
```

**POST /api/auth/login**
```typescript
Request Body:
{
  email: string;
  password: string;
}

Response (200):
{
  success: true;
  data: {
    accessToken: string;    // JWT token, expires in 8 hours
    refreshToken: string;
    user: {
      id: string;
      email: string;
      fullName: string;
      role: "traveler" | "admin";
    }
  }
}

Response (401):
{
  success: false;
  error: "Invalid credentials";
}
```

#### Tour Package Endpoints

**GET /api/tour-packages**
```typescript
Query Parameters:
{
  destination?: string;        // case-insensitive partial match
  minPrice?: number;
  maxPrice?: number;
  minDuration?: number;        // in days
  maxDuration?: number;
  page?: number;               // default: 1
  limit?: number;              // default: 50, max: 100
}

Response (200):
{
  success: true;
  data: {
    packages: Array<{
      id: string;
      title: string;
      destination: string;
      durationDays: number;
      price: number;
      mainPhoto: string;
      status: "active" | "inactive";
    }>;
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    }
  }
}
```

**GET /api/tour-packages/:id**
```typescript
Response (200):
{
  success: true;
  data: {
    id: string;
    title: string;
    description: string;
    destination: string;
    durationDays: number;
    price: number;
    capacity: number;
    availableSlots: number;
    status: "active" | "inactive";
    photos: Array<{
      id: string;
      url: string;
      displayOrder: number;
    }>;
    facilities: Array<{
      id: string;
      type: string;
      description: string;
    }>;
    itinerary: string;
    publishedAt: string;
  }
}

Response (404):
{
  success: false;
  error: "Tour package not found";
}
```

**POST /api/tour-packages/:id/book** (Authenticated)
```typescript
Request Body:
{
  travelDate: string;          // ISO date, min 3 days in future
  numParticipants: number;     // > 0 and <= package capacity
  contactPhone: string;
  contactEmail: string;
}

Response (201):
{
  success: true;
  data: {
    bookingId: string;
    bookingReference: string;
    totalPrice: number;
    status: "pending_payment";
    paymentUrl: string;
  }
}

Response (400):
{
  success: false;
  error: "Travel date must be at least 3 days in the future" | 
         "Exceeds package capacity" |
         "Package not available";
}
```

#### Tour Plan Endpoints

**POST /api/tour-plans** (Authenticated)
```typescript
Request Body:
{
  tripName: string;       // 1-200 chars
  destination: string;    // 1-100 chars
  startDate: string;      // ISO date
  endDate: string;        // ISO date, must be after startDate
}

Response (201):
{
  success: true;
  data: {
    id: string;
    tripName: string;
    destination: string;
    startDate: string;
    endDate: string;
    days: Array<{
      id: string;
      dayNumber: number;
      date: string;
      activities: [];
    }>;
  }
}

Response (400):
{
  success: false;
  error: "End date must be after start date" |
         "Trip duration exceeds 365 days";
}
```

**GET /api/tour-plans** (Authenticated)
```typescript
Response (200):
{
  success: true;
  data: Array<{
    id: string;
    tripName: string;
    destination: string;
    startDate: string;
    endDate: string;
    createdAt: string;
  }>
}
```

**GET /api/tour-plans/:id** (Authenticated or via shareable link)
```typescript
Response (200):
{
  success: true;
  data: {
    id: string;
    tripName: string;
    destination: string;
    startDate: string;
    endDate: string;
    days: Array<{
      id: string;
      dayNumber: number;
      date: string;
      activities: Array<{
        id: string;
        activityName: string;
        time: string;
        location: string;
        notes: string;
        orderIndex: number;
      }>;
    }>;
    linkedTransport?: {
      id: string;
      vehicleType: string;
      pickupDate: string;
      dropoffDate: string;
    };
  }
}
```

**POST /api/tour-plans/:id/activities** (Authenticated)
```typescript
Request Body:
{
  dayId: string;
  activityName: string;     // 1-200 chars
  time: string;             // HH:mm format
  location: string;         // 1-200 chars
  notes?: string;           // max 1000 chars
}

Response (201):
{
  success: true;
  data: {
    id: string;
    dayId: string;
    activityName: string;
    time: string;
    location: string;
    notes: string;
    orderIndex: number;
  }
}
```

**PUT /api/tour-plans/:planId/activities/:activityId/reorder** (Authenticated)
```typescript
Request Body:
{
  newOrderIndex: number;
}

Response (200):
{
  success: true;
  message: "Activity reordered successfully";
}
```

**DELETE /api/tour-plans/:planId/activities/:activityId** (Authenticated)
```typescript
Response (200):
{
  success: true;
  message: "Activity deleted successfully";
}
```

**POST /api/tour-plans/:id/share** (Authenticated)
```typescript
Response (200):
{
  success: true;
  data: {
    shareableLink: string;
    expiresAt: string;      // 90 days from now
  }
}
```

**GET /api/tour-plans/shared/:token**
```typescript
Response (200):
{
  success: true;
  data: {
    // Same structure as GET /api/tour-plans/:id
    // Read-only mode
  }
}

Response (404):
{
  success: false;
  error: "Invalid or expired link";
}
```

**POST /api/tour-plans/shared/:token/copy** (Authenticated)
```typescript
Response (201):
{
  success: true;
  data: {
    id: string;
    message: "Tour plan copied to your account";
  }
}
```

#### Activity Recommendation Endpoints

**GET /api/activity-recommendations**
```typescript
Query Parameters:
{
  destination: string;        // required
  keyword?: string;           // 1-100 chars, case-insensitive
  category?: string;
  page?: number;
  limit?: number;             // default: 50, max: 50
}

Response (200):
{
  success: true;
  data: Array<{
    id: string;
    name: string;
    category: string;
    destination: string;
    durationMinutes: number;
    mainPhoto: string;
  }>
}

Response (400):
{
  success: false;
  error: "Destination parameter is required" |
         "No activities found for destination";
}
```

#### Transport Endpoints

**GET /api/transports**
```typescript
Query Parameters:
{
  vehicleType?: string;
  minCapacity?: number;
  page?: number;
  limit?: number;
}

Response (200):
{
  success: true;
  data: {
    transports: Array<{
      id: string;
      vehicleType: string;
      capacity: number;
      pricingModel: string;
      dailyRate: number;
      hourlyRate: number;
      photos: string[];
    }>;
    pagination: {
      page: number;
      limit: number;
      total: number;
    }
  }
}
```

**POST /api/transports/:id/book** (Authenticated)
```typescript
Request Body:
{
  pickupDate: string;         // ISO datetime, min 24 hours in future
  pickupTime: string;         // HH:mm
  pickupLocation: string;     // min 3 chars
  dropoffLocation: string;    // min 3 chars
  duration: number;           // hours for hourly, days for daily
  tourPlanId?: string;        // optional link to tour plan
}

Response (201):
{
  success: true;
  data: {
    bookingId: string;
    bookingReference: string;
    totalPrice: number;
    status: "pending_payment";
    paymentUrl: string;
  }
}

Response (400):
{
  success: false;
  error: "Pickup time must be at least 24 hours in future" |
         "Vehicle not available for selected dates" |
         "Invalid duration";
}
```

#### Booking Endpoints

**GET /api/bookings** (Authenticated)
```typescript
Response (200):
{
  success: true;
  data: Array<{
    id: string;
    bookingReference: string;
    bookingType: string;
    travelDate: string;
    status: string;
    paymentStatus: string;
    totalPrice: number;
    packageDetails?: {
      title: string;
      destination: string;
    };
    transportDetails?: {
      vehicleType: string;
      pickupLocation: string;
    };
  }>
}
```

**GET /api/bookings/:id** (Authenticated)
```typescript
Response (200):
{
  success: true;
  data: {
    id: string;
    bookingReference: string;
    bookingType: string;
    travelDate: string;
    numParticipants: number;
    contactPhone: string;
    contactEmail: string;
    totalPrice: number;
    status: string;
    paymentStatus: string;
    eTicket?: {
      pdfUrl: string;
      sentAt: string;
    };
    packageDetails?: {...};
    transportDetails?: {...};
  }
}
```

**POST /api/bookings/:id/pay** (Authenticated)
```typescript
Request Body:
{
  paymentMethod: "bank_transfer" | "credit_card" | "e_wallet";
}

Response (200):
{
  success: true;
  data: {
    transactionId: string;
    paymentUrl: string;         // redirect URL for payment gateway
    expiresAt: string;
  }
}
```

**POST /api/webhooks/payment** (Payment Gateway Callback)
```typescript
Request Body:
{
  transactionId: string;
  bookingReference: string;
  status: "success" | "failed";
  amount: number;
  gatewayReference: string;
}

Response (200):
{
  success: true;
  message: "Payment processed";
}
```

#### Admin Endpoints

**POST /api/admin/tour-packages** (Admin only)
```typescript
Request Body:
{
  title: string;              // 1-200 chars
  description: string;        // 1-5000 chars
  destination: string;        // 1-100 chars
  durationDays: number;       // > 0
  price: number;              // >= 0
  capacity: number;           // > 0
  itinerary: string;
  photos: string[];           // URLs, min 1, max 10
  facilities: Array<{
    type: string;
    description: string;
  }>;
}

Response (201):
{
  success: true;
  data: {
    id: string;
    message: "Tour package created successfully";
  }
}
```

**PUT /api/admin/tour-packages/:id** (Admin only)
```typescript
// Same structure as POST, all fields optional
Response (200):
{
  success: true;
  message: "Tour package updated successfully";
}
```

**PATCH /api/admin/tour-packages/:id/status** (Admin only)
```typescript
Request Body:
{
  status: "active" | "inactive";
}

Response (200):
{
  success: true;
  message: "Package status updated";
}
```

**DELETE /api/admin/tour-packages/:id** (Admin only)
```typescript
Response (200):
{
  success: true;
  message: "Tour package deleted";
}

Response (400):
{
  success: false;
  error: "Cannot delete package with confirmed bookings";
}
```

**GET /api/admin/bookings** (Admin only)
```typescript
Query Parameters:
{
  status?: string;
  bookingType?: string;
  page?: number;
  limit?: number;             // max 100
}

Response (200):
{
  success: true;
  data: {
    bookings: Array<{
      id: string;
      bookingReference: string;
      bookingType: string;
      travelerName: string;
      travelerEmail: string;
      bookingDate: string;
      travelDate: string;
      status: string;
      totalPrice: number;
    }>;
    pagination: {...}
  }
}
```

**PATCH /api/admin/bookings/:id/status** (Admin only)
```typescript
Request Body:
{
  status: "completed";
}

Response (200):
{
  success: true;
  message: "Booking status updated";
}

Response (400):
{
  success: false;
  error: "Invalid status transition";
}
```

**POST /api/admin/bookings/:id/cancel** (Admin only)
```typescript
Request Body:
{
  cancellationReason: string;  // 1-500 chars
}

Response (200):
{
  success: true;
  message: "Booking cancelled";
}
```

**POST /api/admin/transports** (Admin only)
```typescript
Request Body:
{
  vehicleType: string;
  capacity: number;           // 1-60
  pricingModel: string;
  dailyRate?: number;
  hourlyRate?: number;
  photos: string[];
}

Response (201):
{
  success: true;
  data: {
    id: string;
    message: "Transport created successfully";
  }
}
```

**POST /api/admin/activity-recommendations** (Admin only)
```typescript
Request Body:
{
  name: string;               // 1-200 chars
  description: string;        // 1-2000 chars
  destination: string;
  category: string;
  durationMinutes: number;    // 1-1440
  photos: string[];           // max 10
}

Response (201):
{
  success: true;
  data: {
    id: string;
    message: "Activity recommendation created";
  }
}
```

### Key Algorithms and Business Logic

#### 1. Booking Reference Generator

```typescript
function generateBookingReference(): string {
  // Format: BV-YYYYMMDD-XXXX
  // BV = Bintang Vacation
  // YYYYMMDD = Date
  // XXXX = Random 4-digit number
  
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(1000 + Math.random() * 9000);
  
  return `BV-${year}${month}${day}-${random}`;
}
```

#### 2. Tour Plan Day Generator

```typescript
function generateTourPlanDays(
  tourPlanId: string,
  startDate: Date,
  endDate: Date
): Array<TourPlanDay> {
  const days: Array<TourPlanDay> = [];
  let currentDate = new Date(startDate);
  let dayNumber = 1;
  
  while (currentDate <= endDate) {
    days.push({
      id: generateUUID(),
      tourPlanId,
      dayNumber,
      date: new Date(currentDate),
      createdAt: new Date()
    });
    
    currentDate.setDate(currentDate.getDate() + 1);
    dayNumber++;
  }
  
  return days;
}
```

#### 3. Price Calculator

```typescript
interface PriceCalculation {
  basePrice: number;
  quantity: number;
  totalPrice: number;
}

function calculateTourPackagePrice(
  packagePrice: number,
  numParticipants: number
): PriceCalculation {
  return {
    basePrice: packagePrice,
    quantity: numParticipants,
    totalPrice: Number((packagePrice * numParticipants).toFixed(2))
  };
}

function calculateTransportPrice(
  transport: Transport,
  duration: number
): PriceCalculation {
  let basePrice: number;
  
  if (transport.pricingModel === 'daily') {
    basePrice = transport.dailyRate;
  } else if (transport.pricingModel === 'hourly') {
    basePrice = transport.hourlyRate;
  } else {
    basePrice = transport.dailyRate; // fixed rate
    duration = 1;
  }
  
  return {
    basePrice,
    quantity: duration,
    totalPrice: Number((basePrice * duration).toFixed(2))
  };
}
```

#### 4. Package Availability Checker

```typescript
async function checkPackageAvailability(
  packageId: string,
  travelDate: Date,
  requestedParticipants: number
): Promise<{available: boolean; availableSlots: number}> {
  const package = await tourPackageRepository.findById(packageId);
  
  if (!package || package.status !== 'active') {
    return { available: false, availableSlots: 0 };
  }
  
  // Check published status
  if (package.publishedAt && package.publishedAt > new Date()) {
    return { available: false, availableSlots: 0 };
  }
  
  // Count confirmed bookings for this package on travel date
  const confirmedBookings = await bookingRepository.countConfirmed({
    packageId,
    travelDate,
    status: ['confirmed', 'completed']
  });
  
  const bookedSlots = confirmedBookings.reduce(
    (sum, booking) => sum + booking.numParticipants,
    0
  );
  
  const availableSlots = package.capacity - bookedSlots;
  
  return {
    available: availableSlots >= requestedParticipants,
    availableSlots
  };
}
```

#### 5. Transport Availability Checker

```typescript
async function checkTransportAvailability(
  transportId: string,
  pickupDateTime: Date,
  duration: number,
  pricingModel: 'daily' | 'hourly'
): Promise<boolean> {
  const transport = await transportRepository.findById(transportId);
  
  if (!transport || transport.status !== 'available') {
    return false;
  }
  
  // Calculate dropoff time
  const dropoffDateTime = new Date(pickupDateTime);
  if (pricingModel === 'daily') {
    dropoffDateTime.setDate(dropoffDateTime.getDate() + duration);
  } else {
    dropoffDateTime.setHours(dropoffDateTime.getHours() + duration);
  }
  
  // Check for conflicting bookings
  const conflicts = await bookingRepository.findConflicts({
    transportId,
    startTime: pickupDateTime,
    endTime: dropoffDateTime,
    status: ['confirmed', 'pending_payment']
  });
  
  return conflicts.length === 0;
}
```

#### 6. Shareable Link Generator

```typescript
function generateShareableLink(tourPlanId: string): {
  link: string;
  token: string;
  expiresAt: Date;
} {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 90); // 90 days validity
  
  return {
    token,
    link: `${process.env.APP_URL}/tour-plans/shared/${token}`,
    expiresAt
  };
}
```

#### 7. Email Verification Token Generator

```typescript
function generateVerificationToken(): {
  token: string;
  expiresAt: Date;
} {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + 24); // 24 hours validity
  
  return { token, expiresAt };
}
```

#### 8. JWT Token Service

```typescript
interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

class TokenService {
  generateAccessToken(payload: TokenPayload): string {
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '8h'
    });
  }
  
  generateRefreshToken(payload: TokenPayload): string {
    return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
      expiresIn: '7d'
    });
  }
  
  verifyAccessToken(token: string): TokenPayload {
    try {
      return jwt.verify(token, process.env.JWT_SECRET) as TokenPayload;
    } catch (error) {
      throw new UnauthorizedError('Invalid or expired token');
    }
  }
  
  verifyRefreshToken(token: string): TokenPayload {
    try {
      return jwt.verify(
        token,
        process.env.JWT_REFRESH_SECRET
      ) as TokenPayload;
    } catch (error) {
      throw new UnauthorizedError('Invalid or expired refresh token');
    }
  }
}
```

#### 9. Payment Processing Flow

```typescript
class PaymentProcessor {
  async initiatePayment(
    booking: Booking,
    paymentMethod: PaymentMethod
  ): Promise<PaymentInitiation> {
    // Create payment transaction record
    const transaction = await paymentTransactionRepository.create({
      bookingId: booking.id,
      paymentMethod,
      amount: booking.totalPrice,
      status: 'pending'
    });
    
    // Call payment gateway API
    const gatewayResponse = await this.callPaymentGateway({
      transactionId: transaction.id,
      amount: booking.totalPrice,
      currency: 'IDR',
      paymentMethod,
      returnUrl: `${process.env.APP_URL}/payment/callback`,
      customerEmail: booking.contactEmail
    });
    
    // Update transaction with gateway reference
    await paymentTransactionRepository.update(transaction.id, {
      gatewayReference: gatewayResponse.reference,
      status: 'processing'
    });
    
    return {
      transactionId: transaction.id,
      paymentUrl: gatewayResponse.paymentUrl,
      expiresAt: gatewayResponse.expiresAt
    };
  }
  
  async handlePaymentCallback(
    gatewayCallback: GatewayCallback
  ): Promise<void> {
    const transaction = await paymentTransactionRepository.findByGatewayRef(
      gatewayCallback.reference
    );
    
    if (!transaction) {
      throw new NotFoundError('Transaction not found');
    }
    
    // Update transaction status
    await paymentTransactionRepository.update(transaction.id, {
      status: gatewayCallback.status,
      gatewayResponse: gatewayCallback.rawData,
      processedAt: new Date()
    });
    
    // Update booking status
    if (gatewayCallback.status === 'success') {
      await bookingRepository.update(transaction.bookingId, {
        status: 'confirmed',
        paymentStatus: 'paid'
      });
      
      // Generate and send e-ticket
      await this.generateAndSendETicket(transaction.bookingId);
    } else if (gatewayCallback.status === 'failed') {
      await bookingRepository.update(transaction.bookingId, {
        status: 'pending_payment',
        paymentStatus: 'unpaid'
      });
    }
  }
  
  private async generateAndSendETicket(bookingId: string): Promise<void> {
    const booking = await bookingRepository.findById(bookingId);
    
    // Generate PDF e-ticket
    const pdfBuffer = await this.generateETicketPDF(booking);
    
    // Upload to file storage
    const pdfUrl = await fileStorage.upload(
      `e-tickets/${booking.bookingReference}.pdf`,
      pdfBuffer
    );
    
    // Save e-ticket record
    const eTicket = await eTicketRepository.create({
      bookingId: booking.id,
      pdfUrl
    });
    
    // Send email with e-ticket
    await emailService.sendETicket({
      to: booking.contactEmail,
      bookingReference: booking.bookingReference,
      attachmentUrl: pdfUrl
    });
    
    // Update sent timestamp
    await eTicketRepository.update(eTicket.id, {
      sentAt: new Date()
    });
  }
  
  private async callPaymentGateway(
    params: PaymentGatewayParams
  ): Promise<GatewayResponse> {
    // Implementation depends on chosen payment gateway
    // Example for Midtrans
    const response = await axios.post(
      `${process.env.PAYMENT_GATEWAY_URL}/charge`,
      {
        transaction_details: {
          order_id: params.transactionId,
          gross_amount: params.amount
        },
        customer_details: {
          email: params.customerEmail
        },
        callbacks: {
          finish: params.returnUrl
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.PAYMENT_GATEWAY_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return {
      reference: response.data.transaction_id,
      paymentUrl: response.data.redirect_url,
      expiresAt: response.data.expiry_time
    };
  }
}
```

#### 10. Activity Reordering Logic

```typescript
async function reorderActivity(
  planId: string,
  dayId: string,
  activityId: string,
  newOrderIndex: number
): Promise<void> {
  // Get all activities for the day
  const activities = await activityRepository.findByDay(dayId, {
    orderBy: 'order_index'
  });
  
  const activityToMove = activities.find(a => a.id === activityId);
  if (!activityToMove) {
    throw new NotFoundError('Activity not found');
  }
  
  const oldIndex = activityToMove.orderIndex;
  
  if (oldIndex === newOrderIndex) {
    return; // No change needed
  }
  
  // Update order indices
  if (oldIndex < newOrderIndex) {
    // Moving down: decrement indices between old and new
    await activityRepository.updateMany(
      activities
        .filter(a => 
          a.orderIndex > oldIndex && a.orderIndex <= newOrderIndex
        )
        .map(a => ({
          id: a.id,
          orderIndex: a.orderIndex - 1
        }))
    );
  } else {
    // Moving up: increment indices between new and old
    await activityRepository.updateMany(
      activities
        .filter(a => 
          a.orderIndex >= newOrderIndex && a.orderIndex < oldIndex
        )
        .map(a => ({
          id: a.id,
          orderIndex: a.orderIndex + 1
        }))
    );
  }
  
  // Update the moved activity
  await activityRepository.update(activityId, {
    orderIndex: newOrderIndex
  });
}
```

## Error Handling

### Error Classes and Responses

```typescript
class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(404, message);
  }
}

class ValidationError extends AppError {
  constructor(message = 'Validation failed') {
    super(400, message);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(401, message);
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(403, message);
  }
}

// Global error handler middleware
function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message
    });
  }
  
  // Log unexpected errors
  console.error('Unexpected error:', err);
  
  return res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
}
```

## Correctness Properties

### Invariants

1. **Booking Integrity**: A booking must always reference either a tour package OR a transport, never both or neither
2. **Date Consistency**: Tour plan end date must always be after start date
3. **Capacity Constraint**: Total confirmed participants for a tour package on a specific date cannot exceed package capacity
4. **Price Non-Negative**: All prices (tour packages, transport rates, booking totals) must be >= 0
5. **Payment State**: A booking can only be confirmed if payment status is 'paid'
6. **User Verification**: Only verified users can create bookings
7. **Transport Availability**: A transport vehicle cannot be double-booked for overlapping time periods

### Preconditions

1. **Create Booking**: User must be authenticated and verified
2. **Confirm Payment**: Booking must exist and be in 'pending_payment' status
3. **Generate E-Ticket**: Booking must be in 'confirmed' status with 'paid' payment status
4. **Share Tour Plan**: Tour plan must belong to authenticated user
5. **Admin Operations**: User must have 'admin' role
6. **Delete Package**: Tour package must have no confirmed bookings

### Postconditions

1. **Successful Registration**: User account created, verification email sent, user not yet verified
2. **Successful Payment**: Booking status = 'confirmed', payment status = 'paid', e-ticket generated and sent
3. **Successful Booking**: Booking record created with 'pending_payment' status, available capacity decremented
4. **Create Tour Plan**: Tour plan created with correct number of day slots generated (end_date - start_date + 1)
5. **Cancel Booking**: Booking status = 'cancelled', capacity restored (if applicable)

### Security Considerations

#### Authentication Middleware

```typescript
function authenticateToken(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Access token required'
    });
  }
  
  try {
    const payload = tokenService.verifyAccessToken(token);
    req.user = payload;
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      error: 'Invalid or expired token'
    });
  }
}
```

#### Admin Authorization Middleware

```typescript
function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Admin access required'
    });
  }
  next();
}
```

#### Rate Limiting

```typescript
import rateLimit from 'express-rate-limit';

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: {
    success: false,
    error: 'Too many login attempts, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false
});

const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 100, // 100 requests per minute
  message: {
    success: false,
    error: 'Too many requests, please slow down'
  }
});
```

#### Input Validation Example

```typescript
import { z } from 'zod';

const createTourPlanSchema = z.object({
  tripName: z.string().min(1).max(200),
  destination: z.string().min(1).max(100),
  startDate: z.string().datetime(),
  endDate: z.string().datetime()
}).refine(
  data => new Date(data.endDate) > new Date(data.startDate),
  { message: 'End date must be after start date' }
).refine(
  data => {
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    const diffDays = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
    return diffDays <= 365;
  },
  { message: 'Trip duration cannot exceed 365 days' }
);

function validateCreateTourPlan(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    req.body = createTourPlanSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: error.errors[0].message,
        details: error.errors
      });
    }
    next(error);
  }
}
```

#### Password Hashing

```typescript
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 12;

async function hashPassword(plainPassword: string): Promise<string> {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
}

async function verifyPassword(
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword);
}
```

## Performance Optimization

### Caching Strategy

```typescript
// Redis cache for frequently accessed data
class CacheService {
  private redis: RedisClient;
  
  async getTourPackages(filters: PackageFilters): Promise<Package[] | null> {
    const cacheKey = `packages:${JSON.stringify(filters)}`;
    const cached = await this.redis.get(cacheKey);
    
    if (cached) {
      return JSON.parse(cached);
    }
    
    return null;
  }
  
  async setTourPackages(
    filters: PackageFilters,
    packages: Package[],
    ttl = 300 // 5 minutes
  ): Promise<void> {
    const cacheKey = `packages:${JSON.stringify(filters)}`;
    await this.redis.setex(cacheKey, ttl, JSON.stringify(packages));
  }
  
  async invalidatePackageCache(): Promise<void> {
    const keys = await this.redis.keys('packages:*');
    if (keys.length > 0) {
      await this.redis.del(...keys);
    }
  }
}
```

### Database Query Optimization

```typescript
// Use eager loading to prevent N+1 queries
async function getTourPackageWithDetails(id: string): Promise<Package> {
  return prisma.tourPackage.findUnique({
    where: { id },
    include: {
      photos: {
        orderBy: { displayOrder: 'asc' }
      },
      facilities: true
    }
  });
}

// Use batch loading for multiple items
async function getTourPlansWithActivities(
  userId: string
): Promise<TourPlan[]> {
  return prisma.tourPlan.findMany({
    where: { userId },
    include: {
      days: {
        include: {
          activities: {
            orderBy: { orderIndex: 'asc' }
          }
        },
        orderBy: { dayNumber: 'asc' }
      }
    }
  });
}
```

### Pagination Implementation

```typescript
interface PaginationParams {
  page: number;
  limit: number;
}

interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

async function paginateQuery<T>(
  query: any,
  params: PaginationParams
): Promise<PaginatedResult<T>> {
  const { page, limit } = params;
  const skip = (page - 1) * limit;
  
  const [data, total] = await Promise.all([
    query.skip(skip).take(limit),
    query.count()
  ]);
  
  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
}
```

## Deployment Architecture

### Environment Configuration

```typescript
// .env.example
NODE_ENV=production
PORT=3000

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/bintang_vacation
REDIS_URL=redis://localhost:6379

# JWT Secrets
JWT_SECRET=your-secret-key-here
JWT_REFRESH_SECRET=your-refresh-secret-here

# External Services
PAYMENT_GATEWAY_URL=https://api.payment-gateway.com
PAYMENT_GATEWAY_KEY=your-payment-key

EMAIL_SERVICE_KEY=your-email-service-key
EMAIL_FROM=noreply@bintangvacation.com

FILE_STORAGE_BUCKET=bintang-vacation-files
FILE_STORAGE_REGION=ap-southeast-1

# App URLs
APP_URL=https://bintangvacation.com
ADMIN_URL=https://admin.bintangvacation.com

# Monitoring
SENTRY_DSN=your-sentry-dsn
```

### Docker Configuration

```dockerfile
# Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci

COPY . .

RUN npm run build
RUN npx prisma generate

FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma

EXPOSE 3000

CMD ["npm", "run", "start:prod"]
```

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:password@db:5432/bintang_vacation
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    restart: unless-stopped

  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: bintang_vacation
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    restart: unless-stopped

volumes:
  postgres_data:
```

## Testing Strategy

### Unit Test Example

```typescript
describe('PriceCalculator', () => {
  describe('calculateTourPackagePrice', () => {
    it('should calculate total price correctly', () => {
      const result = calculateTourPackagePrice(1000000, 3);
      
      expect(result.basePrice).toBe(1000000);
      expect(result.quantity).toBe(3);
      expect(result.totalPrice).toBe(3000000);
    });
    
    it('should round to 2 decimal places', () => {
      const result = calculateTourPackagePrice(1000.33, 3);
      
      expect(result.totalPrice).toBe(3001.00); // Rounded
    });
  });
});
```

### Integration Test Example

```typescript
describe('POST /api/tour-plans', () => {
  let authToken: string;
  
  beforeAll(async () => {
    // Setup test user and get auth token
    authToken = await createTestUserAndLogin();
  });
  
  it('should create a new tour plan', async () => {
    const response = await request(app)
      .post('/api/tour-plans')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        tripName: 'Bali Adventure',
        destination: 'Bali',
        startDate: '2026-10-01',
        endDate: '2026-10-05'
      });
    
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.tripName).toBe('Bali Adventure');
    expect(response.body.data.days).toHaveLength(5);
  });
  
  it('should reject invalid date range', async () => {
    const response = await request(app)
      .post('/api/tour-plans')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        tripName: 'Invalid Trip',
        destination: 'Jakarta',
        startDate: '2026-10-05',
        endDate: '2026-10-01' // End before start
      });
    
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});
```

---

This design document provides the technical foundation for implementing the Bintang Vacation MVP. All components are designed to be scalable, maintainable, and follow industry best practices.
