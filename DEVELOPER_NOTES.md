# Developer Notes

Catatan penting untuk developer yang akan bekerja dengan codebase ini.

---

## 🏗️ Architecture Overview

### Design Pattern
- **MVC-like Pattern**: Routes → Controllers → Services → Database
- **Separation of Concerns**: Setiap layer punya tanggung jawab sendiri
- **Dependency Injection**: Services diinject ke controllers

### Layer Responsibilities

**1. Routes (`src/routes/*.routes.ts`)**
- Define HTTP endpoints
- Apply middleware (auth, validation)
- Route requests to controllers

**2. Controllers (`src/controllers/*.controller.ts`)**
- Handle HTTP request/response
- Call services
- Handle errors dengan try-catch
- **Jangan taruh business logic di sini!**

**3. Services (`src/services/*.service.ts`)**
- Business logic
- Database operations via Prisma
- Complex calculations
- **Ini tempat logika utama!**

**4. Validators (`src/validators/*.validator.ts`)**
- Zod schemas untuk input validation
- Request body/query validation
- Type inference dari schema

**5. Middleware (`src/middleware/*.ts`)**
- Authentication (`auth.middleware.ts`)
- Error handling (`errorHandler.ts`)
- Rate limiting (`rateLimiter.ts`)
- Validation (`validator.middleware.ts`)

---

## 🔐 Authentication Flow

```
1. User registers → POST /api/auth/register
   - Password di-hash dengan bcrypt (12 rounds)
   - Verification token generated
   - Email dikirim (future: implement email service)

2. User verifies email → POST /api/auth/verify-email
   - Token di-verify
   - User.isVerified = true

3. User login → POST /api/auth/login
   - Password verified
   - Generate access token (8h expiry)
   - Generate refresh token (7d expiry)
   - Return both tokens

4. Access protected routes:
   - Add header: Authorization: Bearer <access_token>
   - Middleware `authenticate` akan verify token
   - req.user akan berisi user data
```

---

## 📦 Database Schema Highlights

### User Model
```typescript
{
  id: UUID (PK)
  email: Unique
  passwordHash: bcrypt hash
  role: UserRole (traveler | admin)
  isVerified: boolean
  verificationToken: nullable
}
```

### Key Relations
- User → TourPlans (1:N)
- User → Bookings (1:N)
- TourPackage → Bookings (1:N)
- TourPlan → TourPlanDays → TourPlanActivities (1:N:N)
- Transport → Bookings (1:N)
- Booking → PaymentTransactions (1:N)
- Booking → ETicket (1:1)

---

## 🛠️ Common Tasks

### Add New Endpoint

```typescript
// 1. Create validator (src/validators/feature.validator.ts)
export const createFeatureSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().optional(),
});

// 2. Create service (src/services/feature.service.ts)
class FeatureService {
  async create(data: CreateFeatureInput) {
    return await prisma.feature.create({ data });
  }
}

// 3. Create controller (src/controllers/feature.controller.ts)
class FeatureController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await featureService.create(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
}

// 4. Create route (src/routes/feature.routes.ts)
router.post('/', 
  authenticate, // if protected
  validateBody(createFeatureSchema),
  featureController.create
);

// 5. Register in app.ts
app.use('/api/features', featureRoutes);
```

### Add New Model

```prisma
// 1. Edit prisma/schema.prisma
model NewModel {
  id        String   @id @default(uuid())
  name      String   @db.VarChar(100)
  createdAt DateTime @default(now())
  
  @@map("new_models")
}

// 2. Push schema
npm run db:push

// 3. Generate client
npm run prisma:generate
```

### Add New Middleware

```typescript
// src/middleware/custom.middleware.ts
export const customMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Your logic here
  next();
};

// Use in routes
router.get('/', customMiddleware, controller.method);
```

---

## 🧪 Testing Strategy

### Manual Testing (Current)
- Use HTTP files in `tests/` folder
- Install "REST Client" VS Code extension
- Click "Send Request" untuk test endpoints

### Future: Automated Testing
```typescript
// tests/unit/services/auth.service.test.ts
describe('AuthService', () => {
  it('should register user', async () => {
    // Test implementation
  });
});
```

---

## 🚨 Error Handling

### Custom Errors
```typescript
// Available custom errors:
throw new ValidationError('Invalid input');
throw new UnauthorizedError('Invalid token');
throw new ForbiddenError('Access denied');
throw new NotFoundError('Resource not found');
throw new ConflictError('Already exists');
throw new BadRequestError('Bad request');
```

### Error Response Format
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

---

## 🔄 Request/Response Flow

```
Request
  ↓
Route (with middleware)
  ↓
Validation Middleware (Zod)
  ↓
Auth Middleware (if protected)
  ↓
Controller
  ↓
Service (business logic)
  ↓
Prisma (database)
  ↓
Service (transform data)
  ↓
Controller (format response)
  ↓
Response
```

---

## 📝 Code Conventions

