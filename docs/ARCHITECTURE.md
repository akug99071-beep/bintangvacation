# 🏗️ Architecture Documentation

Visual guide untuk memahami arsitektur Bintang Vacation API.

---

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
│  (Browser, Mobile App, Postman, REST Client)                │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP/HTTPS
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                     API GATEWAY LAYER                        │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Express.js Server (port 3000)                      │   │
│  │  - CORS                                              │   │
│  │  - Helmet (Security Headers)                         │   │
│  │  - Rate Limiter                                      │   │
│  │  - Body Parser                                       │   │
│  └─────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    MIDDLEWARE LAYER                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Auth         │  │ Validator    │  │ Error        │     │
│  │ Middleware   │  │ Middleware   │  │ Handler      │     │
│  │ (JWT)        │  │ (Zod)        │  │              │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                      ROUTE LAYER                             │
│  /api/auth  /api/tour-packages  /api/bookings  /api/...    │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   CONTROLLER LAYER                           │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐             │
│  │   Auth     │ │   Tour     │ │  Booking   │  ...        │
│  │ Controller │ │  Package   │ │ Controller │             │
│  │            │ │ Controller │ │            │             │
│  └─────┬──────┘ └─────┬──────┘ └─────┬──────┘             │
└────────┼──────────────┼──────────────┼──────────────────────┘
         │              │              │
         ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER                             │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐             │
│  │   Auth     │ │   Tour     │ │  Booking   │  ...        │
│  │  Service   │ │  Package   │ │  Service   │             │
│  │            │ │  Service   │ │            │             │
│  │ (Business  │ │ (Business  │ │ (Business  │             │
│  │  Logic)    │ │  Logic)    │ │  Logic)    │             │
│  └─────┬──────┘ └─────┬──────┘ └─────┬──────┘             │
└────────┼──────────────┼──────────────┼──────────────────────┘
         │              │              │
         ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│                      DATA LAYER                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                 Prisma ORM                            │  │
│  └───────────────────┬──────────────────────────────────┘  │
└──────────────────────┼─────────────────────────────────────┘
                       │
         ┌─────────────┴─────────────┐
         ▼                           ▼
┌─────────────────┐         ┌─────────────────┐
│   PostgreSQL    │         │      Redis      │
│   Database      │         │      Cache      │
│   (port 5432)   │         │   (port 6379)   │
└─────────────────┘         └─────────────────┘
```

---

## 🔄 Request Flow

### Example: User Login

```
1. CLIENT
   │
   ├─► POST /api/auth/login
   │   Body: { email, password }
   │
   ▼

2. MIDDLEWARE
   │
   ├─► Rate Limiter ✓
   ├─► Body Parser ✓
   ├─► Validator (Zod) ✓
   │   - Validate email format
   │   - Validate password format
   │
   ▼

3. ROUTE
   │
   ├─► /api/auth/login
   │   → AuthController.login()
   │
   ▼

4. CONTROLLER
   │
   ├─► Extract email & password from req.body
   ├─► Call AuthService.login()
   │
   ▼

5. SERVICE
   │
   ├─► Find user by email (Prisma)
   ├─► Verify password (bcrypt)
   ├─► Generate access token (JWT)
   ├─► Generate refresh token (JWT)
   ├─► Return tokens & user data
   │
   ▼

6. CONTROLLER
   │
   ├─► Format response
   ├─► Send JSON response
   │
   ▼

7. CLIENT
   │
   └─► Receive:
       {
         success: true,
         data: {
           accessToken: "...",
           refreshToken: "...",
           user: { ... }
         }
       }
```

---

## 📊 Database Schema Overview

```
┌──────────────┐
│    User      │
└──────┬───────┘
       │ 1:N
       ├─────────┬─────────────────┐
       │         │                 │
       ▼         ▼                 ▼
┌──────────┐ ┌──────────┐  ┌──────────┐
│TourPlan  │ │ Booking  │  │ Activity │
│          │ │          │  │ Saved    │
└────┬─────┘ └────┬─────┘  └──────────┘
     │            │
     │1:N         │N:1
     ▼            ▼
┌──────────┐ ┌──────────┐
│TourPlan  │ │TourPackage
│Day       │ │          │
└────┬─────┘ └──────────┘
     │1:N
     ▼
┌──────────┐
│TourPlan  │
│Activity  │
└──────────┘

┌──────────┐
│Transport │
└────┬─────┘
     │N:1
     ▼
┌──────────┐     1:1      ┌──────────┐
│ Booking  │◄─────────────│ ETicket  │
└────┬─────┘              └──────────┘
     │1:N
     ▼
