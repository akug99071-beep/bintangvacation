import { PrismaClient, PackageStatus, FacilityType, VehicleType, PricingModel, TransportStatus, ActivityCategory, ActivityStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // Create sample tour packages
    const baliPackage = await prisma.tourPackage.create({
        data: {
            title: 'Bali Paradise 5 Days 4 Nights',
            description:
                'Explore the beauty of Bali with this amazing package. Visit Ubud, Tanah Lot, Uluwatu, and more. Includes accommodation, meals, and guided tours.',
            destination: 'Bali',
            durationDays: 5,
            price: 3500000,
            capacity: 20,
            status: PackageStatus.active,
            publishedAt: new Date(),
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
                        displayOrder: 0,
                    },
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1559628376-f3fe5f782a2e',
                        displayOrder: 1,
                    },
                ],
            },
            facilities: {
                create: [
                    {
                        facilityType: FacilityType.hotel,
                        description: '4-star hotel accommodation',
                    },
                    {
                        facilityType: FacilityType.meal,
                        description: 'Daily breakfast and dinner',
                    },
                    {
                        facilityType: FacilityType.tour_guide,
                        description: 'Professional English-speaking guide',
                    },
                    {
                        facilityType: FacilityType.attraction_ticket,
                        description: 'All entrance tickets included',
                    },
                ],
            },
        },
    });

    const jakartaPackage = await prisma.tourPackage.create({
        data: {
            title: 'Jakarta City Tour 3 Days 2 Nights',
            description:
                'Discover the capital city of Indonesia. Visit Monas, Kota Tua, and modern shopping malls. Perfect for business travelers and families.',
            destination: 'Jakarta',
            durationDays: 3,
            price: 1500000,
            capacity: 30,
            status: PackageStatus.active,
            publishedAt: new Date(),
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1555899434-94d1506969f3',
                        displayOrder: 0,
                    },
                ],
            },
            facilities: {
                create: [
                    {
                        facilityType: FacilityType.hotel,
                        description: '3-star hotel in city center',
                    },
                    {
                        facilityType: FacilityType.meal,
                        description: 'Daily breakfast',
                    },
                    {
                        facilityType: FacilityType.tour_guide,
                        description: 'Local guide',
                    },
                ],
            },
        },
    });

    const yogyaPackage = await prisma.tourPackage.create({
        data: {
            title: 'Yogyakarta Cultural Heritage 4 Days 3 Nights',
            description:
                'Immerse yourself in Javanese culture. Visit Borobudur, Prambanan, and the Sultan Palace. Includes batik workshop and traditional dance show.',
            destination: 'Yogyakarta',
            durationDays: 4,
            price: 2500000,
            capacity: 25,
            status: PackageStatus.active,
            publishedAt: new Date(),
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07',
                        displayOrder: 0,
                    },
                ],
            },
            facilities: {
                create: [
                    {
                        facilityType: FacilityType.hotel,
                        description: 'Traditional Javanese-style hotel',
                    },
                    {
                        facilityType: FacilityType.meal,
                        description: 'All meals included',
                    },
                    {
                        facilityType: FacilityType.tour_guide,
                        description: 'Cultural expert guide',
                    },
                    {
                        facilityType: FacilityType.attraction_ticket,
                        description: 'Temple entrance tickets',
                    },
                    {
                        facilityType: FacilityType.other,
                        description: 'Batik workshop and dance show tickets',
                    },
                ],
            },
        },
    });

    const rajaAmpatPackage = await prisma.tourPackage.create({
        data: {
            title: 'Raja Ampat Diving Adventure 7 Days 6 Nights',
            description:
                'Ultimate diving experience in the heart of Coral Triangle. Crystal clear waters, diverse marine life, and pristine beaches.',
            destination: 'Raja Ampat',
            durationDays: 7,
            price: 15000000,
            capacity: 12,
            status: PackageStatus.active,
            publishedAt: new Date(),
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
                        displayOrder: 0,
                    },
                ],
            },
            facilities: {
                create: [
                    {
                        facilityType: FacilityType.hotel,
                        description: 'Beachfront resort',
                    },
                    {
                        facilityType: FacilityType.meal,
                        description: 'All meals and snacks',
                    },
                    {
                        facilityType: FacilityType.tour_guide,
                        description: 'PADI certified dive master',
                    },
                    {
                        facilityType: FacilityType.other,
                        description: 'Diving equipment and boat transfers',
                    },
                    {
                        facilityType: FacilityType.insurance,
                        description: 'Diving insurance included',
                    },
                ],
            },
        },
    });

    console.log('✅ Created tour packages:');
    console.log(`  - ${baliPackage.title}`);
    console.log(`  - ${jakartaPackage.title}`);
    console.log(`  - ${yogyaPackage.title}`);
    console.log(`  - ${rajaAmpatPackage.title}`);

    // Create sample transports
    const toyotaAvanza = await prisma.transport.create({
        data: {
            vehicleType: VehicleType.car_with_driver,
            capacity: 7,
            pricingModel: PricingModel.daily,
            dailyRate: 500000,
            status: TransportStatus.available,
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2',
                        displayOrder: 0,
                    },
                ],
            },
        },
    });

    const toyotaInnova = await prisma.transport.create({
        data: {
            vehicleType: VehicleType.car_with_driver,
            capacity: 6,
            pricingModel: PricingModel.daily,
            dailyRate: 600000,
            status: TransportStatus.available,
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888',
                        displayOrder: 0,
                    },
                ],
            },
        },
    });

    const hondaCRV = await prisma.transport.create({
        data: {
            vehicleType: VehicleType.car_without_driver,
            capacity: 5,
            pricingModel: PricingModel.daily,
            dailyRate: 400000,
            status: TransportStatus.available,
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf',
                        displayOrder: 0,
                    },
                ],
            },
        },
    });

    const airportTransfer = await prisma.transport.create({
        data: {
            vehicleType: VehicleType.airport_transfer,
            capacity: 4,
            pricingModel: PricingModel.fixed,
            dailyRate: 250000,
            status: TransportStatus.available,
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d',
                        displayOrder: 0,
                    },
                ],
            },
        },
    });

    const touristBus = await prisma.transport.create({
        data: {
            vehicleType: VehicleType.tourist_bus,
            capacity: 25,
            pricingModel: PricingModel.daily,
            dailyRate: 1500000,
            status: TransportStatus.available,
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957',
                        displayOrder: 0,
                    },
                ],
            },
        },
    });

    const luxuryCar = await prisma.transport.create({
        data: {
            vehicleType: VehicleType.car_with_driver,
            capacity: 4,
            pricingModel: PricingModel.hourly,
            hourlyRate: 150000,
            status: TransportStatus.available,
            photos: {
                create: [
                    {
                        photoUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e',
                        displayOrder: 0,
                    },
                ],
            },
        },
    });

    console.log('\n✅ Created transport options:');
    console.log(`  - Toyota Avanza (7 seats, with driver, Rp 500k/day)`);
    console.log(`  - Toyota Innova (6 seats, with driver, Rp 600k/day)`);
    console.log(`  - Honda CR-V (5 seats, self-drive, Rp 400k/day)`);
    console.log(`  - Airport Transfer (4 seats, fixed price, Rp 250k)`);
    console.log(`  - Tourist Bus (25 seats, with driver, Rp 1.5M/day)`);
    console.log(`  - Luxury Car (4 seats, with driver, Rp 150k/hour)`);

    // Create sample activity recommendations

    // Bali Activities
    await prisma.activityRecommendation.createMany({
        data: [
            {
                name: 'Tanah Lot Temple Sunset',
                description: 'Visit the iconic sea temple and enjoy breathtaking sunset views. One of Bali\'s most photographed temples.',
                destination: 'Bali',
                category: ActivityCategory.attraction,
                durationMinutes: 120,
                status: ActivityStatus.active,
            },
            {
                name: 'Ubud Monkey Forest',
                description: 'Explore the sacred sanctuary home to hundreds of playful monkeys. Beautiful forest setting with ancient temples.',
                destination: 'Bali',
                category: ActivityCategory.attraction,
                durationMinutes: 90,
                status: ActivityStatus.active,
            },
            {
                name: 'Tegalalang Rice Terraces',
                description: 'Walk through stunning rice paddies with iconic swing photo opportunities. Experience traditional Balinese agriculture.',
                destination: 'Bali',
                category: ActivityCategory.outdoor_activity,
                durationMinutes: 120,
                status: ActivityStatus.active,
            },
            {
                name: 'Babi Guling Dinner at Warung',
                description: 'Taste authentic Balinese roasted pork at a traditional local restaurant. A must-try culinary experience.',
                destination: 'Bali',
                category: ActivityCategory.restaurant,
                durationMinutes: 90,
                status: ActivityStatus.active,
            },
            {
                name: 'Seminyak Beach Surfing',
                description: 'Learn to surf or enjoy the waves at one of Bali\'s most popular beaches. Equipment rental available.',
                destination: 'Bali',
                category: ActivityCategory.outdoor_activity,
                durationMinutes: 180,
                status: ActivityStatus.active,
            },
            {
                name: 'Ubud Art Market Shopping',
                description: 'Browse handmade crafts, textiles, and souvenirs. Practice your bargaining skills at this bustling market.',
                destination: 'Bali',
                category: ActivityCategory.shopping,
                durationMinutes: 120,
                status: ActivityStatus.active,
            },
            {
                name: 'Traditional Balinese Dance Show',
                description: 'Watch mesmerizing Kecak or Legong dance performances. Cultural show with traditional music and costumes.',
                destination: 'Bali',
                category: ActivityCategory.cultural_experience,
                durationMinutes: 90,
                status: ActivityStatus.active,
            },
        ],
    });

    // Jakarta Activities
    await prisma.activityRecommendation.createMany({
        data: [
            {
                name: 'National Monument (Monas)',
                description: 'Visit Jakarta\'s iconic landmark and enjoy panoramic city views from the top. Learn about Indonesian independence.',
                destination: 'Jakarta',
                category: ActivityCategory.attraction,
                durationMinutes: 120,
                status: ActivityStatus.active,
            },
            {
                name: 'Kota Tua Old Town Walk',
                description: 'Explore Dutch colonial architecture and historic buildings. Visit museums and rent colorful bicycles.',
                destination: 'Jakarta',
                category: ActivityCategory.cultural_experience,
                durationMinutes: 180,
                status: ActivityStatus.active,
            },
            {
                name: 'Grand Indonesia Shopping',
                description: 'Shop at one of Southeast Asia\'s largest malls. International and local brands, dining, and entertainment.',
                destination: 'Jakarta',
                category: ActivityCategory.shopping,
                durationMinutes: 240,
                status: ActivityStatus.active,
            },
            {
                name: 'Sate Ayam at Senayan',
                description: 'Enjoy delicious Indonesian chicken satay at a famous restaurant. Authentic flavors and local atmosphere.',
                destination: 'Jakarta',
                category: ActivityCategory.restaurant,
                durationMinutes: 90,
                status: ActivityStatus.active,
            },
        ],
    });

    // Yogyakarta Activities
    await prisma.activityRecommendation.createMany({
        data: [
            {
                name: 'Borobudur Temple Sunrise',
                description: 'Experience magical sunrise at the world\'s largest Buddhist temple. UNESCO World Heritage site.',
                destination: 'Yogyakarta',
                category: ActivityCategory.attraction,
                durationMinutes: 180,
                status: ActivityStatus.active,
            },
            {
                name: 'Prambanan Temple Complex',
                description: 'Explore stunning Hindu temple complex with intricate stone carvings. Beautiful at sunset.',
                destination: 'Yogyakarta',
                category: ActivityCategory.attraction,
                durationMinutes: 150,
                status: ActivityStatus.active,
            },
            {
                name: 'Batik Making Workshop',
                description: 'Learn traditional batik painting techniques. Create your own batik souvenir to take home.',
                destination: 'Yogyakarta',
                category: ActivityCategory.cultural_experience,
                durationMinutes: 180,
                status: ActivityStatus.active,
            },
            {
                name: 'Malioboro Street Shopping',
                description: 'Shop for handicrafts, batik, and souvenirs on Yogya\'s famous street. Bargain for the best prices.',
                destination: 'Yogyakarta',
                category: ActivityCategory.shopping,
                durationMinutes: 150,
                status: ActivityStatus.active,
            },
            {
                name: 'Gudeg Yu Djum Dinner',
                description: 'Taste Yogyakarta\'s signature sweet jackfruit curry. Traditional Javanese flavors.',
                destination: 'Yogyakarta',
                category: ActivityCategory.restaurant,
                durationMinutes: 75,
                status: ActivityStatus.active,
            },
        ],
    });

    // Raja Ampat Activities
    await prisma.activityRecommendation.createMany({
        data: [
            {
                name: 'Scuba Diving at Manta Point',
                description: 'Dive with majestic manta rays in crystal clear waters. World-class dive site.',
                destination: 'Raja Ampat',
                category: ActivityCategory.outdoor_activity,
                durationMinutes: 240,
                status: ActivityStatus.active,
            },
            {
                name: 'Snorkeling at Pianemo',
                description: 'Snorkel in pristine coral gardens with incredible marine biodiversity. Iconic karst island views.',
                destination: 'Raja Ampat',
                category: ActivityCategory.outdoor_activity,
                durationMinutes: 180,
                status: ActivityStatus.active,
            },
            {
                name: 'Piaynemo Viewpoint Hike',
                description: 'Hike to stunning viewpoint overlooking turquoise lagoons and limestone islands. Instagram-famous spot.',
                destination: 'Raja Ampat',
                category: ActivityCategory.outdoor_activity,
                durationMinutes: 120,
                status: ActivityStatus.active,
            },
            {
                name: 'Fresh Seafood BBQ on Beach',
                description: 'Enjoy grilled fish and lobster on a pristine white sand beach. Catch of the day prepared fresh.',
                destination: 'Raja Ampat',
                category: ActivityCategory.restaurant,
                durationMinutes: 120,
                status: ActivityStatus.active,
            },
        ],
    });

    const activityCount = await prisma.activityRecommendation.count();
    console.log(`\n✅ Created ${activityCount} activity recommendations`);
    console.log(`  - Bali: 7 activities`);
    console.log(`  - Jakarta: 4 activities`);
    console.log(`  - Yogyakarta: 5 activities`);
    console.log(`  - Raja Ampat: 4 activities`);

    // Create users with bcrypt
    const bcrypt = await import('bcryptjs');
    const adminPasswordHash = await bcrypt.hash('admin123', 10);

    const adminUser = await prisma.user.create({
        data: {
            email: 'admin@bintangvacation.com',
            passwordHash: adminPasswordHash,
            fullName: 'Admin Bintang Vacation',
            phone: '081234567890',
            role: 'admin',
            isVerified: true,
        },
    });

    const testUser = await prisma.user.create({
        data: {
            email: 'user@example.com',
            passwordHash: await bcrypt.hash('user123', 10),
            fullName: 'Test User',
            phone: '081987654321',
            role: 'traveler',
            isVerified: true,
        },
    });

    console.log('\n✅ Created users:');
    console.log(`  - Admin: admin@bintangvacation.com (password: admin123)`);
    console.log(`  - User: user@example.com (password: user123)`);

    console.log('\n🌱 Seeding completed!');
}
main()
    .catch((e) => {
        console.error('? Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });


