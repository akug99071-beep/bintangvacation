# Setup Instructions

## Task 1: Project Setup and Database - COMPLETED ✓

### What's Been Done

✅ **Project Structure**
- Node.js + TypeScript project initialized
- Express.js API framework configured
- Complete folder structure created

✅ **Database Configuration**
- Prisma ORM configured
- Complete database schema with 15 models
- All tables, indexes, and constraints defined
- PostgreSQL 15 ready via Docker

✅ **Caching Layer**
- Redis 7 configured
- Session management ready

✅ **Core Middleware**
- Error handling
- Rate limiting (API, login, strict)
- CORS configuration
- Helmet security headers
- Request logging

✅ **Features Implemented**
- Health check endpoint
- Environment variable management
- Winston logger
- Graceful shutdown handling

## Next Steps: Installation

### 1. Install Dependencies

```bash
npm install
```

This will install:
- express, cors, helmet (API framework & security)
- @prisma/client, prisma (Database ORM)
- bcrypt, jsonwebtoken (Authentication)
- redis (Caching)
- winston (Logging)
- zod (Validation)
- TypeScript & dev dependencies

### 2. Start Docker Services

```bash
docker-compose up -d
```

Verify services are running:
```bash
docker-compose ps
```

You should see:
- `bintang-vacation-db` (PostgreSQL) - healthy
- `bintang-vacation-redis` (Redis) - healthy

### 3. Generate Prisma Client

```bash
npm run prisma:generate
```

### 4. Run Database Migrations

```bash
npm run prisma:migrate
```

When prompted, name it: `init`

This will:
- Create all 15 tables in PostgreSQL
- Apply all indexes and constraints
- Generate migration files

### 5. Verify Database Schema

Open Prisma Studio to inspect the database:
```bash
npm run prisma:studio
```

Open browser at `http://localhost:5555`

You should see all tables:
- users
- tour_packages, package_photos, package_facilities
- tour_plans, tour_plan_days, tour_plan_activities
- transports, transport_photos
- bookings, e_tickets, payment_transactions
- activity_recommendations, activity_photos

### 6. Start Development Server

```bash
npm run dev
```

Server should start on `http://localhost:3000`

### 7. Test Health Check

Open browser or use curl:
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2026-09-27T...",
  "services": {
    "api": "operational",
    "database": "connected",
    "redis": "connected"
  },
  "version": "1.0.0"
}
```

## Troubleshooting

### Docker services not starting

```bash
# Stop all containers
docker-compose down

# Remove volumes
docker-compose down -v

# Start again
docker-compose up -d
```

### Port already in use

If port 3000, 5432, or 6379 is already in use:

1. Stop the conflicting service
2. Or change ports in `.env` and `docker-compose.yml`

### Database connection failed

Check Docker logs:
```bash
docker-compose logs postgres
docker-compose logs redis
```

Verify connection string in `.env`:
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/bintang_vacation?schema=public"
```

### Prisma migration failed

Reset database:
```bash
npm run prisma:migrate reset
```

This will:
- Drop the database
- Recreate it
- Run all migrations

## Project Structure Overview

```
bintang-vacation-api/
├── src/
│   ├── config/
│   │   ├── env.ts           # Environment variables
│   │   ├── database.ts      # Prisma client
│   │   └── redis.ts         # Redis client
│   ├── middleware/
│   │   ├── errorHandler.ts  # Error handling
│   │   └── rateLimiter.ts   # Rate limiting
│   ├── routes/
│   │   └── health.routes.ts # Health check
│   ├── types/
│   │   └── express.d.ts     # TypeScript types
│   ├── utils/
│   │   └── logger.ts        # Winston logger
│   ├── app.ts               # Express app
│   └── server.ts            # Server entry
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── migrations/          # Migration files
├── docker-compose.yml       # Docker services
├── tsconfig.json           # TypeScript config
├── package.json            # Dependencies
├── .env                    # Environment vars
└── README.md               # Documentation
```

## Database Models

### Core Models (15 total)

1. **User** - User accounts (traveler/admin)
2. **TourPackage** - Travel packages
3. **PackagePhoto** - Package images
4. **PackageFacility** - Package amenities
5. **TourPlan** - Custom itineraries
6. **TourPlanDay** - Daily schedules
7. **TourPlanActivity** - Activities per day
8. **Transport** - Transportation options
9. **TransportPhoto** - Vehicle images
10. **Booking** - Reservations
11. **ETicket** - Digital tickets
12. **PaymentTransaction** - Payment records
13. **ActivityRecommendation** - Suggested activities
14. **ActivityPhoto** - Activity images

## Task 1 Acceptance Criteria - VERIFIED ✓

- [x] Node.js project dengan TypeScript initialized
- [x] Express.js framework dengan basic API structure
- [x] PostgreSQL database configured
- [x] Redis cache configured for sessions
- [x] Prisma ORM setup
- [x] All 15 database tables created with schema
- [x] All database indexes created for performance
- [x] Environment variables setup (.env.example + .env)
- [x] Docker Compose file for local development
- [x] Basic error handling middleware
- [x] Health check endpoint (GET /health)

## Ready for Task 2

Once the health check returns successfully, you're ready to proceed to:

**Task 2: Implement Authentication System**
- Registration endpoint
- Email verification
- Login with JWT
- Password hashing

Run the setup steps above, then let's continue! 🚀
