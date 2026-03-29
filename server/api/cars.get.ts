import { prisma } from '../utils/prisma'
import type { Car } from '../../types'

export default defineEventHandler(async (event): Promise<Car[]> => {
    try {
        // Get optional category filter from query params
        const query = getQuery(event)
        const category = query.category as string | undefined

        // Build query conditions
        const where = category && category !== 'all'
            ? { category }
            : {}

        // Fetch cars from database
        const cars = await prisma.car.findMany({
            where,
            orderBy: [
                { isFeatured: 'desc' }, // Featured cars first
                { createdAt: 'desc' }   // Then by newest
            ]
        })

        return cars as Car[]
    } catch (error) {
        console.error('Error fetching cars:', error)
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to fetch cars from database'
        })
    }
})

