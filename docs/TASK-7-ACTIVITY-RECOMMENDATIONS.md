# Task 7: Activity Recommendations

## Overview
Complete implementation of activity recommendation system with search, filtering, and tour plan integration to help travelers discover and plan activities for their trips.

## Features Implemented

### 1. Activity Catalog
**Endpoint**: `GET /api/activities`
- Public endpoint for browsing activity recommendations
- Filtering capabilities:
  - Destination (case-insensitive partial matching)
  - Category (attraction, restaurant, shopping, outdoor_activity, cultural_experience)
  - Search query (searches name and description)
  - Status (default: active only)
- Pagination support (max 100 per page, default 50)
- Results include first photo for quick preview
- Sorted by destination, category, and name

### 2. Activity Details
**Endpoint**: `GET /api/activities/:id`
- Get complete activity information
- Includes all photos ordered by display order
- Shows duration in minutes
- Displays category and destination

### 3. Search Activities
**Endpoint**: `GET /api/activities/search`
- Full-text search across name, description, and destination
- Case-insensitive matching
- Optional filters (destination, category)
- Limited to 50 results for performance
- Returns activities with relevance to search query

### 4. Activities by Destination
**Endpoint**: `GET /api/activities/destination/:destination`
- Get all activities for a specific destination
- Returns activities grouped by category
- Useful for destination-specific planning
- Shows total count and category breakdown

### 5. Activities by Category
**Endpoint**: `GET /api/activities/category/:category`
- Browse activities by specific category
- Shows all destinations with that category
- Sorted by destination and name
- Returns count of activities

### 6. Popular Activities
**Endpoint**: `GET /api/activities/popular`
- Shows most frequently added activities to tour plans
- Sorted by usage count (how many times added to plans)
- Default limit: 10, max: 50
- Includes usage statistics
- Helps users discover trending activities

### 7. Recommended Activities
**Endpoint**: `GET /api/activities/recommended/:destination`
- Get activity recommendations for specific destination
- Returns top activities for that location
- Default limit: 10, max: 50
- Optimized for destination planning

### 8. Add Activity to Tour Plan
**Endpoint**: `POST /api/activities/:id/add-to-tour-plan`
- Authenticated endpoint for adding activity to tour plan
- Features:
  - Ownership validation (user must own tour plan)
  - Day slot verification
  - Activity limit checking (max 20 per day)
  - Auto-populate activity name and location
  - Optional start/end time
  - Optional custom notes
  - Automatic order index assignment
- Returns created tour plan activity with recommendation details

## Activity Categories

### 1. Attraction (attraction)
- Tourist attractions
- Temples and monuments
- Museums and galleries
- Iconic landmarks
- Historical sites

### 2. Restaurant (restaurant)
- Dining experiences
- Local cuisine
- Food tours
- Cafes and bars
- Traditional meals

### 3. Shopping (shopping)
- Markets and bazaars
- Shopping malls
- Handicraft stores
- Souvenir shops
- Local markets

### 4. Outdoor Activity (outdoor_activity)
- Adventure sports
- Water activities
- Hiking and trekking
- Beach activities
- Nature exploration

### 5. Cultural Experience (cultural_experience)
- Traditional performances
- Workshops and classes
- Cultural shows
- Local ceremonies
- Art experiences

## Technical Implementation

### Data Models Used
- `ActivityRecommendation`: Activity information
- `ActivityPhoto`: Activity photos
- `TourPlanActivity`: Activities added to tour plans
- `TourPlan`: User's trip plans
- `TourPlanDaySlot`: Daily schedules

### Search Capabilities
```typescript
// Search across multiple fields
where: {
  OR: [
    { name: { contains: query, mode: 'insensitive' } },
    { description: { contains: query, mode: 'insensitive' } },
    { destination: { contains: query, mode: 'insensitive' } }
  ]
}
```

### Popularity Calculation
- Counts occurrences of activity name in tour plans
- Case-insensitive partial matching
- Sorted by usage count descending
- Includes usage statistics in response

### Grouping by Category
- Activities grouped into category objects
- Easy to display category sections in UI
- Total count per category available

