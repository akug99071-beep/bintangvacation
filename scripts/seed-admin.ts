import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function seedAdmin() {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
        console.error('❌ Error: ADMIN_EMAIL and ADMIN_PASSWORD environment variables are required');
        console.error('Please set these variables before running this script:');
        console.error('  ADMIN_EMAIL=your-admin@email.com');
        console.error('  ADMIN_PASSWORD=your-secure-password');
        process.exit(1);
    }

    console.log(`🔐 Creating/updating admin user: ${adminEmail}`);

    try {
        const passwordHash = await bcrypt.hash(adminPassword, 10);

        const admin = await prisma.user.upsert({
            where: { email: adminEmail },
            update: {
                passwordHash,
                role: 'admin',
                isVerified: true,
            },
            create: {
                email: adminEmail,
                passwordHash,
                fullName: 'Admin User',
                phone: '+62000000000',
                role: 'admin',
                isVerified: true,
            },
        });

        console.log('✅ Admin user created/updated successfully');
        console.log(`   Email: ${admin.email}`);
        console.log(`   Role: ${admin.role}`);
        console.log(`   ID: ${admin.id}`);
    } catch (error) {
        console.error('❌ Failed to create admin user:', error);
        process.exit(1);
    }
}

seedAdmin()
    .catch((e) => {
        console.error('❌ Seed admin failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
