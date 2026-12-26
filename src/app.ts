import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { apiLimiter } from './middleware/rateLimiter';
import healthRoutes from './routes/health.routes';
import authRoutes from './routes/auth.routes';
import tourPackageRoutes from './routes/tour-package.routes';
import bookingRoutes from './routes/booking.routes';
import webhookRoutes from './routes/webhook.routes';
import tourPlanRoutes from './routes/tour-plan.routes';
import transportRoutes from './routes/transport.routes';
import activityRoutes from './routes/activity.routes';
import blogRoutes from './routes/blog.routes';

const app: Application = express();

// Security middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
app.use('/api/', apiLimiter);

// Health check routes (no rate limit)
app.use('/health', healthRoutes);

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/tour-packages', tourPackageRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/tour-plans', tourPlanRoutes);
app.use('/api/transports', transportRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/webhooks', webhookRoutes);

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

export default app;
