# Bintang Vacation API

Platform digital untuk perencanaan dan pemesanan liburan - Backend API

## Features

- 🎫 Tour Package Management (Catalog, Booking, Payment)
- 📅 Tour Plan Builder (Custom Itinerary)
- 🚗 Transportation Booking
- 💳 Payment Gateway Integration
- 📧 Email Notifications & E-Tickets
- 👥 User Authentication & Authorization
- 🔐 Admin Dashboard & Management

## Tech Stack

- **Runtime:** Node.js 18+
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** PostgreSQL 15+
- **Cache:** Redis 7+
- **ORM:** Prisma
- **Authentication:** JWT

## Prerequisites

- Node.js >= 18.0.0
- PostgreSQL 15+ (or Docker)
- Redis 6+ (or Docker)
- npm or yarn

## Getting Started

### Quick Start (Windows)

If you're on Windows without Docker, we have automated scripts for you!

```powershell
# Check if services are ready
.\scripts\check-services.ps1

# Setup database (first time only)
.\scripts\setup-db.ps1

# Quick start (all-in-one)
.\scripts\quick-start.ps1
```

**For detailed Windows setup guide, see [SETUP_WINDOWS.md](SETUP_WINDOWS.md)**

---

### Manual Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd bintang-vacation-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

```bash
cp .env.example .env
```

Edit `.env` file and configure required variables:
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`

### 4. Start Docker containers (Optional)

**If you have Docker:**

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Redis on port 6379

**If you don't have Docker (Windows):**

See [SETUP_WINDOWS.md](SETUP_WINDOWS.md) for PostgreSQL and Redis installation guide.

### 5. Run database migrations

```bash
npm run prisma:migrate
```

### 6. Generate Prisma Client

```bash
npm run prisma:generate
```

### 7. Start development server

```bash
npm run dev
```

Server will be running on `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio
- `npm run db:push` - Push schema changes to database
- `npm run db:seed` - Seed database with initial data

## API Endpoints

### Health Check
- `GET /health` - Check API health status

### Authentication (Coming Soon)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email` - Verify email

### Tour Packages (Coming Soon)
- `GET /api/tour-packages` - List tour packages
- `GET /api/tour-packages/:id` - Get package details
- `POST /api/tour-packages/:id/book` - Book a package

### Tour Plans (Coming Soon)
- `POST /api/tour-plans` - Create tour plan
- `GET /api/tour-plans` - List user's tour plans
- `GET /api/tour-plans/:id` - Get tour plan details

### Transport (Coming Soon)
- `GET /api/transports` - List transport options
- `POST /api/transports/:id/book` - Book transport

### Admin (Coming Soon)
- `POST /api/admin/tour-packages` - Create package
- `PUT /api/admin/tour-packages/:id` - Update package
- `DELETE /api/admin/tour-packages/:id` - Delete package

## Documentation

- **[START_HERE.md](START_HERE.md)** - 🚀 Quickest way to get started (5 minutes)
- **[SETUP_WINDOWS.md](SETUP_WINDOWS.md)** - 💻 Complete Windows setup guide (PostgreSQL & Redis)
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - 📖 Command reference & cheatsheet
- **[DEVELOPER_NOTES.md](DEVELOPER_NOTES.md)** - 👨‍💻 Architecture, conventions, & best practices
- **[PROJECT_STATUS.md](PROJECT_STATUS.md)** - 📊 Current project status & progress
- **[README.md](README.md)** - 📚 This file - Complete API documentation

---

## Database Schema

The application uses the following main entities:
- **Users** - User accounts and authentication
- **Tour Packages** - Travel packages catalog
- **Tour Plans** - Custom itineraries
- **Transports** - Transportation options
- **Bookings** - Reservations and orders
- **Payment Transactions** - Payment records
- **Activity Recommendations** - Suggested activities

See `prisma/schema.prisma` for complete schema definition.

## Project Structure

```
bintang-vacation-api/
├── src/
│   ├── config/          # Configuration files
│   │   ├── database.ts  # Prisma client
│   │   ├── redis.ts     # Redis client
│   │   └── env.ts       # Environment variables
│   ├── middleware/      # Express middlewares
│   │   ├── errorHandler.ts
│   │   └── rateLimiter.ts
│   ├── routes/          # API routes
│   │   └── health.routes.ts
│   ├── types/           # TypeScript types
│   ├── utils/           # Utility functions
│   │   └── logger.ts
│   ├── app.ts           # Express app setup
│   └── server.ts        # Server entry point
├── prisma/
│   └── schema.prisma    # Database schema
├── docker-compose.yml   # Docker services
├── tsconfig.json        # TypeScript config
└── package.json         # Dependencies
```

## Environment Variables

See `.env.example` for all available configuration options.

## Docker Services

### PostgreSQL
- Port: 5432
- Database: bintang_vacation
- User: postgres
- Password: password (change in production!)

### Redis
- Port: 6379
- No authentication (add in production!)

## Development

### Database Management

**View database:**
```bash
npm run prisma:studio
```

**Create migration:**
```bash
npx prisma migrate dev --name migration_name
```

**Reset database:**
```bash
npx prisma migrate reset
```

## Security

- All passwords are hashed using bcrypt (12 salt rounds)
- JWT tokens for authentication (8h expiry)
- Rate limiting on all endpoints
- CORS configured
- Helmet for security headers
- Input validation using Zod

## Testing

Testing suite coming in Task 16.

## Deployment

Deployment guide coming in Task 18.

## License

MIT

## Support

For issues and questions, please create an issue in the repository.
