import app from './app';
import { env } from './config/env';
import prisma from './config/database';
import { connectRedis } from './config/redis';
import logger from './utils/logger';

const PORT = env.PORT;

async function startServer() {
    try {
        // Connect to database
        await prisma.$connect();
        logger.info('✓ Connected to PostgreSQL database');

        // Connect to Redis
        await connectRedis();
        logger.info('✓ Connected to Redis cache');

        // Start server
        app.listen(PORT, () => {
            logger.info(`✓ Server running on port ${PORT}`);
            logger.info(`✓ Environment: ${env.NODE_ENV}`);
            logger.info(`✓ Health check: http://localhost:${PORT}/health`);
        });
    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
    logger.info('SIGTERM received, shutting down gracefully...');
    await prisma.$disconnect();
    process.exit(0);
});

process.on('SIGINT', async () => {
    logger.info('SIGINT received, shutting down gracefully...');
    await prisma.$disconnect();
    process.exit(0);
});

// Start the server
startServer();
