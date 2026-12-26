# 🌟 Bintang Vacation API

> Platform digital untuk perencanaan dan pemesanan liburan - Backend REST API

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.7-brightgreen.svg)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](../LICENSE)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Documentation](#-documentation)
- [API Endpoints](#-api-endpoints)
- [Project Status](#-project-status)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Core Features
- 🎫 **Tour Package Management** - Browse, search, and book tour packages
- 📅 **Custom Tour Planning** - Create personalized day-by-day itineraries
- 🚗 **Transportation Booking** - Book vehicles with flexible pricing models
- 💳 **Payment Integration** - Ready for payment gateway integration
- 📧 **Email Notifications** - E-ticket generation and email system ready
- 🎯 **Activity Recommendations** - Discover activities at destinations

### Technical Features
- 🔐 **JWT Authentication** - Secure user authentication with refresh tokens
- 👥 **Role-Based Access Control** - Admin and traveler roles
- ✅ **Input Validation** - Comprehensive validation using Zod
- 📊 **Database ORM** - Type-safe database queries with Prisma
- 🚀 **Redis Caching** - Ready for caching implementation
- 🛡️ **Security** - Rate limiting, CORS, Helmet security headers
- 📝 **Logging** - Winston logger for debugging and monitoring

---

## 🛠️ Tech Stack

**Runtime & Language:**
- Node.js 18+
- TypeScript 5.3

**Framework & Libraries:**
- Express.js (Web framework)
- Prisma (ORM)
- Redis (Cache)
- Zod (Validation)
- JWT (Authentication)
- bcrypt (Password hashing)
- Winston (Logging)

**Database:**
- PostgreSQL 15+

**DevOps:**
- tsx (TypeScript execution)
- ESLint (Linting)
- Prettier (Formatting)

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- PostgreSQL 15+
- Redis 6+
- npm or yarn

### Installation

```bash
# 1. Clone repository
git clone <repository-url>
cd bintang-vacation-api

# 2. Install dependencies
npm install

# 3. Setup environment
cp .env.example .env
# Edit .env with your configuration

# 4. Setup database
npm run setup:db

# 5. Start development server
npm run dev
```

**Server will be running at:** http://localhost:3000

**Health check:** http://localhost:3000/health

### Windows Quick Start

```powershell
# Check services
npm run check

# Setup database
npm run setup:db

# Run application
npm run dev
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [START_HERE.md](../START_HERE.md) | ⭐ Quick start guide (5 minutes) |
| [SETUP_WINDOWS.md](../SETUP_WINDOWS.md) | 💻 Windows installation guide |
| [QUICK_REFERENCE.md](../QUICK_REFERENCE.md) | 📖 Command reference |
| [DEVELOPER_NOTES.md](../DEVELOPER_NOTES.md) | 👨‍💻 Developer guide |
| [ARCHITECTURE.md](../docs/ARCHITECTURE.md) | 🏗️ System architecture |
| [PROJECT_STATUS.md](../PROJECT_STATUS.md) | 📊 Project status |

---

## 🌐 API Endpoints

### Authentication
```
POST   /api/auth/register        # Register new user
POST   /api/auth/login           # User login
POST   /api/auth/verify-email    # Verify email address
POST   /api/auth/refresh-token   # Refresh access token
```

### Tour Packages
```
GET    /api/tour-packages        # List tour packages
GET    /api/tour-packages/:id    # Get package details
POST   /api/tour-packages/:id/book  # Book a package
```

### Tour Plans
```
GET    /api/tour-plans           # List user's tour plans
POST   /api/tour-plans           # Create new tour plan
GET    /api/tour-plans/:id       # Get tour plan details
PUT    /api/tour-plans/:id       # Update tour plan
DELETE /api/tour-plans/:id       # Delete tour plan
GET    /api/tour-plans/shared/:link  # View shared plan
```

### Transportation
```
GET    /api/transports           # List available transports
GET    /api/transports/:id       # Get transport details
POST   /api/transports/available # Check availability
POST   /api/transports/:id/book  # Book transport
```

### Bookings
```
GET    /api/bookings             # List user's bookings
GET    /api/bookings/:id         # Get booking details
POST   /api/bookings/:id/pay     # Initiate payment
```

### Activity Recommendations
```
GET    /api/activities           # List activities
GET    /api/activities/:id       # Get activity details
GET    /api/activities/search    # Search activities
```

**Full API Documentation:** See [README.md](../README.md)

---

## 📊 Project Status

**Version:** 1.0.0-dev  
**Status:** ✅ **Ready to Run**

### Completed
- ✅ Full REST API implementation
- ✅ Database schema & migrations
- ✅ Authentication system
- ✅ Booking system
- ✅ Payment integration ready
- ✅ Comprehensive documentation
- ✅ Helper scripts

### In Progress
- 🔄 Email service integration
- 🔄 Payment gateway integration
- 🔄 File upload service

### Planned
- 📋 Unit & integration tests
- 📋 Admin dashboard
- 📋 API documentation (Swagger)
- 📋 Deployment setup
- 📋 CI/CD pipeline

**Detailed Status:** See [PROJECT_STATUS.md](../PROJECT_STATUS.md)

---

## 🧪 Testing

### Manual Testing
Use HTTP files in `tests/` folder with REST Client extension:

```
tests/
├── auth.http           # Authentication tests
├── tour-packages.http  # Tour package tests
├── bookings.http       # Booking tests
└── ...
```

### Automated Testing (Future)
```bash
npm test                # Run all tests
npm run test:unit       # Run unit tests
npm run test:integration # Run integration tests
npm run test:e2e        # Run e2e tests
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

**Please read [DEVELOPER_NOTES.md](../DEVELOPER_NOTES.md) for coding conventions.**

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

---

## 🙏 Acknowledgments

- Express.js team for the awesome framework
- Prisma team for the amazing ORM
- All contributors and supporters

---

## 📞 Support

- **Documentation:** Check [docs/INDEX.md](../docs/INDEX.md)
- **Issues:** Open an issue on GitHub
- **Email:** support@bintangvacation.com (future)

---

## 🗺️ Roadmap

### Q1 2024
- [ ] Complete email integration
- [ ] Payment gateway integration
- [ ] Admin dashboard MVP
- [ ] Deploy to staging

### Q2 2024
- [ ] Mobile app API enhancements
- [ ] Advanced search & filters
- [ ] Recommendation engine
- [ ] Performance optimization

### Q3 2024
- [ ] Multi-language support
- [ ] Multi-currency support
- [ ] Advanced analytics
- [ ] Third-party integrations

---

**Made with ❤️ by Bintang Vacation Team**

---

## Quick Links

- [🚀 Quick Start](../START_HERE.md)
- [💻 Windows Setup](../SETUP_WINDOWS.md)
- [📖 API Reference](../README.md)
- [🏗️ Architecture](../docs/ARCHITECTURE.md)
- [👨‍💻 Developer Guide](../DEVELOPER_NOTES.md)