┌──────────┐
│ Payment  │
│Transaction
└──────────┘
```

---

## 🔐 Authentication Flow

```
┌─────────────┐
│   REGISTER  │
└──────┬──────┘
       │
       ├─► Hash password (bcrypt)
       ├─► Generate verification token
       ├─► Save to database
       ├─► Send verification email ※
       │
       ▼
┌─────────────┐
│VERIFY EMAIL │
└──────┬──────┘
       │
       ├─► Verify token
       ├─► Set isVerified = true
       │
       ▼
┌─────────────┐
│    LOGIN    │
└──────┬──────┘
       │
       ├─► Verify password
       ├─► Check isVerified = true
       ├─► Generate access token (8h)
       ├─► Generate refresh token (7d)
       │
       ▼
┌─────────────┐
│   ACCESS    │
│  PROTECTED  │
│   ROUTES    │
└──────┬──────┘
       │
       ├─► Verify access token
       ├─► Set req.user
       ├─► Allow access
       │
       ▼
┌─────────────┐
│   REFRESH   │
│    TOKEN    │
└──────┬──────┘
       │
       ├─► Verify refresh token
       ├─► Generate new access token
       └─► Return new token

※ Email service belum implemented
```

---

## 🎫 Booking Flow

```
┌────────────────────────────────────────┐
│          USER BROWSES PACKAGES          │
└──────────────┬─────────────────────────┘
               │
               ├─► GET /api/tour-packages
               │   (List packages with filters)
               │
               ▼
┌────────────────────────────────────────┐
│       USER VIEWS PACKAGE DETAILS        │
└──────────────┬─────────────────────────┘
               │
               ├─► GET /api/tour-packages/:id
               │   (Get package details & photos)
               │
               ▼
┌────────────────────────────────────────┐
│         USER BOOKS PACKAGE              │
└──────────────┬─────────────────────────┘
               │
               ├─► POST /api/tour-packages/:id/book
               │   Body: {
               │     travelDate,
               │     numParticipants,
               │     contactPhone,
               │     contactEmail
               │   }
               │
               ├─► Create Booking
               │   - status: pending_payment
               │   - paymentStatus: unpaid
               │   - Generate booking reference
               │
               ▼
┌────────────────────────────────────────┐
│          USER PAYS BOOKING              │
└──────────────┬─────────────────────────┘
               │
               ├─► POST /api/bookings/:id/pay
               │   Body: { paymentMethod }
               │
               ├─► Create PaymentTransaction
               │   - status: pending
               │   - Redirect to payment gateway ※
               │
               ▼
┌────────────────────────────────────────┐
│      PAYMENT GATEWAY CALLBACK           │
└──────────────┬─────────────────────────┘
               │
               ├─► POST /api/webhooks/payment
               │   Body: { status, amount, ... }
               │
               ├─► Update Booking
               │   - status: confirmed
               │   - paymentStatus: paid
               │
               ├─► Generate E-Ticket ※
               ├─► Send email notification ※
               │
               ▼
┌────────────────────────────────────────┐
│          BOOKING CONFIRMED              │
└────────────────────────────────────────┘

※ Feature ready, perlu integration
```

---

## 💾 Data Flow: Create Tour Plan

```
CLIENT                 API                   DATABASE
  │                     │                       │
  │  POST /tour-plans   │                       │
  ├────────────────────►│                       │
  │  {                  │                       │
  │    tripName,        │  Validate Input       │
  │    destination,     │◄──────────────────────┤
  │    startDate,       │                       │
  │    endDate          │  ✓ Valid             │
  │  }                  │                       │
  │                     │                       │
  │                     │  Create TourPlan      │
  │                     ├──────────────────────►│
  │                     │                       │
  │                     │  Calculate Days       │
  │                     │  (endDate-startDate)  │
  │                     │                       │
  │                     │  Create TourPlanDays  │
  │                     ├──────────────────────►│
  │                     │  (for each day)       │
  │                     │                       │
  │                     │  Generate Share Link  │
  │                     │  (UUID + expiry)      │
  │                     │                       │
  │                     │  Return Data          │
  │                     │◄──────────────────────┤
  │                     │                       │
  │  Response           │                       │
  │◄────────────────────┤                       │
  │  {                  │                       │
  │    id,              │                       │
  │    tripName,        │                       │
  │    shareableLink,   │                       │
  │    days: [...]      │                       │
  │  }                  │                       │
```

---

## 🔧 Middleware Chain

```
Request Incoming
     │
     ▼
┌─────────────────┐
│   CORS Check    │  ← Allow origins
└────────┬────────┘
         ▼
┌─────────────────┐
│  Helmet Headers │  ← Security headers
└────────┬────────┘
         ▼
┌─────────────────┐
│  Rate Limiter   │  ← 100 req/15min
└────────┬────────┘
         ▼
