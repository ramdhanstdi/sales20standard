import readXlsxFile from 'read-excel-file/node'
import type { ExcelRowData } from '../../types'

/**
 * Parses Excel file buffer and extracts car data
 * @param buffer - Excel file buffer from upload
 * @returns Array of car data objects ready for database insertion
 */
export async function parseExcelFile(buffer: Buffer): Promise<ExcelRowData[]> {
    try {
        // Parse the Excel file from buffer
        const rows = await readXlsxFile(buffer)

        // First row should be headers
        const headers = rows[0] as string[]

        // Validate required headers
        const requiredHeaders = ['Model', 'Category', 'Price', 'ImageURLs', 'VideoUrl', 'Specs']
        const missingHeaders = requiredHeaders.filter(h => !headers.includes(h))

        if (missingHeaders.length > 0) {
            throw new Error(`Missing required headers: ${missingHeaders.join(', ')}`)
        }

        // Map column names to indices
        const columnMap: Record<string, number> = {}
        headers.forEach((header, index) => {
            columnMap[header] = index
        })

        // Process data rows (skip header)
        const carData: ExcelRowData[] = []

        for (let i = 1; i < rows.length; i++) {
            const row = rows[i]

            // Skip empty rows
            if (!row || row.length === 0 || !row[columnMap['Model']]) {
                continue
            }

            // Extract YouTube video ID from URL if needed
            const videoUrl = String(row[columnMap['VideoUrl']] || '')
            const videoId = extractYouTubeId(videoUrl)

            // Parse IsFeatured (can be boolean, string, or number)
            const isFeaturedValue = row[columnMap['IsFeatured']]
            let isFeatured = false

            if (typeof isFeaturedValue === 'boolean') {
                isFeatured = isFeaturedValue
            } else if (typeof isFeaturedValue === 'string') {
                isFeatured = isFeaturedValue.toLowerCase() === 'true' || isFeaturedValue === '1'
            } else if (typeof isFeaturedValue === 'number') {
                isFeatured = isFeaturedValue === 1
            }

            // Parse comma-separated image URLs
            const imageUrlsRaw = String(row[columnMap['ImageURLs']] || '')
            const imageUrls = imageUrlsRaw
                .split(',')
                .map(url => url.trim())
                .filter(url => url.length > 0)

            carData.push({
                Model: String(row[columnMap['Model']]),
                Category: String(row[columnMap['Category']]),
                Price: String(row[columnMap['Price']]),
                ImageURLs: imageUrlsRaw,
                VideoUrl: videoId,
                Specs: String(row[columnMap['Specs']] || '{}'),
                PromoText: row[columnMap['PromoText']] ? String(row[columnMap['PromoText']]) : undefined,
                IsFeatured: isFeatured
            })
        }

        return carData
    } catch (error) {
        console.error('Error parsing Excel file:', error)
        throw new Error(`Failed to parse Excel file: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
}

/**
 * Extracts YouTube video ID from various URL formats
 * @param url - YouTube URL or video ID
 * @returns Video ID string
 */
function extractYouTubeId(url: string): string {
    if (!url) return ''

    // If it's already just an ID (11 characters, alphanumeric + - and _)
    if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
        return url
    }

    // Extract from various YouTube URL formats
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
        /youtube\.com\/watch\?.*v=([a-zA-Z0-9_-]{11})/
    ]

    for (const pattern of patterns) {
        const match = url.match(pattern)
        if (match && match[1]) {
            return match[1]
        }
    }

    // If no pattern matches, return as is (might be already an ID)
    return url
}

/**
 * Validates Excel data before database insertion
 * @param data - Array of car data from Excel
 * @returns Validation result with errors if any
 */
export function validateCarData(data: ExcelRowData[]): { valid: boolean; errors: string[] } {
    const errors: string[] = []

    if (!data || data.length === 0) {
        errors.push('Excel file contains no valid car data')
        return { valid: false, errors }
    }

    data.forEach((car, index) => {
        const rowNum = index + 2 // +2 because: +1 for header, +1 for 1-based indexing

        if (!car.Model || car.Model.trim() === '') {
            errors.push(`Row ${rowNum}: Model name is required`)
        }

        if (!car.Category || car.Category.trim() === '') {
            errors.push(`Row ${rowNum}: Category is required`)
        }

        if (!car.Price || car.Price.trim() === '') {
            errors.push(`Row ${rowNum}: Price is required`)
        }

        if (!car.ImageURLs || car.ImageURLs.trim() === '') {
            errors.push(`Row ${rowNum}: Image URLs are required`)
        } else {
            // Validate at least one image URL after splitting
            const urls = car.ImageURLs.split(',').map(u => u.trim()).filter(u => u.length > 0)
            if (urls.length === 0) {
                errors.push(`Row ${rowNum}: At least one image URL is required`)
            }
        }

        // Validate Specs is valid JSON
        try {
            JSON.parse(car.Specs)
        } catch {
            errors.push(`Row ${rowNum}: Specs must be valid JSON`)
        }
    })

    return {
        valid: errors.length === 0,
        errors
    }
}
