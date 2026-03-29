import { prisma } from '../utils/prisma'

interface UpdateProfileBody {
    name?: string
    whatsapp?: string
    photoUrl?: string
    position?: string
    whatsappMessage?: string
}

export default defineEventHandler(async (event) => {
    try {
        const body = await readBody<UpdateProfileBody>(event)

        // Validate - at least one field required
        const validFields = ['name', 'whatsapp', 'photoUrl', 'position', 'whatsappMessage']
        const hasValidField = validFields.some(f => body[f as keyof UpdateProfileBody] !== undefined)

        if (!hasValidField) {
            throw createError({ statusCode: 400, statusMessage: 'No valid fields to update' })
        }

        const updateData: Record<string, string> = {}
        if (body.name) updateData.name = body.name.trim()
        if (body.whatsapp) updateData.whatsapp = body.whatsapp.trim()
        if (body.photoUrl) updateData.photoUrl = body.photoUrl.trim()
        if (body.position) updateData.position = body.position.trim()
        if (body.whatsappMessage !== undefined) updateData.whatsappMessage = body.whatsappMessage.trim()

        const profile = await prisma.salesProfile.update({
            where: { id: 1 },
            data: updateData
        })

        return { success: true, message: 'Profil berhasil diperbarui', data: profile }
    } catch (error: unknown) {
        if ((error as { statusCode?: number }).statusCode) throw error
        console.error('Error updating sales profile:', error)
        throw createError({ statusCode: 500, statusMessage: 'Gagal memperbarui profil' })
    }
})