┌─────────────────┐
│  Body Parser    │  ← Parse JSON/URL
└────────┬────────┘
         ▼
┌─────────────────┐
│   Route Match   │  ← Find route handler
└────────┬────────┘
         ▼
  Route-specific middleware
         │
         ├─► Authenticate?
         │   └─► Verify JWT token
         │       └─► Set req.user
         │
         ├─► Validate?
         │   └─► Zod validation
         │       └─► Set validated data
         │
         ▼
┌─────────────────┐
│   Controller    │  ← Execute handler
└────────┬────────┘
         ▼
┌─────────────────┐
│ Error Handler   │  ← Catch errors
└────────┬────────┘
         ▼
    Send Response
```

---

## 📦 Project Structure Detail

```
src/
│
├── config/              # Configuration files
│   ├── database.ts      # Prisma client setup
│   ├── redis.ts         # Redis client setup
│   └── env.ts           # Environment variables
│
├── middleware/          # Express middlewares
│   ├── auth.middleware.ts      # JWT authentication
│   ├── errorHandler.ts         # Error handling
│   ├── rateLimiter.ts          # Rate limiting
│   └── validator.middleware.ts # Zod validation
│
├── routes/              # API routes
│   ├── auth.routes.ts
│   ├── tour-package.routes.ts
│   ├── booking.routes.ts
│   └── ...
│
├── controllers/         # Request handlers
│   ├── auth.controller.ts
│   ├── tour-package.controller.ts
│   ├── booking.controller.ts
│   └── ...
│
├── services/            # Business logic
│   ├── auth.service.ts
│   ├── tour-package.service.ts
│   ├── booking.service.ts
│   └── ...
│
├── validators/          # Zod schemas
│   ├── auth.validator.ts
│   ├── tour-package.validator.ts
│   ├── booking.validator.ts
│   └── ...
│
├── types/               # TypeScript types
│   ├── index.ts         # Common types
│   └── express.d.ts     # Express extensions
│
├── utils/               # Utility functions
│   └── logger.ts        # Winston logger
│
├── app.ts               # Express app setup
└── server.ts            # Server entry point
```

---

## 🔄 Deployment Architecture (Future)

```
┌─────────────────────────────────────────────┐
│              LOAD BALANCER                   │
│            (nginx/CloudFlare)                │
└──────────────┬──────────────────────────────┘
               │
     ┌─────────┴──────────┐
     ▼                    ▼
┌──────────┐         ┌──────────┐
│  Node.js │         │  Node.js │
│  Server  │         │  Server  │
│    #1    │         │    #2    │
└────┬─────┘         └────┬─────┘
     │                    │
     └─────────┬──────────┘
               ▼
     ┌──────────────────┐
     │   PostgreSQL     │
     │   (Primary)      │
     └────────┬─────────┘
              │
              ├─► Read Replica (optional)
              │
              ▼
     ┌──────────────────┐
     │   Redis Cluster  │
     │   (Cache)        │
     └──────────────────┘

External Services:
├─► Email Service (SendGrid/Mailgun)
├─► Payment Gateway (Midtrans/Xendit)
├─► File Storage (AWS S3/Cloudinary)
└─► Monitoring (Sentry/DataDog)
```

---

## 🎯 Technology Stack

```
Frontend (Future)
├─► React.js / Next.js
├─► TypeScript
├─► Tailwind CSS
└─► React Query

Backend (Current)
├─► Node.js v18+
├─► Express.js
├─► TypeScript
├─► Prisma ORM
└─► Redis

Database
├─► PostgreSQL 15+
└─► Redis 6+

Security
├─► bcrypt (password hashing)
├─► jsonwebtoken (JWT)
├─► helmet (security headers)
└─► express-rate-limit

Validation
└─► Zod

Logging
└─► Winston

Testing (Future)
├─► Jest
├─► Supertest
└─► Prisma Test Environment

DevOps (Future)
├─► Docker
├─► GitHub Actions (CI/CD)
└─► AWS / DigitalOcean
```

---

## 📊 Performance Considerations

### Database
- ✅ Indexes on frequently queried columns
- ✅ Pagination on list endpoints
- ✅ Connection pooling (Prisma default)
- ⚠️ Query optimization needed for complex joins
- 🔮 Read replicas for scaling

### Caching
- ✅ Redis setup ready
- ⚠️ Cache invalidation strategy needed
- 🔮 Implement cache for:
  - Tour packages list
  - Activity recommendations
  - User sessions

### API
- ✅ Rate limiting implemented
- ✅ CORS configured
- ⚠️ Response compression needed
- 🔮 CDN for static files

Legend:
- ✅ Implemented
- ⚠️ Needs improvement
- 🔮 Future enhancement

---

**Last Updated:** 22 Desember 2024  
**Version:** 1.0.0
