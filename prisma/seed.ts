import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting database seed...')

    // Create Sales Profile
    const salesProfile = await prisma.salesProfile.upsert({
        where: { id: 1 },
        update: {},
        create: {
            id: 1,
            name: 'John Doe',
            whatsapp: '+6281234567890',
            photoUrl: 'https://i.pravatar.cc/300?img=12',
            position: 'Senior Sales Consultant',
            whatsappMessage: 'Halo! Saya tertarik dengan {model} seharga {harga}. Bisa minta info lebih detail dan simulasi kredit?'
        }
    })
    console.log('✅ Sales Profile created:', salesProfile.name)

    // Create sample cars
    const carData = [
        {
            modelName: 'Toyota Fortuner 2024',
            category: 'SUV',
            price: 'Rp 550.000.000',
            images: [
                'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200',
                'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200',
                'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200'
            ],
            videoUrl: 'dQw4w9WgXcQ',
            specs: JSON.stringify({
                engine: '2.7L V6',
                transmission: 'Automatic',
                fuelType: 'Gasoline',
                seatingCapacity: 7,
                drivetrain: '4WD',
                horsepower: '280 HP',
                torque: '350 Nm',
                features: ['Sunroof', 'Leather Seats', 'Parking Sensors', 'Adaptive Cruise Control']
            }),
            promoText: 'Special year-end discount available!',
            isFeatured: true
        },
        {
            modelName: 'Honda CR-V Turbo Prestige',
            category: 'SUV',
            price: 'Rp 480.000.000',
            images: [
                'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200',
                'https://images.unsplash.com/photo-1552519507-391e4693e5c7?w=1200',
                'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200'
            ],
            videoUrl: 'abc123def45',
            specs: JSON.stringify({
                engine: '1.5L Turbo',
                transmission: 'CVT',
                fuelType: 'Gasoline',
                seatingCapacity: 5,
                drivetrain: 'FWD',
                horsepower: '190 HP',
                features: ['LED Headlights', 'Power Tailgate', 'Honda Sensing']
            }),
            promoText: null,
            isFeatured: false
        },
        {
            modelName: 'Toyota Avanza Veloz',
            category: 'MPV',
            price: 'Rp 250.000.000',
            images: [
                'https://images.unsplash.com/photo-1552519507-391e4693e5c7?w=1200',
                'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200',
                'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=1200'
            ],
            videoUrl: 'xyz789abc12',
            specs: JSON.stringify({
                engine: '1.5L',
                transmission: 'Manual',
                fuelType: 'Gasoline',
                seatingCapacity: 7,
                drivetrain: 'RWD',
                features: ['Dual Airbags', 'ABS', 'Touchscreen Audio']
            }),
            promoText: 'Best family car with low maintenance!',
            isFeatured: false
        },
        {
            modelName: 'Mitsubishi Xpander Cross',
            category: 'MPV',
            price: 'Rp 280.000.000',
            images: [
                'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200',
                'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200',
                'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200'
            ],
            videoUrl: 'pqr456stu78',
            specs: JSON.stringify({
                engine: '1.5L MIVEC',
                transmission: 'Automatic',
                fuelType: 'Gasoline',
                seatingCapacity: 7,
                horsepower: '105 HP',
                features: ['Alloy Wheels', '7-inch Touchscreen', 'Rear AC Vents']
            }),
            promoText: null,
            isFeatured: false
        },
        {
            modelName: 'Honda Civic RS',
            category: 'Sedan',
            price: 'Rp 600.000.000',
            images: [
                'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=1200',
                'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200',
                'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200'
            ],
            videoUrl: 'uvw901xyz23',
            specs: JSON.stringify({
                engine: '1.5L Turbo',
                transmission: 'CVT',
                fuelType: 'Gasoline',
                seatingCapacity: 5,
                drivetrain: 'FWD',
                horsepower: '178 HP',
                features: ['Honda Sensing', 'LED Headlights', 'Wireless Charging', 'Premium Audio']
            }),
            promoText: 'Sport sedan with turbo power!',
            isFeatured: false
        },
        {
            modelName: 'Toyota Raize 1.0 Turbo',
            category: 'SUV',
            price: 'Rp 230.000.000',
            images: [
                'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200',
                'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200',
                'https://images.unsplash.com/photo-1552519507-391e4693e5c7?w=1200'
            ],
            videoUrl: 'lmn345opq67',
            specs: JSON.stringify({
                engine: '1.0L Turbo',
                transmission: 'CVT',
                fuelType: 'Gasoline',
                seatingCapacity: 5,
                drivetrain: 'FWD',
                horsepower: '98 HP',
                features: ['Smart Entry', 'Push Start', 'Rear Camera', 'Digital Display']
            }),
            promoText: null,
            isFeatured: false
        }
    ]

    // Use individual create() calls instead of createMany() to support array fields
    for (const car of carData) {
        await prisma.car.create({ data: car })
    }

    console.log(`✅ Created ${carData.length} sample cars`)
    console.log('\n🎉 Database seeding completed!')
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
