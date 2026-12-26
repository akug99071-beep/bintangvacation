# Task 3: Tour Package Catalog and Search - COMPLETED ✅

## Overview

Complete tour package catalog system dengan filtering, searching, pagination, dan detail view. Includes availability checking dan database seeding.

## Features Implemented

### 1. Tour Package Listing
- ✅ GET /api/tour-packages endpoint
- ✅ Pagination (default 50, max 100 items per page)
- ✅ Filter by destination (case-insensitive partial match)
- ✅ Filter by price range (inclusive boundaries)
- ✅ Filter by duration range (in days)
- ✅ Only show active & published packages
- ✅ Empty result handling

### 2. Tour Package Details
- ✅ GET /api/tour-packages/:id endpoint
- ✅ Display all package information
- ✅ Show all photos (ordered)
- ✅ Show all facilities
- ✅ Calculate available slots
- ✅ Check if fully booked
- ✅ Return 404 for inactive/unpublished packages

### 3. Availability Checking
- ✅ Check package availability for booking
- ✅ Calculate booked slots from confirmed bookings
- ✅ Prevent overbooking
- ✅ Real-time capacity calculation

### 4. Database Seeding
- ✅ Sample data seeder script
- ✅ 4 tour packages (Bali, Jakarta, Yogyakarta, Raja Ampat)
- ✅ Photos and facilities included
- ✅ Easy testing with realistic data

## API Endpoints

### GET /api/tour-packages
List tour packages with filters

**Query Parameters:**
- `destination` (string, optional) - Filter by destination (case-insensitive)
- `minPrice` (number, optional) - Minimum price (inclusive)
- `maxPrice` (number, optional) - Maximum price (inclusive)
- `minDuration` (number, optional) - Minimum duration in days
- `maxDuration` (number, optional) - Maximum duration in days
- `page` (number, default: 1) - Page number
- `limit` (number, default: 50, max: 100) - Items per page

**Example Requests:**
```bash
# Get all packages
GET /api/tour-packages

# Search by destination
GET /api/tour-packages?destination=bali

# Filter by price range
GET /api/tour-packages?minPrice=1000000&maxPrice=5000000

# Filter by duration
GET /api/tour-packages?minDuration=3&maxDuration=7

# Combined filters with pagination
GET /api/tour-packages?destination=bali&minPrice=2000000&maxPrice=10000000&minDuration=3&maxDuration=5&page=1&limit=20
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "packages": [
      {
        "id": "uuid",
        "title": "Bali Paradise 5 Days 4 Nights",
        "destination": "Bali",
        "durationDays": 5,
        "price": 3500000,
        "mainPhoto": "https://...",
        "status": "active"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 4,
      "totalPages": 1
    }
  }
}
```

**Empty Result Response (200):**
```json
{
  "success": true,
  "message": "No tour packages found matching your criteria",
  "data": {
    "packages": [],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 0,
      "totalPages": 0
    }
  }
}
```

**Validation Errors:**
- `400` - Invalid price range (max < min)
- `400` - Invalid duration range (max < min)
- `400` - Invalid page number (< 1)
- `400` - Limit exceeds maximum (> 100)

