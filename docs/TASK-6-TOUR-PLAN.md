 # Task 6: Tour Plan Creation and Management

## Overview
Complete implementation of custom tour planning system allowing travelers to create, manage, and share personalized itineraries with daily activities.

## Features Implemented

### 1. Tour Plan Creation
**Endpoint**: `POST /api/tour-plans`
- Authenticated endpoint for creating custom tour plans
- Automatic generation of daily time slots based on start/end dates
- Input validation:
  - Title (required, 1-200 characters)
  - Destination (required, 1-100 characters)
  - End date must be after start date
  - Maximum duration: 365 days
- Returns complete tour plan with generated daily slots

### 2. Tour Plan Listing
**Endpoint**: `GET /api/tour-plans`
- List all tour plans for authenticated user
- Includes basic plan information and activity counts
- Ordered by creation date (newest first)

### 3. Tour Plan Details
**Endpoint**: `GET /api/tour-plans/:id`
- Retrieve complete tour plan details
- Includes all daily slots with activities
- Activities ordered by index within each day
- Only accessible by plan owner

### 4. Activity Management

#### Add Activity to Day
**Endpoint**: `POST /api/tour-plans/activities`
- Add new activity to a specific day
- Validation:
  - Activity name (required, 1-200 characters)
  - Valid tour plan and day slot ownership
  - Maximum 20 activities per day
- Automatic index assignment (appends to end of day)
- Optional fields: description, start_time, end_time, location, estimated_cost, notes

#### Reorder Activities
**Endpoint**: `PUT /api/tour-plans/activities/:id/reorder`
- Change activity order within a day
- Input: new index position (0-based)
- Validation:
  - Activity exists and user owns it
  - New index within valid range (0 to activity count - 1)
- Automatic re-indexing of affected activities

#### Delete Activity
**Endpoint**: `DELETE /api/tour-plans/activities/:id`
- Remove activity from tour plan
- Validation: user must own the activity
- Automatic re-indexing of remaining activities in the day

### 5. Sharing System

#### Generate Shareable Link
**Endpoint**: `POST /api/tour-plans/:id/share`
- Create secure shareable link for tour plan
- Features:
  - Crypto-secure random token (32 bytes, hex encoded)
  - 90-day validity period
  - Only plan owner can generate links
  - Returns shareable URL: `/api/tour-plans/shared/{token}`

#### View Shared Tour Plan
**Endpoint**: `GET /api/tour-plans/shared/:token`
- **Public endpoint** (no authentication required)
- View tour plan via shareable link
- Validation:
  - Token must be valid
  - Link must not be expired (within 90 days)
- Returns complete tour plan with all activities

#### Copy Shared Tour Plan
**Endpoint**: `POST /api/tour-plans/shared/:token/copy`
- Authenticated endpoint to copy shared plan to user's account
- Creates complete duplicate including:
  - Tour plan metadata (title, destination, dates, description)
  - All daily slots
  - All activities with details
- New plan is independent of original
- User becomes owner of copied plan

## Technical Implementation

### Data Models Used
- `TourPlan`: Main tour plan entity
- `TourPlanDaySlot`: Daily time slots (auto-generated)
- `TourPlanActivity`: Activities within days
- `TourPlanShare`: Shareable link tracking

### Security Features
- JWT authentication for all write operations
- Ownership validation on all modifications
- Secure token generation using crypto.randomBytes
- Time-based expiration for shared links
- Input sanitization and validation

### Validation Rules
- Title: 1-200 characters
- Destination: 1-100 characters
- Description: optional, max 1000 characters
- Activity name: 1-200 characters
- Activity description: optional, max 500 characters
- Maximum 20 activities per day
- Maximum 365 days tour duration
- End date must be after start date

### Activity Ordering Logic
- Activities stored with 0-based index per day
- Reordering automatically adjusts indices of affected activities
- Deletion triggers re-indexing of remaining activities
- New activities appended with next available index

### Share Link Features
- 64-character hex token (32 bytes random)
- 90-day validity from creation
- Public access for viewing
- Authenticated copy functionality
- One active share link per tour plan

## API Endpoints Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/tour-plans` | Required | Create new tour plan |
| GET | `/api/tour-plans` | Required | List user's tour plans |
| GET | `/api/tour-plans/:id` | Required | Get tour plan details |
| POST | `/api/tour-plans/activities` | Required | Add activity to day |
| PUT | `/api/tour-plans/activities/:id/reorder` | Required | Reorder activity |
| DELETE | `/api/tour-plans/activities/:id` | Required | Delete activity |
| POST | `/api/tour-plans/:id/share` | Required | Generate shareable link |
| GET | `/api/tour-plans/shared/:token` | Public | View shared tour plan |
| POST | `/api/tour-plans/shared/:token/copy` | Required | Copy shared plan |

## Testing
Complete REST Client test file provided at `tests/tour-plans.http` with examples for:
- Creating tour plans
- Adding activities with various details
- Reordering activities
- Deleting activities
- Generating share links
- Viewing shared plans (public)
- Copying shared plans

## Files Modified/Created
- `src/controllers/tour-plan.controller.ts` - Request handlers
- `src/services/tour-plan.service.ts` - Business logic
- `src/routes/tour-plan.routes.ts` - Route definitions
- `src/validators/tour-plan.validator.ts` - Input validation schemas
- `src/app.ts` - Added tour-plan routes
- `tests/tour-plans.http` - API testing examples

## Usage Examples

### Create Tour Plan
```http
POST /api/tour-plans
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Bali Adventure",
  "destination": "Bali, Indonesia",
  "start_date": "2024-06-01",
  "end_date": "2024-06-07",
  "description": "Week-long exploration of Bali"
}
```

### Add Activity
```http
POST /api/tour-plans/activities
Authorization: Bearer {token}
Content-Type: application/json

{
  "tour_plan_id": "clxxx...",
  "day_slot_id": "clyyy...",
  "name": "Visit Tanah Lot Temple",
  "description": "Sunset temple visit",
  "start_time": "16:00",
  "end_time": "19:00",
  "location": "Tanah Lot, Tabanan",
  "estimated_cost": 50000
}
```

### Generate Share Link
```http
POST /api/tour-plans/{id}/share
Authorization: Bearer {token}
```

Response:
```json
{
  "success": true,
  "data": {
    "share_token": "a1b2c3d4...",
    "share_url": "/api/tour-plans/shared/a1b2c3d4...",
    "expires_at": "2024-09-01T12:00:00.000Z"
  }
}
```

## Next Steps
Task 6 is complete. Ready to proceed to:
- **Task 8**: Transport Catalog & Booking (high priority)
- **Task 7**: Activity Recommendations (medium priority)

## Notes
- All endpoints follow consistent response format with `success` and `data` fields
- Error handling implemented with appropriate HTTP status codes
- Rate limiting applies to all authenticated endpoints
- Database transactions ensure data consistency
- Ready for production use with proper environment configuration
