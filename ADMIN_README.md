# Bintang Vacation - Admin Panel

## Overview
Admin panel untuk mengelola konten dan booking Bintang Vacation travel platform.

## Features

### 1. Dashboard (`/admin`)
- Overview statistik:
  - Total Tours
  - Total Bookings
  - Pending Bookings
  - Blog Posts
  - Total Users
  - Revenue
- Quick actions untuk operasi umum

### 2. Tour Packages Management (`/admin/tours`)
- **List Tours**: View semua paket tour dengan filter by city
- **View Tour**: Preview tour di frontend
- **Edit Tour**: Update tour details (TODO)
- **Delete Tour**: Hapus tour package
- **Add New Tour**: Buat paket tour baru (TODO)

### 3. Bookings Management (`/admin/bookings`)
- **List Bookings**: View semua booking dengan filter by status
  - Pending
  - Confirmed
  - Completed
  - Cancelled
- **View Details**: Detail lengkap booking (TODO)
- **Update Status**: Ubah status booking (TODO)

### 4. Blog Management (`/admin/blogs`)
- TODO: Manage blog posts

### 5. FAQs Management (`/admin/faqs`)
- TODO: Manage frequently asked questions

### 6. Users Management (`/admin/users`)
- TODO: Manage user accounts

## Design System

Admin panel menggunakan design system yang konsisten dengan frontend:

### Colors
```css
--color-primary: #0F224A (Navy)
--color-brand-gold: #C9A24D
--color-gold: #795900 (Darker gold for text)
--color-background: #FBF8FD
--color-error: #BA1A1A
--color-success: #0F9966
```

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Poppins (text)

### Icons
Material Symbols Icons dari Google Fonts

## Routes

### Public Routes
- `/` - Homepage
- `/tours` - Tour list
- `/tours/:id` - Tour detail
- `/blog` - Blog list
- `/blog/:slug` - Blog detail
- `/faq` - FAQ page
- `/booking/:tourId` - Booking form
- `/booking/confirm` - Booking confirmation
- `/login` - Login page
- `/register` - Register page

### Admin Routes (Protected)
- `/admin` - Dashboard
- `/admin/tours` - Tours management
- `/admin/tours/new` - Add new tour (TODO)
- `/admin/tours/:id/edit` - Edit tour (TODO)
- `/admin/bookings` - Bookings management
- `/admin/blogs` - Blog management (TODO)
- `/admin/faqs` - FAQs management (TODO)
- `/admin/users` - Users management (TODO)

## Authentication

Admin routes are protected and require authentication.

**Current Implementation:**
- Token-based authentication
- Stored in localStorage
- TODO: Implement role-based access control (admin vs traveler)

**Default Admin Account (for testing):**
```
Email: admin@bintangvacation.com
Password: (set via backend seed)
```

## API Integration

Admin panel connects to backend API at `http://localhost:3000/api`

### Required API Endpoints

**Tours:**
- `GET /api/tours` - Get all tours
- `GET /api/tours/:id` - Get tour by ID
- `POST /api/tours` - Create tour (admin)
- `PUT /api/tours/:id` - Update tour (admin)
- `DELETE /api/tours/:id` - Delete tour (admin)

**Bookings:**
- `GET /api/bookings` - Get all bookings (admin)
- `GET /api/bookings/:id` - Get booking by ID (admin)
- `PUT /api/bookings/:id` - Update booking status (admin)

**Blogs:**
- `GET /api/blogs` - Get all blogs
- `POST /api/blogs` - Create blog (admin)
- `PUT /api/blogs/:id` - Update blog (admin)
- `DELETE /api/blogs/:id` - Delete blog (admin)

**FAQs:**
- `GET /api/faqs` - Get all FAQs
- `POST /api/faqs` - Create FAQ (admin)
- `PUT /api/faqs/:id` - Update FAQ (admin)
- `DELETE /api/faqs/:id` - Delete FAQ (admin)

## Development

### Running Admin Panel

```bash
# Start dev server
npm run dev

# Access admin panel
http://localhost:5173/admin

# Login required - use admin credentials
```

### File Structure

```
src/
├── pages/
│   ├── admin/
│   │   ├── AdminLayout.tsx       # Admin layout with sidebar
│   │   ├── DashboardPage.tsx     # Dashboard stats
│   │   ├── ToursListPage.tsx     # Tours management
│   │   ├── BookingsListPage.tsx  # Bookings management
│   │   └── ...                   # Other admin pages
│   └── ...                        # Public pages
├── services/
│   ├── tour.service.ts           # Tour API calls
│   ├── blog.service.ts           # Blog API calls
│   ├── faq.service.ts            # FAQ API calls
│   └── auth.service.ts           # Auth API calls
└── ...
```

## TODO Features

### High Priority
1. **Tour Form** - Add/Edit tour package form with:
   - Basic info (title, city, duration, price)
   - Image upload
   - Highlights (multi-input)
   - Itinerary builder (day-by-day)
   - Inclusions/Exclusions
   - Publish toggle

2. **Booking Details Modal** - Show full booking info:
   - Customer contact
   - Tour details
   - Payment status
   - Notes
   - Action buttons (confirm, cancel)

3. **Blog Management** - Full CRUD for blog posts:
   - Rich text editor
   - Image upload
   - Categories/tags
   - Publish/draft

### Medium Priority
4. **FAQ Management** - CRUD for FAQs with categories
5. **User Management** - View/edit users, roles
6. **Image Upload** - Integration with storage (Cloudinary/S3)
7. **Search & Filters** - Better filtering across all lists
8. **Pagination** - For long lists

### Low Priority
9. **Analytics** - Charts for bookings, revenue
10. **Export** - Export bookings to CSV/Excel
11. **Notifications** - Email notifications for new bookings
12. **Activity Log** - Track admin actions

## Security Notes

⚠️ **Important:**
- Admin routes check for token but NOT role verification yet
- Implement proper role-based access control in production
- Add CSRF protection for state-changing operations
- Validate all inputs server-side
- Use HTTPS in production
- Implement rate limiting on admin endpoints

## Support

For questions or issues:
- Check backend API documentation
- Review frontend types in `src/types/index.ts`
- Contact: dev@bintangvacation.com
