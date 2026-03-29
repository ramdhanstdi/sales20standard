# Car Sales Point

A high-performance car sales website built with Nuxt 3, TypeScript, PostgreSQL, and Tailwind CSS. Features a premium frontend with SSG-like performance using SWR caching and an admin panel for easy inventory management via Excel uploads.

## Features

- 🚀 **High Performance**: SWR caching provides SSG-like speed with dynamic content
- 🎨 **Premium Design**: Modern UI with Tailwind CSS, animations, and glassmorphism effects
- 📊 **Excel-Based Admin**: Update entire inventory by uploading an Excel file
- 💾 **PostgreSQL Database**: Robust and scalable database with Prisma ORM
- 📱 **Responsive**: Mobile-first design that works on all devices
- 💬 **WhatsApp Integration**: Direct customer contact via WhatsApp
- 🎥 **YouTube Integration**: Embed video reviews for each car
- 🔍 **SEO Optimized**: Proper meta tags and semantic HTML

## Tech Stack

- **Framework**: Nuxt 3 (latest)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Lucide Vue Icons
- **Database**: PostgreSQL
- **ORM**: Prisma
- **File Handling**: read-excel-file
- **Runtime**: Node.js (Nitro)

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+ installed and running
- Basic knowledge of Terminal/Command Prompt

## Local Development Setup

### 1. Install Dependencies

```bash
cd d:\AIProject\Sales2.0
npm install
```

### 2. Set Up PostgreSQL Database

**Option A: Local PostgreSQL (Windows)**
```bash
# Install PostgreSQL from https://www.postgresql.org/download/windows/
# During installation, set a password for the 'postgres' user

# Create a database using pgAdmin or command line:
psql -U postgres
CREATE DATABASE carsales;
\q
```

**Option B: Use existing PostgreSQL instance**
- Ensure PostgreSQL is running
- Create a database named `carsales`

### 3. Configure Environment Variables

The `.env` file is already created. Update if needed:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/carsales?schema=public"
ADMIN_SECRET_PATH="x9z2k4m7p3q8"
APP_URL="http://localhost:3000"
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

### 4. Generate Prisma Client & Create Database Schema

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database (creates tables)
npx prisma db push
```

### 5. Seed Initial Data (Optional)

Open Prisma Studio to manually add initial data:

```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555` where you can:
1. Add a **SalesProfile** record (id: 1, name, whatsapp, photoUrl, position)
2. Add some **Car** records for testing

### 6. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your site!

Visit `http://localhost:3000/secret-admin-x9z2k4m7p3q8` for the admin panel.

## Production Deployment

### 1. Set Up PostgreSQL on VPS

```bash
# SSH into your VPS
ssh user@your-vps-ip

# Install PostgreSQL
sudo apt update
sudo apt install postgresql postgresql-contrib

# Create database
sudo -u postgres psql
CREATE DATABASE carsales;
CREATE USER carsales_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE carsales TO carsales_user;
\q
```

### 2. Update Environment Variables

On your VPS, create `.env`:

```env
DATABASE_URL="postgresql://carsales_user:your_secure_password@localhost:5432/carsales?schema=public"
ADMIN_SECRET_PATH="your_complex_random_string"
APP_URL="https://yourdomain.com"
NODE_ENV="production"
```

### 3. Build the Application

```bash
npm install
npx prisma generate
npx prisma db push
npm run build
```

### 4. Run with PM2

Install PM2 globally:
```bash
npm install -g pm2
```

Start the application:
```bash
pm2 start npm --name "carsales" -- run preview
pm2 save
pm2 startup
```

### 5. Set Up Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Excel File Format

Your Excel file must include these columns:

| Column | Type | Required | Example |
|--------|------|----------|---------|
| Model | Text | Yes | Toyota Fortuner 2024 |
| Category | Text | Yes | SUV |
| Price | Text | Yes | Rp 550.000.000 |
| ImageUrl | URL | Yes | https://example.com/car.jpg |
| VideoUrl | YouTube ID | Yes | dQw4w9WgXcQ |
| Specs | JSON | Yes | {"engine":"2.7L","transmission":"Auto"} |
| PromoText | Text | No | Special promo this month! |
| IsFeatured | Boolean | Yes | TRUE or 1 |

### Specs JSON Format

The Specs column should contain a JSON object with these optional fields:

```json
{
  "engine": "2.7L V6",
  "transmission": "Automatic",
  "fuelType": "Gasoline",
  "seatingCapacity": 7,
  "drivetrain": "4WD",
  "horsepower": "280 HP",
  "torque": "350 Nm",
  "features": ["Sunroof", "Leather Seats", "Parking Sensors"]
}
```

### YouTube Video URL

You can provide either:
- Full URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Short URL: `https://youtu.be/dQw4w9WgXcQ`
- Video ID only: `dQw4w9WgXcQ`

The system will automatically extract the video ID.

## Admin Panel

Access the admin panel at: `http://yoursite.com/secret-admin-[your-secret-path]`

The secret path is configured in `.env` as `ADMIN_SECRET_PATH`.

**Important**: Uploading a new Excel file will **replace all existing cars** in the database. Ensure your Excel file contains the complete inventory.

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build locally
npx prisma studio    # Open database GUI
npx prisma db push   # Push schema changes to database
npx prisma generate  # Generate Prisma Client
```

## Project Structure

```
d:\AIProject\Sales2.0\
├── assets/
│   └── css/
│       └── main.css              # Tailwind CSS configuration
├── components/
│   ├── CarCard.vue               # Individual car display card
│   ├── HeroSection.vue           # Homepage hero section
│   ├── ProductGrid.vue           # Car listing grid
│   └── SalesFooter.vue           # Sticky footer with sales info
├── pages/
│   ├── index.vue                 # Homepage
│   ├── cars/
│   │   └── [id].vue              # Car detail page
│   └── secret-admin-[secret].vue # Admin panel
├── prisma/
│   └── schema.prisma             # Database schema
├── server/
│   ├── api/
│   │   ├── cars.get.ts           # Get all cars
│   │   ├── cars/[id].get.ts      # Get single car
│   │   ├── sales-profile.get.ts  # Get sales profile
│   │   └── upload-cars.post.ts   # Excel upload endpoint
│   └── utils/
│       ├── prisma.ts             # Prisma client singleton
│       └── excelParser.ts        # Excel parsing utility
├── types/
│   └── index.ts                  # TypeScript type definitions
├── .env                          # Environment variables (DO NOT COMMIT)
├── .env.example                  # Environment variables template
├── nuxt.config.ts                # Nuxt configuration
├── tailwind.config.ts            # Tailwind configuration
└── package.json                  # Dependencies
```

## Performance Optimization

This application uses Nuxt 3's **SWR (Stale-While-Revalidate)** caching strategy:

- Homepage and car detail pages are cached for 1 hour (3600 seconds)
- Pages are served from cache immediately (fast!)
- Cache is revalidated in the background
- After Excel upload, cache is automatically invalidated

## Troubleshooting

### Database Connection Issues

```bash
# Test PostgreSQL connection
psql -U postgres -d carsales

# Check if PostgreSQL is running (Windows)
# Open Services and look for "postgresql-x64-14"
```

### Prisma Issues

```bash
# Reset Prisma Client
rm -rf node_modules/.prisma
npx prisma generate

# Reset database (WARNING: deletes all data)
npx prisma db push --force-reset
```

### Port Already in Use

```bash
# Change port in package.json dev script:
"dev": "nuxt dev --port 3001"
```

## License

MIT

## Support

For issues or questions, contact your sales consultant via WhatsApp on the website.
