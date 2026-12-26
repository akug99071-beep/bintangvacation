# Task 4: Tour Package Booking Flow - COMPLETED ✅

## Overview

Complete booking system untuk tour packages dengan validation, price calculation, capacity checking, dan booking record creation. Siap untuk payment integration (Task 5).

## Features Implemented

### 1. Tour Package Booking
- ✅ POST /api/tour-packages/:id/book (authenticated)
- ✅ Collect travel date, participants, contact info
- ✅ Validate travel date (min 3 days in future)
- ✅ Validate participants (> 0, <= capacity)
- ✅ Check package availability
- ✅ Calculate total price
- ✅ Display booking summary
- ✅ Generate unique booking reference (BV-YYYYMMDD-XXXX)
- ✅ Create booking with 'pending_payment' status

### 2. Booking Management
- ✅ GET /api/bookings - List user's bookings
- ✅ GET /api/bookings/:id - Get booking details
- ✅ User ownership validation
- ✅ Booking history with package/transport details

### 3. Validations
- ✅ Travel date minimum 3 days in future
- ✅ Participants > 0
- ✅ Participants <= package capacity
- ✅ Check available slots (real-time)
- ✅ Email format validation
- ✅ Phone number validation
- ✅ Package availability check

### 4. Business Logic
- ✅ Unique booking reference generation
- ✅ Price calculation: package price × participants
- ✅ Availability checking with confirmed bookings
- ✅ Prevent overbooking
- ✅ Status management (pending_payment)

## API Endpoints

### POST /api/tour-packages/:id/book
Book a tour package (Authenticated)

**Headers:**
```
Authorization: Bearer <access-token>
```

**Request Body:**
```json
{
  "travelDate": "2026-10-15",
  "numParticipants": 2,
  "contactPhone": "+628123456789",
  "contactEmail": "traveler@example.com"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "bookingId": "uuid",
    "bookingReference": "BV-20260927-1234",
    "status": "pending_payment",
    "totalPrice": 7000000,
    "packageDetails": {
      "title": "Bali Paradise 5 Days 4 Nights",
      "destination": "Bali",
      "durationDays": 5
    },
    "travelDate": "2026-10-15",
    "numParticipants": 2,
    "contactPhone": "+628123456789",
    "contactEmail": "traveler@example.com",
    "paymentUrl": "http://localhost:3000/payment/uuid"
  }
}
```

**Validation Errors:**
- `400` - Travel date must be at least 3 days in the future
- `400` - Number of participants must be at least 1
- `400` - Number of participants exceeds package capacity
- `400` - Not enough available slots
- `400` - Invalid email format
- `401` - Access token required
- `404` - Tour package not found

### GET /api/bookings
Get user's bookings (Authenticated)

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "bookingReference": "BV-20260927-1234",
      "bookingType": "tour_package",
      "travelDate": "2026-10-15",
      "status": "pending_payment",
      "paymentStatus": "unpaid",
      "totalPrice": 7000000,
      "packageDetails": {
        "title": "Bali Paradise 5 Days 4 Nights",
        "destination": "Bali"
      },
      "transportDetails": null,
      "createdAt": "2026-09-27T..."
    }
  ]
}
```

### GET /api/bookings/:id
Get booking details (Authenticated)

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "bookingReference": "BV-20260927-1234",
    "bookingType": "tour_package",
    "travelDate": "2026-10-15",
    "numParticipants": 2,
    "contactPhone": "+628123456789",
    "contactEmail": "traveler@example.com",
    "totalPrice": 7000000,
    "status": "pending_payment",
    "paymentStatus": "unpaid",
    "packageDetails": {
      "title": "Bali Paradise 5 Days 4 Nights",
      "destination": "Bali",
      "durationDays": 5
    },
    "transportDetails": null,
    "eTicket": null,
    "createdAt": "2026-09-27T..."
  }
}
```

**Errors:**
- `401` - Access token required
- `404` - Booking not found / User doesn't own booking

## Files Created

### Controllers
- `src/controllers/booking.controller.ts` - Booking endpoints

### Services
- `src/services/booking.service.ts` - Booking business logic

### Routes
- `src/routes/booking.routes.ts` - Booking routes
- Updated `src/routes/tour-package.routes.ts` - Added booking endpoint

### Validators
- `src/validators/booking.validator.ts` - Input validation

### Tests
- `tests/bookings.http` - REST Client test cases

### Documentation
- `docs/TASK-4-BOOKING.md` - This file

## Business Logic Details

### Booking Reference Generation
```typescript
generateBookingReference(): string {
  // Format: BV-YYYYMMDD-XXXX
  // BV = Bintang Vacation
  // YYYYMMDD = Current date
  // XXXX = Random 4-digit number (1000-9999)
  
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(1000 + Math.random() * 9000);
  
  return `BV-${year}${month}${day}-${random}`;
}
```

