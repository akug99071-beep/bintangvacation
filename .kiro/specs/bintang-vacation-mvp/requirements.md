# Requirements Document

## Introduction

Bintang Vacation adalah platform digital untuk memudahkan pengguna dalam merencanakan, memesan, dan menikmati perjalanan liburan. Pada fase MVP pertama, platform ini menyediakan tiga fitur utama: Paket Tour untuk pemesanan paket wisata yang sudah dikurasi, Tour Plan untuk perencanaan itinerary mandiri, dan Transport untuk pemesanan kendaraan. Target pengguna adalah wisatawan individu atau kelompok yang ingin merencanakan liburan, serta admin/tour operator yang mengelola konten dan pesanan.

## Glossary

- **System**: Platform Bintang Vacation secara keseluruhan
- **Traveler**: Pengguna yang merencanakan dan memesan liburan
- **Admin**: Tim internal yang mengelola paket tour, pesanan, dan mitra transportasi
- **Tour_Package**: Paket wisata yang dikurasi dengan fasilitas lengkap (hotel, tiket, makan, dll.)
- **Tour_Plan**: Rencana perjalanan (itinerary) yang dibuat oleh Traveler
- **Transport**: Layanan transportasi yang dapat dipesan (sewa mobil, antar-jemput, bus)
- **Booking**: Pesanan yang dibuat oleh Traveler
- **Payment_Gateway**: Sistem eksternal untuk memproses pembayaran
- **E_Ticket**: Bukti pemesanan digital yang dikirim ke Traveler

## Requirements

### Requirement 1: Katalog Paket Tour

**User Story:** As a Traveler, I want to browse available tour packages, so that I can find a suitable vacation option.

#### Acceptance Criteria

1. THE System SHALL display a list of available Tour_Package items with photo, title, duration, and price
2. WHEN a Traveler searches by destination name, THE System SHALL filter Tour_Package items matching the destination
3. WHEN a Traveler filters by budget range, THE System SHALL display only Tour_Package items within the specified price range
4. WHEN a Traveler filters by duration range, THE System SHALL display only Tour_Package items within the specified duration
5. WHEN a Traveler selects a Tour_Package, THE System SHALL navigate to the detail page

### Requirement 2: Detail Paket Tour

**User Story:** As a Traveler, I want to view detailed information about a tour package, so that I can make an informed booking decision.

#### Acceptance Criteria

1. WHEN a Tour_Package detail page is loaded, THE System SHALL display complete information including photos, description, duration, price, itinerary, and facilities
2. THE System SHALL display included facilities such as hotel accommodation, attraction tickets, meals, and tour guide
3. THE System SHALL display the booking button for available Tour_Package items
4. WHEN a Tour_Package is fully booked, THE System SHALL display unavailable status and hide the booking button

### Requirement 3: Pemesanan Paket Tour

**User Story:** As a Traveler, I want to book a tour package, so that I can secure my vacation reservation.

#### Acceptance Criteria

1. WHEN a Traveler initiates a Tour_Package booking, THE System SHALL collect travel date, number of participants, and contact information
2. WHEN booking information is submitted, THE System SHALL validate that the travel date is at least 3 days in the future
3. WHEN booking information is submitted, THE System SHALL validate that the number of participants is greater than zero and does not exceed package capacity
4. WHEN booking information is valid, THE System SHALL calculate the total price based on number of participants
5. WHEN total price is calculated, THE System SHALL display a booking summary with all details and total price
6. WHEN a Traveler confirms the booking, THE System SHALL create a Booking record with pending payment status

### Requirement 4: Pembayaran

**User Story:** As a Traveler, I want to pay for my booking, so that I can confirm my reservation.

#### Acceptance Criteria

1. WHEN a Booking is created with pending payment status, THE System SHALL redirect Traveler to payment page
2. THE System SHALL display payment methods including bank transfer, credit card, and e-wallet
3. WHEN a Traveler selects a payment method, THE System SHALL integrate with Payment_Gateway to process the transaction
4. WHEN Payment_Gateway returns successful payment status, THE System SHALL update Booking status to confirmed
5. WHEN Payment_Gateway returns failed payment status, THE System SHALL keep Booking status as pending and display error message
6. WHEN payment is successful, THE System SHALL generate an E_Ticket with unique booking reference number

### Requirement 5: Konfirmasi dan E-Ticket

**User Story:** As a Traveler, I want to receive confirmation and e-ticket, so that I have proof of my booking.

