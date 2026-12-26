import dotenv from 'dotenv';

dotenv.config();

export const env = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: parseInt(process.env.PORT || '3000', 10),
    APP_URL: process.env.APP_URL || 'http://localhost:3000',
    ADMIN_URL: process.env.ADMIN_URL || 'http://localhost:3000/admin',

    // Database
    DATABASE_URL: process.env.DATABASE_URL!,

    // Redis
    REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
    REDIS_PASSWORD: process.env.REDIS_PASSWORD,

    // JWT
    JWT_SECRET: process.env.JWT_SECRET!,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET!,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '8h',
    JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '7d',

    // OpenAI
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,

    // External Services
    PAYMENT_GATEWAY_URL: process.env.PAYMENT_GATEWAY_URL,
    PAYMENT_GATEWAY_KEY: process.env.PAYMENT_GATEWAY_KEY,
    EMAIL_SERVICE_KEY: process.env.EMAIL_SERVICE_KEY,
    EMAIL_FROM: process.env.EMAIL_FROM || 'noreply@bintangvacation.com',
    FILE_STORAGE_BUCKET: process.env.FILE_STORAGE_BUCKET,
    FILE_STORAGE_REGION: process.env.FILE_STORAGE_REGION || 'ap-southeast-1',

    // Monitoring
    SENTRY_DSN: process.env.SENTRY_DSN,
};

// Validate required environment variables
const requiredEnvVars = [
    'DATABASE_URL',
    'JWT_SECRET',
    'JWT_REFRESH_SECRET',
];

for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
        throw new Error(`Missing required environment variable: ${envVar}`);
    }
}