### Naming Conventions
- **Files**: kebab-case (e.g., `auth.controller.ts`)
- **Classes**: PascalCase (e.g., `AuthController`)
- **Functions**: camelCase (e.g., `getUserById`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `SALT_ROUNDS`)
- **Interfaces**: PascalCase with prefix I (e.g., `IUser`)

### File Structure
```typescript
// 1. Imports
import { ... } from '...';

// 2. Types/Interfaces
interface MyInterface { ... }

// 3. Constants
const CONSTANT = ...;

// 4. Class/Functions
class MyClass { ... }

// 5. Export
export default new MyClass();
```

### Comments
```typescript
/**
 * Function description
 * @param param1 - Description
 * @returns Description
 */
async function myFunction(param1: string): Promise<Result> {
  // Implementation
}
```

---

## 🔍 Debugging Tips

### Debug Database Queries
```typescript
// Add to prisma client
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});
```

### Debug JWT Token
```typescript
// Decode token manually
const decoded = jwt.decode(token);
console.log(decoded);
```

### Debug Middleware
```typescript
export const debugMiddleware = (req: Request, res: Response, next: NextFunction) => {
  console.log('Method:', req.method);
  console.log('Path:', req.path);
  console.log('Body:', req.body);
  console.log('User:', req.user);
  next();
};
```

---

## 🎯 Performance Tips

### Database Queries
```typescript
// ❌ Bad: N+1 queries
const users = await prisma.user.findMany();
for (const user of users) {
  user.posts = await prisma.post.findMany({ where: { userId: user.id } });
}

// ✅ Good: Use include
const users = await prisma.user.findMany({
  include: { posts: true }
});
```

### Pagination
```typescript
// Always paginate lists
const page = Number(req.query.page) || 1;
const limit = Number(req.query.limit) || 20;
const skip = (page - 1) * limit;

const data = await prisma.model.findMany({
  skip,
  take: limit,
});
```

### Caching (Redis)
```typescript
// Cache expensive queries
const cacheKey = `tour-packages:list:${page}`;
const cached = await redis.get(cacheKey);

if (cached) {
  return JSON.parse(cached);
}

const data = await prisma.tourPackage.findMany();
await redis.setex(cacheKey, 300, JSON.stringify(data)); // 5 min cache
return data;
```

---

## 🔐 Security Checklist

- ✅ Never log sensitive data (passwords, tokens)
- ✅ Always hash passwords before storing
- ✅ Validate all user input (use Zod validators)
- ✅ Use parameterized queries (Prisma handles this)
- ✅ Set proper CORS configuration
- ✅ Rate limit API endpoints
- ✅ Use HTTPS in production
- ✅ Sanitize error messages (don't expose internals)
- ✅ Implement proper access control
- ✅ Verify JWT tokens on protected routes

---

## 🚀 Deployment Checklist

### Before Deploy
- [ ] Update environment variables
- [ ] Set strong JWT secrets
- [ ] Configure PostgreSQL credentials
- [ ] Set Redis password
- [ ] Enable Prisma query logging
- [ ] Set up monitoring (Sentry)
- [ ] Configure CORS whitelist
- [ ] Set up SSL/TLS
- [ ] Run database migrations
- [ ] Test all endpoints
- [ ] Load test critical endpoints
- [ ] Set up backups

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://...
JWT_SECRET=<strong-random-string>
JWT_REFRESH_SECRET=<strong-random-string>
REDIS_URL=redis://...
REDIS_PASSWORD=<strong-password>
CORS_ORIGIN=https://yourdomain.com
SENTRY_DSN=https://...
```

---

## 📚 Useful Resources

- **Prisma Docs:** https://www.prisma.io/docs
- **Express Best Practices:** https://expressjs.com/en/advanced/best-practice-security.html
- **TypeScript Handbook:** https://www.typescriptlang.org/docs/handbook/
- **Zod Documentation:** https://zod.dev/
- **JWT Best Practices:** https://tools.ietf.org/html/rfc8725

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/feature-name`
2. Write code following conventions above
3. Test manually using HTTP files
4. Commit with clear message: `feat: add feature description`
5. Push and create PR

---

## 💡 Tips & Tricks

### Quick Database Reset
```powershell
npx prisma migrate reset --skip-seed
npm run db:push
```

### Generate TS Types from Zod
```typescript
export type CreateUserInput = z.infer<typeof createUserSchema>;
```

### Prisma Studio Shortcut
```powershell
npm run prisma:studio
# Opens at http://localhost:5555
```

### VS Code Snippets
Create `.vscode/snippets.code-snippets`:
```json
{
  "Express Controller": {
    "prefix": "ctrl",
    "body": [
      "async ${1:methodName}(req: Request, res: Response, next: NextFunction) {",
      "  try {",
      "    ${2:// logic}",
      "    res.json({ success: true, data: result });",
      "  } catch (error) {",
      "    next(error);",
      "  }",
      "}"
    ]
  }
}
```

---

**Happy Coding! 🎉**

Remember: Clean code is better than clever code!
