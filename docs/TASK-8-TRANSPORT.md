# Task 8: Transport Catalog & Booking

## Overview
Complete implementation of transport booking system with availability checking, flexible pricing models, and integration with tour plans.

## Features Implemented

### 1. Transport Catalog
**Endpoint**: `GET /api/transports`
- Public endpoint for browsing transport options
- Filtering capabilities:
  - Vehicle type (car with driver, self-drive, airport transfer, tourist bus)
  - Minimum capacity
  - Maximum daily rate
  - Maximum hourly rate
  - Status (available/unavailable)
- Pagination support (max 100 per page, default 50)
- Results include photos ordered by display order
- Sorted by vehicle type and daily rate

### 2. Transport Details
**Endpoint**: `GET /api/transports/:id`
- Get complete transport information
- Includes all photos
- Shows pricing model and rates
- Displays capacity and vehicle type

### 3. Availability Checking
**Endpoint**: `POST /api/transports/:id/check-availability`
- Check if transport is available for date range
- Validates transport status (must be "available")
- Checks for overlapping bookings
- Only counts confirmed and pending_payment bookings
- Returns boolean availability status

### 4. Available Transports Search
**Endpoint**: `POST /api/transports/available`
- Find all available transports for specific dates
- Filters by vehicle type and minimum capacity
- Returns only transports without conflicts
- Includes estimated price for the date range
- Useful for showing available options to users

### 5. Price Calculator
**Endpoint**: `POST /api/transports/:id/calculate-price`
- Calculate booking price before confirming
- Supports three pricing models:
  - **Daily**: Price per day (minimum 1 day)
  - **Hourly**: Price per hour (requires hours parameter)
  - **Fixed**: One-time fixed price
- Returns price breakdown with pricing model info

### 6. Transport Booking
**Endpoint**: `POST /api/transports/:id/book`
- Authenticated endpoint for booking transport
- Features:
  - Date validation (min 1 day advance booking)
  - Real-time availability checking
  - Automatic price calculation
  - Optional tour plan linking
  - Pickup and dropoff location tracking
  - Special requests support
- Generates unique booking reference (BV-YYYYMMDD-XXXX)
- Creates booking in "pending_payment" status
- Returns complete booking details with transport info

## Vehicle Types

### 1. Car with Driver (car_with_driver)
- Professional driver included
- Suitable for tourists unfamiliar with local roads
- Typically 4-7 seats
- Daily or hourly pricing

### 2. Car without Driver (car_without_driver)
- Self-drive rental
- Requires valid driver's license
- More affordable option
- Daily pricing

### 3. Airport Transfer (airport_transfer)
- Point-to-point airport service
- Fixed pricing
- Usually 3-4 seats
- Quick booking process

### 4. Tourist Bus (tourist_bus)
- Large group transportation
- 15-45 seats capacity
- With driver and tour guide seat
- Daily pricing

## Pricing Models

### Daily Pricing
- Price calculated per 24-hour period
- Partial days rounded up to full day
- Best for multi-day rentals
- Formula: `dailyRate × number_of_days`

### Hourly Pricing
- Price calculated per hour
- Minimum booking usually 3-8 hours
- Best for city tours or short trips
- Requires `hours` parameter in booking
- Formula: `hourlyRate × hours`

### Fixed Pricing
- One-time flat rate
- Regardless of duration
- Common for airport transfers
- Fixed route and destination
- Formula: `fixedRate`

## Integration Features

### Tour Plan Integration
- Transport bookings can be linked to tour plans
- Optional `tourPlanId` parameter in booking
- Helps organize trip logistics
- Enables itinerary-based transport planning

### Booking System Integration
- Uses existing booking model with `bookingType = 'transport'`
- Shares payment processing flow with tour packages
- E-ticket generation after payment
- Transaction history tracking

### Location Tracking
- Pickup location (required, max 200 chars)
- Dropoff location (required, max 200 chars)
- Currently stored in `cancellationReason` field (temporary)
- Future: Dedicated location fields in schema

## Availability Logic

### Conflict Detection
Transport is unavailable if there are any bookings with:
1. Same transport ID
2. Overlapping dates
3. Status: "confirmed" or "pending_payment"

### Date Range Overlap
Bookings conflict if:
- New start date ≤ existing travel date ≤ new end date
- Checks all days in the range

### Exclusion for Updates
- `excludeBookingId` parameter available
- Prevents existing booking from conflicting with itself
- Useful for rebooking or modification flows

## Technical Implementation

### Data Models Used
- `Transport`: Vehicle information
- `TransportPhoto`: Vehicle photos
- `Booking`: Unified booking system
- `PaymentTransaction`: Payment processing

### Validation Rules
- Start date: minimum 1 day in future
- End date: must be after start date
- Pickup location: 1-200 characters
- Dropoff location: 1-200 characters
- Contact phone: 8-20 characters
- Contact email: valid email format
- Special requests: optional, max 500 characters
- Hours: required for hourly pricing, must be positive integer

### Security Features
- Authentication required for booking
- Public access for browsing and availability checking
- Ownership validation in booking system
- Rate limiting on all endpoints
- Input sanitization and validation