### Integration with Tour Plans
- Validates user ownership before adding
- Checks day slot belongs to tour plan
- Enforces 20 activity limit per day
- Auto-assigns next available order index
- Copies activity data to tour plan

## Validation Rules
- Destination: 1-100 characters
- Category: must be valid enum value
- Search query: 1-200 characters
- Notes when adding to plan: max 500 characters
- Start/end time format: HH:MM (24-hour format)
- Tour plan ID: valid UUID
- Day slot ID: valid UUID

## Security Features
- Authentication required only for modifications
- Public access for browsing and searching
- Ownership validation when adding to tour plans
- Rate limiting on all endpoints
- Input sanitization and validation

## API Endpoints Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/activities` | Public | List activities with filters |
| GET | `/api/activities/:id` | Public | Get activity details |
| GET | `/api/activities/search` | Public | Search activities |
| GET | `/api/activities/destination/:destination` | Public | Get by destination |
| GET | `/api/activities/category/:category` | Public | Get by category |
| GET | `/api/activities/popular` | Public | Get popular activities |
| GET | `/api/activities/recommended/:destination` | Public | Get recommended |
| POST | `/api/activities/:id/add-to-tour-plan` | Required | Add to tour plan |

## Database Seeding
Added 20 sample activities across 4 destinations:

### Bali (7 activities)
- Tanah Lot Temple Sunset (attraction)
- Ubud Monkey Forest (attraction)
- Tegalalang Rice Terraces (outdoor)
- Babi Guling Dinner (restaurant)
- Seminyak Beach Surfing (outdoor)
- Ubud Art Market Shopping (shopping)
- Traditional Balinese Dance Show (cultural)

### Jakarta (4 activities)
- National Monument/Monas (attraction)
- Kota Tua Old Town Walk (cultural)
- Grand Indonesia Shopping (shopping)
- Sate Ayam at Senayan (restaurant)

### Yogyakarta (5 activities)
- Borobudur Temple Sunrise (attraction)
- Prambanan Temple Complex (attraction)
- Batik Making Workshop (cultural)
- Malioboro Street Shopping (shopping)
- Gudeg Yu Djum Dinner (restaurant)

### Raja Ampat (4 activities)
- Scuba Diving at Manta Point (outdoor)
- Snorkeling at Pianemo (outdoor)
- Piaynemo Viewpoint Hike (outdoor)
- Fresh Seafood BBQ on Beach (restaurant)

## Testing
Complete REST Client test file provided at `tests/activities.http` with examples for:
- Listing with various filters
- Searching activities
- Browsing by destination and category
- Getting popular activities
- Getting recommendations
- Adding to tour plans with different options

## Files Modified/Created
- `src/controllers/activity.controller.ts` - Request handlers
- `src/services/activity.service.ts` - Business logic
- `src/routes/activity.routes.ts` - Route definitions
- `src/validators/activity.validator.ts` - Input validation schemas
- `src/app.ts` - Added activity routes
- `prisma/seed.ts` - Added sample activity data
- `tests/activities.http` - API testing examples

## Usage Examples

### Browse Activities by Destination
```http
GET /api/activities?destination=Bali&category=outdoor_activity
```

Response:
```json
{
  "success": true,
  "data": {
    "activities": [
      {
        "id": "clxxx...",
        "name": "Tegalalang Rice Terraces",
        "description": "Walk through stunning rice paddies...",
        "destination": "Bali",
        "category": "outdoor_activity",
        "durationMinutes": 120,
        "photos": [...]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 2,
      "totalPages": 1
    }
  }
}
```

### Search Activities
```http
GET /api/activities/search?q=temple&destination=Yogyakarta
```

Response:
```json
{
  "success": true,
  "data": {
    "query": "temple",
    "activities": [
      {
        "id": "clyyy...",
        "name": "Borobudur Temple Sunrise",
        "description": "Experience magical sunrise...",
        "destination": "Yogyakarta",
        "category": "attraction"
      }
    ],
    "count": 2
  }
}
```

### Get Activities by Destination (Grouped)
```http
GET /api/activities/destination/Bali
```

