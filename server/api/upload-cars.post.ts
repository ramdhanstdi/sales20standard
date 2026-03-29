import { prisma } from '../utils/prisma'
import { parseExcelFile, validateCarData } from '~/server/utils/excelParser'
import type { UploadResponse } from '~/types'

export default defineEventHandler(async (event): Promise<UploadResponse> => {
    try {
        // Get the uploaded file from multipart form data
        const form = await readMultipartFormData(event)

        if (!form || form.length === 0) {
            throw createError({
                statusCode: 400,
                statusMessage: 'No file uploaded'
            })
        }

        // Find the file in form data
        const fileEntry = form.find(entry => entry.name === 'file')

        if (!fileEntry || !fileEntry.data) {
            throw createError({
                statusCode: 400,
                statusMessage: 'No file found in upload'
            })
        }

        // Validate file type
        const filename = fileEntry.filename || ''
        if (!filename.endsWith('.xlsx') && !filename.endsWith('.xls')) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Only Excel files (.xlsx, .xls) are allowed'
            })
        }

        // Parse the Excel file
        const carData = await parseExcelFile(fileEntry.data)

        // Validate the data
        const validation = validateCarData(carData)
        if (!validation.valid) {
            return {
                success: false,
                message: 'Validation failed',
                errors: validation.errors
            }
        }

        // Use a transaction to replace all cars in database
        // This ensures atomicity - either all succeed or all fail
        const result = await prisma.$transaction(async (tx) => {
            // Step 1: Delete all existing cars
            await tx.car.deleteMany({})

            // Step 2: Insert new cars from Excel
            const created = await tx.car.createMany({
                data: carData.map(car => ({
                    modelName: car.Model,
                    category: car.Category,
                    price: car.Price,
                    images: car.ImageURLs.split(',').map(url => url.trim()).filter(url => url.length > 0),
                    videoUrl: car.VideoUrl,
                    specs: car.Specs,
                    promoText: car.PromoText || null,
                    isFeatured: Boolean(car.IsFeatured)
                }))
            })

            return created
        })

        // Clear Nuxt route cache to reflect new data
        // This ensures the frontend shows updated data immediately
        await clearNuxtCache()

        return {
            success: true,
            message: `Successfully updated database with ${result.count} cars`,
            carsAdded: result.count
        }
    } catch (error) {
        console.error('Error uploading cars:', error)

        if (error instanceof Error && 'statusCode' in error) {
            throw error
        }

        return {
            success: false,
            message: error instanceof Error ? error.message : 'Failed to upload cars',
            errors: [error instanceof Error ? error.message : 'Unknown error']
        }
    }
})

/**
 * Clear Nuxt's route cache to ensure fresh data is served
 */
async function clearNuxtCache() {
    try {
        // In Nuxt 3 with Nitro, we can use the storage layer
        const storage = useStorage('cache')

        // Clear all cached routes
        const keys = await storage.getKeys()
        await Promise.all(
            keys.map(key => storage.removeItem(key))
        )

        console.log('Cache cleared successfully')
    } catch (error) {
        console.error('Error clearing cache:', error)
        // Don't throw - cache clearing is not critical
    }
}