### Price Calculation
```typescript
// Daily pricing
const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
const price = dailyRate * Math.max(1, days);

// Hourly pricing
const price = hourlyRate * hours;

// Fixed pricing
const price = dailyRate; // fixedRate stored in dailyRate field
```

## API Endpoints Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/transports` | Public | List transports with filters |
| GET | `/api/transports/:id` | Public | Get transport details |
| POST | `/api/transports/:id/check-availability` | Public | Check availability |
| POST | `/api/transports/available` | Public | Get available transports |
| POST | `/api/transports/:id/calculate-price` | Public | Calculate price |
| POST | `/api/transports/:id/book` | Required | Book transport |

## Database Seeding
Added 6 sample transports to seed file:
1. **Toyota Avanza** - 7 seats, with driver, Rp 500k/day
2. **Toyota Innova** - 6 seats, with driver, Rp 600k/day
3. **Honda CR-V** - 5 seats, self-drive, Rp 400k/day
4. **Airport Transfer** - 4 seats, fixed price, Rp 250k
5. **Tourist Bus** - 25 seats, with driver, Rp 1.5M/day
6. **Luxury Car** - 4 seats, with driver, Rp 150k/hour

## Testing
Complete REST Client test file provided at `tests/transports.http` with examples for:
- Listing transports with various filters
- Checking transport details
- Availability checking
- Available transports search
- Price calculation for different pricing models
- Booking transports with various options
- Tour plan integration
- Special requests handling

## Files Modified/Created
- `src/controllers/transport.controller.ts` - Request handlers
- `src/services/transport.service.ts` - Business logic
- `src/routes/transport.routes.ts` - Route definitions
- `src/validators/transport.validator.ts` - Input validation schemas
- `src/app.ts` - Added transport routes
- `prisma/seed.ts` - Added sample transport data
- `tests/transports.http` - API testing examples

## Usage Examples

### Browse Transports
```http
GET /api/transports?vehicleType=car_with_driver&minCapacity=5
```

Response:
```json
{
  "success": true,
  "data": {
    "transports": [
      {
        "id": "clxxx...",
        "vehicleType": "car_with_driver",
        "capacity": 7,
        "pricingModel": "daily",
        "dailyRate": 500000,
        "status": "available",
        "photos": [...]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 10,
      "totalPages": 1
    }
  }
}
```

### Check Availability
```http
POST /api/transports/{id}/check-availability
Content-Type: application/json

{
  "startDate": "2024-07-01",
  "endDate": "2024-07-05"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "available": true,
    "transportId": "clxxx...",
    "startDate": "2024-07-01",
    "endDate": "2024-07-05"
  }
}
```

### Book Transport
```http
POST /api/transports/{id}/book
Authorization: Bearer {token}
Content-Type: application/json

{
  "startDate": "2024-07-01",
  "endDate": "2024-07-05",
  "pickupLocation": "Ngurah Rai Airport",
  "dropoffLocation": "Hotel Seminyak",
  "contactPhone": "081234567890",
  "contactEmail": "user@example.com",
  "tourPlanId": "clyyy...",
  "specialRequests": "Please arrive 15 minutes early"
}
```

Response:
```json
{
  "success": true,
  "message": "Transport booked successfully",
  "data": {
    "id": "clzzz...",
    "bookingReference": "BV-20240701-1234",
    "bookingType": "transport",
    "travelDate": "2024-07-01",
    "totalPrice": 2000000,
    "status": "pending_payment",
    "transport": {
      "vehicleType": "car_with_driver",
      "capacity": 7,
      "photos": [...]
    }
  }
}
```

## Payment Flow
After booking:
1. Booking created with status "pending_payment"
2. User initiates payment via `/api/bookings/:id/pay`
3. Payment gateway processes transaction
4. Webhook confirms payment
5. Booking status updated to "confirmed"
6. E-ticket generated and emailed

## Future Enhancements
1. **Dedicated location fields** in database schema
2. **Multi-day route planning** with waypoints
3. **Driver ratings and reviews**
4. **Real-time GPS tracking**
5. **Dynamic pricing** based on demand
6. **Vehicle amenities** (WiFi, AC, etc.)
7. **Insurance options**
8. **Cancellation and refund policies**
9. **Driver assignment system**
10. **Fleet management** for admin

## Notes
- Location data temporarily stored in `cancellationReason` field
- Hours parameter only required for hourly pricing model
- All prices in Indonesian Rupiah (IDR)
- Minimum 1 day advance booking required
- Transport must be in "available" status to be booked
- Booking reference format: BV-YYYYMMDD-XXXX
- Rate limiting applies to all endpoints
- Payment processing shared with tour package bookings

## Next Steps
Task 8 is complete. Ready to proceed to:
- **Task 7**: Activity Recommendations (medium priority)
- **Task 9**: Admin Tour Package Management (medium priority)
- **Task 10**: Admin Transport Management (medium priority)

## Integration with Other Features
- ✅ Authentication system (Task 2)
- ✅ Booking system (Task 4)
- ✅ Payment processing (Task 5)
- ✅ Tour plan linking (Task 6)
- ⏳ Admin management (Task 10)
- ⏳ Frontend integration (Task 12)