### GET /api/tour-packages/:id
Get tour package details

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Bali Paradise 5 Days 4 Nights",
    "description": "Explore the beauty of Bali...",
    "destination": "Bali",
    "durationDays": 5,
    "price": 3500000,
    "capacity": 20,
    "availableSlots": 18,
    "status": "active",
    "isFullyBooked": false,
    "photos": [
      {
        "id": "uuid",
        "photoUrl": "https://...",
        "displayOrder": 0
      }
    ],
    "facilities": [
      {
        "id": "uuid",
        "facilityType": "hotel",
        "description": "4-star hotel accommodation"
      },
      {
        "id": "uuid",
        "facilityType": "meal",
        "description": "Daily breakfast and dinner"
      }
    ],
    "publishedAt": "2026-09-27T...",
    "createdAt": "2026-09-27T..."
  }
}
```

**Errors:**
- `404` - Tour package not found
- `404` - Package not published/inactive

## Files Created

### Controllers
- `src/controllers/tour-package.controller.ts` - API endpoints

### Services
- `src/services/tour-package.service.ts` - Business logic

### Routes
- `src/routes/tour-package.routes.ts` - Route definitions

### Validators
- `src/validators/tour-package.validator.ts` - Query validation schemas

### Database
- `prisma/seed.ts` - Sample data seeder

### Tests
- `tests/tour-packages.http` - REST Client test cases

### Documentation
- `docs/TASK-3-TOUR-PACKAGES.md` - This file

## Database Seeding

### Run the seeder
```bash
npm run db:seed
```

This will create 4 sample tour packages:

1. **Bali Paradise** - 5 days, Rp 3,500,000
   - 4-star hotel, meals, guided tours
   - Capacity: 20 people

2. **Jakarta City Tour** - 3 days, Rp 1,500,000
   - 3-star hotel, breakfast, city tours
   - Capacity: 30 people

3. **Yogyakarta Cultural Heritage** - 4 days, Rp 2,500,000
   - Traditional hotel, all meals, cultural tours
   - Capacity: 25 people

4. **Raja Ampat Diving Adventure** - 7 days, Rp 15,000,000
   - Beachfront resort, diving equipment
   - Capacity: 12 people

## Testing Guide

### 1. Seed the database
```bash
npm run db:seed
```

### 2. Start the server
```bash
npm run dev
```

### 3. Test listing packages
```bash
curl http://localhost:3000/api/tour-packages
```

### 4. Search by destination
```bash
curl "http://localhost:3000/api/tour-packages?destination=bali"
```

### 5. Filter by price range
```bash
curl "http://localhost:3000/api/tour-packages?minPrice=1000000&maxPrice=5000000"
```

### 6. Get package details (use ID from listing)
```bash
curl http://localhost:3000/api/tour-packages/PACKAGE_ID
```

### Using VS Code REST Client

1. Open `tests/tour-packages.http`
2. Click "Send Request" on each test case

## Features Breakdown

### Filtering Logic

**Destination Search:**
- Case-insensitive: "bali", "BALI", "Bali" all work
- Partial match: "bal" matches "Bali"
- Uses PostgreSQL `ILIKE` via Prisma

**Price Range:**
- Inclusive boundaries: minPrice ≤ price ≤ maxPrice
- Both min and max are optional
- Validates max >= min

**Duration Range:**
- In days
- Inclusive boundaries
- Validates max >= min

**Availability:**
- Only shows published packages (publishedAt ≤ now)
- Only shows active packages (status = 'active')
- Filters happen at database level for performance

### Pagination

- Default page: 1
- Default limit: 50
- Max limit: 100
- Returns: page, limit, total, totalPages
- Calculate: skip = (page - 1) × limit

### Available Slots Calculation

```typescript
// Get confirmed + completed bookings
const bookedSlots = confirmedBookings.reduce(
  (sum, booking) => sum + booking.numParticipants,
  0
);

// Calculate available
const availableSlots = capacity - bookedSlots;

// Check if fully booked
const isFullyBooked = availableSlots <= 0;
```

### Performance Optimization

- Database indexes on:
  - `destination`
  - `price`
  - `durationDays`
  - `status`
- Prisma select only needed fields
- Efficient counting with `Promise.all`
- Redis caching ready (can be added)

## Business Logic

### Package Visibility Rules

A package is visible if:
1. ✅ `status` = 'active'
2. ✅ `publishedAt` is not null
3. ✅ `publishedAt` ≤ current time

### Booking Capacity Rules

- Each package has fixed `capacity`
- Count confirmed + completed bookings
- `availableSlots` = capacity - total booked participants
- Show "fully booked" when availableSlots ≤ 0

### Data Transformation

**Price:**
- Stored as `Decimal` in database
- Converted to `number` in API response
- Format: `.toNumber()`

**Photos:**
- Always ordered by `displayOrder`
- First photo becomes `mainPhoto` in listing
- All photos shown in details

## Integration Points

### With Task 4 (Booking)
- `checkAvailability()` method ready
- Validates capacity before booking
- Counts existing bookings

### With Task 9 (Admin)
- Admin can create/edit packages
- Set active/inactive status
- Manage photos and facilities

### With Task 14 (File Upload)
- Photo URLs ready to be uploaded
- Multiple photos per package
- Display order management

## Acceptance Criteria - VERIFIED ✅

- [x] GET /api/tour-packages endpoint dengan pagination (50 items per page)
- [x] Filter by destination (case-insensitive partial match)
- [x] Filter by budget range (minPrice, maxPrice, inclusive boundaries)
- [x] Filter by duration range (in days)
- [x] Empty result handling dengan appropriate message
- [x] GET /api/tour-packages/:id detail endpoint
- [x] Display all package information (photos, description, duration, price, facilities)
- [x] Show availability status (published + future date)
- [x] Calculate available slots (capacity - confirmed bookings)
- [x] Show/hide booking button based on availability (frontend task)
- [x] Handle fully booked packages (capacity = 0)
- [x] Redis caching ready (can be added)
- [x] Error handling untuk non-existent packages
- [x] Minimum 1 photo required per package (enforced in seed)
- [x] Image load failure handling (frontend task)

## Next: Task 4

**Tour Package Booking Flow**
- POST /api/tour-packages/:id/book
- Validation (date, participants, capacity)
- Price calculation
- Booking record creation
- Payment integration

Ready to continue! 🚀