Response:
```json
{
  "success": true,
  "data": {
    "destination": "Bali",
    "activities": [...],
    "groupedByCategory": {
      "attraction": [...],
      "outdoor_activity": [...],
      "restaurant": [...],
      "shopping": [...],
      "cultural_experience": [...]
    },
    "totalCount": 7
  }
}
```

### Get Popular Activities
```http
GET /api/activities/popular?limit=5
```

Response:
```json
{
  "success": true,
  "data": {
    "activities": [
      {
        "id": "clzzz...",
        "name": "Tanah Lot Temple Sunset",
        "destination": "Bali",
        "usageCount": 15,
        "photos": [...]
      }
    ],
    "count": 5
  }
}
```

### Add Activity to Tour Plan
```http
POST /api/activities/{id}/add-to-tour-plan
Authorization: Bearer {token}
Content-Type: application/json

{
  "tourPlanId": "cl123...",
  "daySlotId": "cl456...",
  "startTime": "09:00",
  "endTime": "11:00",
  "notes": "Remember to bring camera for photos"
}
```

Response:
```json
{
  "success": true,
  "message": "Activity added to tour plan successfully",
  "data": {
    "id": "cl789...",
    "dayId": "cl456...",
    "activityName": "Tanah Lot Temple Sunset",
    "time": "09:00:00",
    "location": "Bali",
    "notes": "Remember to bring camera for photos",
    "orderIndex": 0,
    "activityRecommendation": {
      "id": "clxxx...",
      "name": "Tanah Lot Temple Sunset",
      "description": "Visit the iconic sea temple...",
      "durationMinutes": 120,
      "photos": [...]
    }
  }
}
```

## Integration Points

### Tour Plan Integration
- Activities can be added directly to tour plans
- Auto-populates name and location
- User provides timing and custom notes
- Maintains activity order within day

### Search Integration
- Full-text search helps discover activities
- Combined with filters for precise results
- Useful for theme-based planning

### Popular Activities
- Social proof for travelers
- Discover trending experiences
- Data-driven recommendations

## Future Enhancements
1. **User reviews and ratings**
2. **Activity pricing information**
3. **Booking integration** for tickets
4. **Operating hours and seasons**
5. **Activity availability calendar**
6. **Multi-language descriptions**
7. **Photo galleries** with more images
8. **Activity prerequisites** (e.g., diving certification)
9. **Difficulty levels** for outdoor activities
10. **Age restrictions** and accessibility info
11. **Activity combinations** and packages
12. **User-generated content** and photos
13. **Real-time availability** checking
14. **Direct booking** with vendors
15. **Commission tracking** for bookings

## Business Logic

### Adding to Tour Plan Workflow
1. Validate authentication
2. Verify tour plan ownership
3. Check day slot belongs to tour plan
4. Validate activity exists
5. Check 20 activities per day limit
6. Get next order index
7. Create tour plan activity with:
   - Activity name from recommendation
   - Location from recommendation
   - User-provided time and notes
   - Auto-assigned order index

### Popularity Algorithm
1. Count activity name occurrences in all tour plans
2. Case-insensitive partial matching
3. Sort by count descending
4. Include usage statistics in response
5. Cache results for performance (future)

## Notes
- All activity descriptions in English (multi-language in future)
- Duration in minutes for time planning
- Photos support display ordering
- Status field allows draft/inactive activities
- Case-insensitive search improves usability
- Grouped results improve UI organization
- Maximum 20 activities per day prevents overplanning

## Next Steps
Task 7 is complete. Ready to proceed to:
- **Task 9**: Admin Tour Package Management (medium priority)
- **Task 10**: Admin Transport Management (medium priority)
- **Task 11**: Admin Booking Management (medium priority)
- **Task 12**: Frontend Application (high priority)

## Integration with Other Features
- ✅ Tour plan system (Task 6)
- ✅ Authentication (Task 2)
- ⏳ Admin management (Task 9-11)
- ⏳ Frontend integration (Task 12)
- ⏳ File upload for photos (Task 14)

## Performance Considerations
- Pagination limits large result sets
- Search limited to 50 results
- Single photo in list view reduces payload
- Index on destination and category fields
- Efficient grouping algorithm
- Count queries optimized with Prisma