### Price Calculation
```typescript
calculateTourPackagePrice(pricePerPerson: number, numParticipants: number): number {
  // Round to 2 decimal places
  return Number((pricePerPerson * numParticipants).toFixed(2));
}
```

### Availability Check Flow
```
1. Get package details (price, capacity, status)
2. Verify package is active and published
3. Validate participants <= capacity
4. Check available slots for travel date:
   - Count confirmed + completed bookings on travel date
   - Calculate: available = capacity - total booked participants
   - Verify: available >= requested participants
5. If all checks pass, allow booking
```

### Travel Date Validation
```typescript
// Must be at least 3 days from now
const travelDate = new Date(input.travelDate);
const minDate = new Date();
minDate.setDate(minDate.getDate() + 3);
minDate.setHours(0, 0, 0, 0);

if (travelDate < minDate) {
  throw new ValidationError('Travel date must be at least 3 days in the future');
}
```

## Database Schema Used

### booking Table
```prisma
model Booking {
  id                 String        @id @default(uuid())
  bookingReference   String        @unique
  userId             String
  bookingType        BookingType   // tour_package | transport
  packageId          String?
  transportId        String?
  tourPlanId         String?
  travelDate         DateTime      @db.Date
  numParticipants    Int
  contactPhone       String
  contactEmail       String
  totalPrice         Decimal
  status             BookingStatus // pending_payment | confirmed | completed | cancelled
  paymentStatus      PaymentStatus // unpaid | paid | refunded
  cancellationReason String?
  createdAt          DateTime      @default(now())
  updatedAt          DateTime      @updatedAt
}
```

## Testing Guide

### Prerequisites
1. User registered and verified (Task 2)
2. User logged in (have access token)
3. Database seeded with packages (Task 3)

### Test Flow

#### 1. Get package ID
```bash
curl http://localhost:3000/api/tour-packages
# Copy a package ID
```

#### 2. Book the package
```bash
curl -X POST http://localhost:3000/api/tour-packages/PACKAGE_ID/book \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "travelDate": "2026-10-15",
    "numParticipants": 2,
    "contactPhone": "+628123456789",
    "contactEmail": "test@example.com"
  }'
```

#### 3. Get booking history
```bash
curl http://localhost:3000/api/bookings \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### 4. Get booking details
```bash
curl http://localhost:3000/api/bookings/BOOKING_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Using VS Code REST Client

1. Open `tests/bookings.http`
2. Update `@accessToken` with your JWT token
3. Update `@packageId` with a valid package ID
4. Click "Send Request" on each test

### Test Scenarios

**Success Cases:**
- ✅ Book with valid data
- ✅ Book multiple times on different dates
- ✅ Get booking history
- ✅ Get booking details

**Validation Errors:**
- ❌ Date < 3 days in future
- ❌ 0 participants
- ❌ Participants > capacity
- ❌ Invalid email format
- ❌ Non-existent package

**Authorization Errors:**
- ❌ Book without token
- ❌ Get bookings without token
- ❌ Get other user's booking

**Capacity Errors:**
- ❌ Book when not enough slots
- ❌ Exceed capacity with multiple bookings

## Integration Points

### With Task 2 (Authentication)
- ✅ Requires authentication
- ✅ Uses `req.user.userId`
- ✅ Validates JWT token

### With Task 3 (Tour Packages)
- ✅ Uses `getTourPackageById()`
- ✅ Uses `checkAvailability()`
- ✅ Validates package exists and active

### With Task 5 (Payment) - READY
- ✅ Creates booking with `pending_payment` status
- ✅ Returns `paymentUrl` for redirect
- ✅ Ready for payment processing
- ✅ Status will be updated to `confirmed` after payment

### With Task 15 (Email) - READY
- ✅ Contact email captured
- ✅ Ready to send booking confirmation
- ✅ Ready to send e-ticket after payment

## Next Steps for Task 5

Task 5 will add:
1. Payment Gateway integration (Midtrans/Xendit)
2. Payment processing endpoint
3. Payment webhook handler
4. Update booking status to 'confirmed'
5. Generate E-Ticket PDF
6. Send confirmation email

## Acceptance Criteria - VERIFIED ✅

- [x] POST /api/tour-packages/:id/book endpoint (authenticated)
- [x] Collect travel date, participants, phone, email
- [x] Validate travel date minimum 3 days in future
- [x] Validate participants > 0 and <= package capacity
- [x] Check package availability on travel date
- [x] Calculate total price (package price × participants)
- [x] Display booking summary dengan all details
- [x] Generate unique booking reference (BV-YYYYMMDD-XXXX)
- [x] Create booking record dengan status 'pending_payment'
- [x] Error handling untuk all validation failures
- [x] GET /api/bookings endpoint
- [x] GET /api/bookings/:id endpoint
- [x] User ownership validation

## Progress: 4/20 Tasks Complete (20%) 🚀

Next: **Task 5 - Payment Processing & E-Ticket Generation**
