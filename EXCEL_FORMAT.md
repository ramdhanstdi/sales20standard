# Excel File Format Guide

## Required Column Headers

Your Excel file (.xlsx or .xls) **must** include the following columns in the first row (header row):

1. **Model**
2. **Category**
3. **Price**
4. **ImageUrl**
5. **VideoUrl**
6. **Specs**
7. **PromoText** (Optional)
8. **IsFeatured**

## Column Details

### 1. Model (Required)
- **Type**: Text
- **Description**: Full name/model of the car
- **Example**: `Toyota Fortuner 2024`, `Honda CR-V Turbo Prestige`
- **Notes**: This will be the main heading on the car detail page

### 2. Category (Required)
- **Type**: Text
- **Description**: Vehicle category/type
- **Example**: `SUV`, `MPV`, `Sedan`, `Hatchback`, `Truck`
- **Notes**: Used for filtering on the homepage

### 3. Price (Required)
- **Type**: Text
- **Description**: Price display (can be flexible format)
- **Example**: `Rp 550.000.000`, `Starting from $45,000`, `250M - 300M`
- **Notes**: Displayed as-is, so format it how you want users to see it

### 4. ImageUrl (Required)
- **Type**: URL (Text)
- **Description**: Direct link to car image
- **Example**: `https://example.com/images/fortuner.jpg`
- **Notes**: 
  - Use high-quality images (recommended: 1920x1080 or higher)
  - Image should be publicly accessible
  - Supported formats: JPG, PNG, WebP

### 5. VideoUrl (Required)
- **Type**: YouTube Video ID or URL
- **Description**: YouTube video for the car review/showcase
- **Accepted Formats**:
  - Video ID only: `dQw4w9WgXcQ`
  - Full URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
  - Short URL: `https://youtu.be/dQw4w9WgXcQ`
- **Example**: `dQw4w9WgXcQ`
- **Notes**: The system will automatically extract the video ID

### 6. Specs (Required)
- **Type**: JSON (Text)
- **Description**: Car specifications in JSON format
- **Example**:
```json
{"engine":"2.7L V6","transmission":"Automatic","fuelType":"Gasoline","seatingCapacity":7,"drivetrain":"4WD","horsepower":"280 HP","torque":"350 Nm","features":["Sunroof","Leather Seats","Parking Sensors","Adaptive Cruise Control"]}
```

**Available Spec Fields** (all optional):
- `engine`: Engine specification (e.g., "2.7L V6", "1.5L Turbo")
- `transmission`: Transmission type (e.g., "Automatic", "Manual", "CVT")
- `fuelType`: Fuel type (e.g., "Gasoline", "Diesel", "Hybrid", "Electric")
- `seatingCapacity`: Number of seats (e.g., 5, 7, 8)
- `drivetrain`: Drive type (e.g., "FWD", "RWD", "4WD", "AWD")
- `horsepower`: Power output (e.g., "280 HP", "150 kW")
- `torque`: Torque output (e.g., "350 Nm", "250 lb-ft")
- `features`: Array of feature strings (e.g., ["Sunroof", "Leather Seats"])

**Important**: The JSON must be valid. Use a JSON validator if unsure.

**Simplified Example**:
```json
{"engine":"2.0L","transmission":"Auto","seatingCapacity":5}
```

### 7. PromoText (Optional)
- **Type**: Text
- **Description**: Promotional message or tagline
- **Example**: `Special discount this month!`, `Limited edition with premium package`
- **Notes**: Leave empty if no promo. Displayed on car cards and detail pages

### 8. IsFeatured (Required)
- **Type**: Boolean
- **Description**: Whether this car should be featured on the homepage hero
- **Accepted Values**:
  - `TRUE` or `true`
  - `FALSE` or `false`
  - `1` (for TRUE)
  - `0` (for FALSE)
- **Example**: `TRUE`, `1`, `FALSE`, `0`
- **Notes**: Only ONE car should be featured at a time

## Example Excel Data

| Model | Category | Price | ImageUrl | VideoUrl | Specs | PromoText | IsFeatured |
|-------|----------|-------|----------|----------|-------|-----------|------------|
| Toyota Fortuner 2024 | SUV | Rp 550.000.000 | https://example.com/fortuner.jpg | dQw4w9WgXcQ | {"engine":"2.7L V6","transmission":"Automatic","seatingCapacity":7} | Special year-end promo! | TRUE |
| Honda CR-V Turbo | SUV | Rp 480.000.000 | https://example.com/crv.jpg | abc123def45 | {"engine":"1.5L Turbo","transmission":"CVT","seatingCapacity":5} | | FALSE |
| Toyota Avanza Veloz | MPV | Rp 250.000.000 | https://example.com/avanza.jpg | xyz789abc12 | {"engine":"1.5L","transmission":"Manual","seatingCapacity":7} | Best family car! | FALSE |

## Tips

1. **Use a JSON formatter** to create your Specs column. Many online tools available.
2. **Test with a small file first** (2-3 cars) before uploading your full inventory
3. **Image URLs** should be from a reliable CDN or image host
4. **YouTube videos** should be public and embeddable
5. **Backup your data** before uploading (the upload replaces all existing data)

## Common Mistakes

❌ **Missing required columns**
```
Error: Missing required headers: Specs
```
Solution: Ensure all required columns are present in the first row

❌ **Invalid JSON in Specs**
```
Error: Row 3: Specs must be valid JSON
```
Solution: Use a JSON validator to check your JSON syntax

❌ **Empty Model name**
```
Error: Row 2: Model name is required
```
Solution: Every row must have a model name

❌ **Invalid YouTube URL**
```
No error, but video won't display
```
Solution: Make sure the video is public and the ID is correct

## Download Template

An Excel template file will be provided with the correct headers and example data. Use it as a starting point for your inventory.
