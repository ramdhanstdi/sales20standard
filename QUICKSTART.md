# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies & Types
```bash
npm install
```

### Step 2: Set Up PostgreSQL
Make sure PostgreSQL is running, then update `.env` with your password:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/carsales?schema=public"
```

### Step 3: Initialize Database
```bash
npx prisma generate
npx prisma db push
npm run prisma:seed
```

### Step 4: Run Development Server
```bash
npm run dev
```

### Step 5: Open in Browser
- **Website**: http://localhost:3000
- **Admin**: http://localhost:3000/secret-admin-x9z2k4m7p3q8

## 📋 Important URLs

- Homepage: `/`
- Car Details: `/cars/[id]`
- Admin Panel: `/secret-admin-x9z2k4m7p3q8` (change in `.env`)
- Database GUI: Run `npx prisma studio`

## 🎯 Next Steps

1. **Update Sales Profile**: Open Prisma Studio and edit the SalesProfile record with your actual:
   - Name
   - WhatsApp number (with country code, e.g., +6281234567890)
   - Photo URL
   - Position/title

2. **Prepare Your Excel**: Follow the format in `EXCEL_FORMAT.md`
   - Get car images hosted online
   - Find YouTube video IDs for reviews
   - Prepare specs in JSON format

3. **Upload Your Inventory**: Navigate to admin panel and upload your Excel file

4. **Customize Design**: Edit `tailwind.config.ts` to change colors and theme

## 📱 Excel Column Reference

```
Model | Category | Price | ImageUrl | VideoUrl | Specs | PromoText | IsFeatured
```

Example Specs JSON:
```json
{"engine":"2.0L","transmission":"Auto","seatingCapacity":5}
```

## 🔒 Security Note

The admin panel uses URL obscurity. For production, consider:
- Changing `ADMIN_SECRET_PATH` to a complex random string
- Adding basic authentication
- Using HTTPS

## 💡 Tips

- Use Unsplash for free car images: `https://images.unsplash.com/photo-...`
- YouTube video ID is the part after `watch?v=` in the URL
- Keep Specs JSON simple and valid (use a JSON validator)
- Only mark ONE car as featured (IsFeatured = TRUE)

## 🆘 Troubleshooting

**Can't connect to database?**
```bash
# Check if PostgreSQL is running
# Windows: Check Services for "postgresql-x64-14"
```

**Prisma errors?**
```bash
# Reset Prisma client
rm -rf node_modules/.prisma
npx prisma generate
```

**Port 3000 in use?**
```bash
# Use a different port
npm run dev -- --port 3001
```

## 📚 Full Documentation

See `README.md` for complete setup and deployment instructions.