#### Acceptance Criteria

1. WHEN a Booking status is updated to confirmed, THE System SHALL send confirmation email to Traveler with E_Ticket attachment
2. THE E_Ticket SHALL contain booking reference number, travel date, package details, participant information, and total price paid
3. WHEN a Traveler accesses booking history, THE System SHALL display all Booking records associated with the Traveler account
4. WHEN a Traveler selects a confirmed Booking, THE System SHALL display the E_Ticket for download or viewing

### Requirement 6: Pembuat Tour Plan

**User Story:** As a Traveler, I want to create a custom itinerary, so that I can plan my own vacation schedule.

#### Acceptance Criteria

1. WHEN a Traveler creates a new Tour_Plan, THE System SHALL collect trip name, destination, start date, and end date
2. WHEN Tour_Plan dates are submitted, THE System SHALL validate that end date is after start date
3. WHEN a Tour_Plan is created, THE System SHALL generate daily slots from start date to end date
4. THE System SHALL allow Traveler to add activities to each daily slot
5. WHEN a Traveler adds an activity, THE System SHALL collect activity name, time, location, and optional notes
6. THE System SHALL allow Traveler to reorder activities within a daily slot
7. THE System SHALL allow Traveler to delete activities from a daily slot

### Requirement 7: Rekomendasi Aktivitas

**User Story:** As a Traveler, I want to see recommended activities, so that I can discover popular attractions and things to do.

#### Acceptance Criteria

1. WHEN a Traveler is editing a Tour_Plan, THE System SHALL display a list of recommended activities based on the destination
2. THE System SHALL display activity recommendations with photo, name, category, and estimated duration
3. WHEN a Traveler searches for activities by keyword, THE System SHALL filter recommendations matching the keyword
4. WHEN a Traveler selects a recommended activity, THE System SHALL add the activity to the selected daily slot in Tour_Plan

### Requirement 8: Simpan dan Bagikan Tour Plan

**User Story:** As a Traveler, I want to save and share my itinerary, so that I can access it later or collaborate with travel companions.

#### Acceptance Criteria

1. WHEN a Traveler saves a Tour_Plan, THE System SHALL persist the Tour_Plan with all daily activities to the Traveler account
2. WHEN a Traveler accesses saved Tour_Plan list, THE System SHALL display all Tour_Plan items with trip name, destination, and dates
3. WHEN a Traveler selects a saved Tour_Plan, THE System SHALL display the complete itinerary with all daily activities
4. WHEN a Traveler chooses to share a Tour_Plan, THE System SHALL generate a unique shareable link
5. WHEN a recipient accesses a shareable link, THE System SHALL display the Tour_Plan in read-only mode
6. WHERE the recipient is an authenticated Traveler, THE System SHALL allow copying the Tour_Plan to their own account

### Requirement 9: Katalog Transportasi

**User Story:** As a Traveler, I want to browse available transportation options, so that I can arrange travel during my vacation.

#### Acceptance Criteria

1. THE System SHALL display a list of available Transport options with vehicle type, capacity, and pricing
2. THE System SHALL categorize Transport options into car rental with driver, car rental without driver, airport transfer, and tourist bus
3. WHEN a Traveler filters by vehicle type, THE System SHALL display only Transport options matching the selected type
4. WHEN a Traveler filters by capacity, THE System SHALL display only Transport options with capacity greater than or equal to specified number
5. WHEN a Traveler selects a Transport option, THE System SHALL navigate to the booking page

### Requirement 10: Pemesanan Transportasi

**User Story:** As a Traveler, I want to book transportation, so that I can have reliable travel arrangements during my vacation.

#### Acceptance Criteria

1. WHEN a Traveler initiates a Transport booking, THE System SHALL collect pickup date, pickup time, pickup location, dropoff location, and duration
2. WHEN rental duration is submitted for car rental, THE System SHALL validate that duration is at least 1 day for daily rental or 1 hour for hourly rental
3. WHEN booking information is submitted, THE System SHALL validate that pickup date and time are at least 24 hours in the future
4. WHEN booking information is valid, THE System SHALL calculate total price based on duration and vehicle pricing
5. WHEN total price is calculated, THE System SHALL display booking summary with vehicle details, schedule, and total price
6. WHEN a Traveler confirms the booking, THE System SHALL create a Booking record with pending payment status

### Requirement 11: Integrasi Transport dengan Tour Plan

