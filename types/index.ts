// Type definitions for the Car Sales application

export interface Car {
    id: number
    modelName: string
    category: string
    price: string
    images: string[] // Array of image URLs
    videoUrl: string
    specs: string // JSON string
    promoText: string | null
    isFeatured: boolean
    createdAt: Date
    updatedAt: Date
}

export interface SalesProfile {
    id: number
    name: string
    whatsapp: string
    photoUrl: string
    position: string
    whatsappMessage: string
    createdAt: Date
    updatedAt: Date
}

export interface CarSpecs {
    engine?: string
    transmission?: string
    fuelType?: string
    seatingCapacity?: number
    drivetrain?: string
    horsepower?: string
    torque?: string
    features?: string[]
}

export interface ExcelRowData {
    Model: string
    Category: string
    Price: string
    ImageURLs: string // Comma-separated image URLs
    VideoUrl: string
    Specs: string
    PromoText?: string
    IsFeatured: boolean | string | number
}

export interface ApiResponse<T> {
    success: boolean
    data?: T
    error?: string
    message?: string
}

export interface UploadResponse {
    success: boolean
    message: string
    carsAdded?: number
    errors?: string[]
}
