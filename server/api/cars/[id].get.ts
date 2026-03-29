import { prisma } from '~/server/utils/prisma'
import type { Car } from '~/types'

export default defineEventHandler(async (event): Promise<Car | null> => {
    try {
        const id = getRouterParam(event, 'id')

        if (!id) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Car ID is required'
            })
        }

        const carId = parseInt(id, 10)

        if (isNaN(carId)) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Invalid car ID'
            })
        }

        const car = await prisma.car.findUnique({
            where: { id: carId }
        })

        if (!car) {
            throw createError({
                statusCode: 404,
                statusMessage: 'Car not found'
            })
        }

        return car as Car
    } catch (error) {
        if (error instanceof Error && 'statusCode' in error) {
            throw error
        }

        console.error('Error fetching car:', error)
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to fetch car from database'
        })
    }
})
