import { prisma } from '../utils/prisma'
import type { SalesProfile } from '../../types'

export default defineEventHandler(async (): Promise<SalesProfile | null> => {
    try {
        // Fetch the sales profile (singleton - only one record with id=1)
        const profile = await prisma.salesProfile.findUnique({
            where: { id: 1 }
        })

        return profile as SalesProfile | null
    } catch (error) {
        console.error('Error fetching sales profile:', error)
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to fetch sales profile'
        })
    }
})