**User Story:** As a Traveler, I want to add transportation to my tour plan, so that I can have a complete travel itinerary.

#### Acceptance Criteria

1. WHEN a Traveler is viewing a Tour_Plan, THE System SHALL display an option to add Transport
2. WHEN a Traveler adds Transport to a Tour_Plan, THE System SHALL pre-fill pickup date based on the Tour_Plan start date
3. WHEN a Traveler adds Transport to a Tour_Plan, THE System SHALL pre-fill dropoff date based on the Tour_Plan end date
4. WHEN Transport booking is confirmed, THE System SHALL link the Transport Booking to the Tour_Plan
5. WHEN a Traveler views a Tour_Plan with linked Transport, THE System SHALL display the Transport details in the itinerary

### Requirement 12: Manajemen Paket Tour oleh Admin

**User Story:** As an Admin, I want to manage tour packages, so that I can keep the catalog up to date.

#### Acceptance Criteria

1. WHEN an Admin accesses the admin panel, THE System SHALL display all Tour_Package items with title, status, and published date
2. THE System SHALL allow Admin to create a new Tour_Package with complete information including photos, description, duration, price, itinerary, facilities, and capacity
3. THE System SHALL allow Admin to edit existing Tour_Package information
4. THE System SHALL allow Admin to set Tour_Package status to active or inactive
5. WHEN a Tour_Package status is inactive, THE System SHALL hide the Tour_Package from Traveler catalog
6. THE System SHALL allow Admin to delete a Tour_Package that has no confirmed Booking records

### Requirement 13: Manajemen Transportasi oleh Admin

**User Story:** As an Admin, I want to manage transportation options, so that I can provide available vehicles to travelers.

#### Acceptance Criteria

1. WHEN an Admin accesses the transport management panel, THE System SHALL display all Transport options with vehicle type, capacity, and status
2. THE System SHALL allow Admin to create a new Transport option with vehicle type, capacity, pricing model, daily rate, hourly rate, and photos
3. THE System SHALL allow Admin to edit existing Transport information
4. THE System SHALL allow Admin to set Transport availability status to available or unavailable
5. WHEN a Transport status is unavailable, THE System SHALL hide the Transport option from Traveler catalog

### Requirement 14: Manajemen Pesanan oleh Admin

**User Story:** As an Admin, I want to view and manage bookings, so that I can track and fulfill customer orders.

#### Acceptance Criteria

1. WHEN an Admin accesses the order management panel, THE System SHALL display all Booking records with booking reference, type, traveler name, date, status, and total price
2. THE System SHALL allow Admin to filter Booking records by status including pending payment, confirmed, completed, and cancelled
3. THE System SHALL allow Admin to filter Booking records by booking type including Tour_Package and Transport
4. WHEN an Admin selects a Booking, THE System SHALL display complete booking details including traveler contact information
5. THE System SHALL allow Admin to update Booking status to completed after service fulfillment
6. THE System SHALL allow Admin to cancel a Booking with cancellation reason

### Requirement 15: Autentikasi Pengguna

**User Story:** As a Traveler, I want to create an account and log in, so that I can save my bookings and tour plans.

#### Acceptance Criteria

1. WHEN a new Traveler registers, THE System SHALL collect email address, password, full name, and phone number
2. WHEN registration information is submitted, THE System SHALL validate that the email address is unique and in valid format
3. WHEN registration information is submitted, THE System SHALL validate that the password is at least 8 characters long
4. WHEN registration information is valid, THE System SHALL create a Traveler account and send verification email
5. WHEN a Traveler clicks the verification link, THE System SHALL activate the account
6. WHEN a Traveler logs in with email and password, THE System SHALL validate credentials and create an authenticated session
7. WHEN login credentials are invalid, THE System SHALL display an error message and not create a session

### Requirement 16: Manajemen Rekomendasi Aktivitas oleh Admin

**User Story:** As an Admin, I want to manage activity recommendations, so that travelers can discover popular attractions.

#### Acceptance Criteria

1. WHEN an Admin accesses the activity management panel, THE System SHALL display all activity recommendations with name, destination, category, and status
2. THE System SHALL allow Admin to create a new activity recommendation with name, description, destination, category, estimated duration, and photos
3. THE System SHALL allow Admin to edit existing activity information
4. THE System SHALL allow Admin to delete an activity recommendation
5. THE System SHALL categorize activities into types including attraction, restaurant, shopping, outdoor activity, and cultural experience
