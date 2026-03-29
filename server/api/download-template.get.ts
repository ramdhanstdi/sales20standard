import * as XLSX from 'xlsx'

export default defineEventHandler((event) => {
    // Build workbook with two sheets: Cars template + Specs reference
    const wb = XLSX.utils.book_new()

    // ── Sheet 1: Cars ──────────────────────────────────────────────────────────
    const carsHeaders = [
        'Model', 'Category', 'Price', 'ImageURLs', 'VideoUrl', 'Specs', 'PromoText', 'IsFeatured'
    ]
    const carsSample = [
        [
            'Toyota Fortuner 2024',
            'SUV',
            'Rp 550.000.000',
            'https://i.imgur.com/abc.jpg, https://i.imgur.com/def.jpg',
            'dQw4w9WgXcQ',
            '{"engine":"2.7L V6","transmission":"Automatic","fuelType":"Gasoline","seatingCapacity":7,"horsepower":"280 HP","features":["Sunroof","Leather Seats"]}',
            'Promo akhir tahun! DP rendah.',
            'TRUE'
        ],
        [
            'Honda CR-V Turbo',
            'SUV',
            'Rp 480.000.000',
            'https://i.imgur.com/ghi.jpg',
            '',
            '{"engine":"1.5L Turbo","transmission":"CVT","fuelType":"Gasoline","seatingCapacity":5,"horsepower":"190 HP","features":["Honda Sensing","LED Headlights"]}',
            '',
            'FALSE'
        ]
    ]
    const carsWs = XLSX.utils.aoa_to_sheet([carsHeaders, ...carsSample])

    // Style column widths
    carsWs['!cols'] = [
        { wch: 28 },  // Model
        { wch: 14 },  // Category
        { wch: 18 },  // Price
        { wch: 55 },  // ImageURLs
        { wch: 16 },  // VideoUrl
        { wch: 80 },  // Specs
        { wch: 30 },  // PromoText
        { wch: 12 },  // IsFeatured
    ]

    XLSX.utils.book_append_sheet(wb, carsWs, 'Cars')

    // ── Sheet 2: Petunjuk (Instructions) ──────────────────────────────────────
    const instrData = [
        ['PETUNJUK PENGISIAN FILE EXCEL'],
        [''],
        ['Kolom', 'Keterangan', 'Contoh'],
        ['Model', 'Nama lengkap model mobil', 'Toyota Fortuner 2024'],
        ['Category', 'Kategori: SUV / MPV / Sedan / Hatchback / dll', 'SUV'],
        ['Price', 'Harga OTR (format bebas)', 'Rp 550.000.000'],
        ['ImageURLs', 'URL foto, pisahkan dengan koma untuk beberapa foto', 'https://linkfoto1.jpg, https://linkfoto2.jpg'],
        ['VideoUrl', 'ID video YouTube saja (bukan full URL)', 'dQw4w9WgXcQ'],
        ['Specs', 'JSON spesifikasi – lihat contoh di sheet Cars', '{"engine":"2.7L","transmission":"Matic"}'],
        ['PromoText', 'Teks promo singkat (boleh kosong)', 'DP ringan mulai 30 juta!'],
        ['IsFeatured', 'TRUE = tampil di hero / FALSE = tidak', 'TRUE'],
        [''],
        ['CATATAN PENTING'],
        ['• Upload file baru akan MENGHAPUS semua data mobil lama dan menggantinya.'],
        ['• Pastikan file sudah lengkap sebelum upload.'],
        ['• Kolom Specs harus berupa JSON yang valid.'],
        ['• Kunci JSON yang didukung: engine, transmission, fuelType, seatingCapacity, horsepower, torque, drivetrain, features (array).'],
    ]
    const instrWs = XLSX.utils.aoa_to_sheet(instrData)
    instrWs['!cols'] = [{ wch: 14 }, { wch: 50 }, { wch: 55 }]
    XLSX.utils.book_append_sheet(wb, instrWs, 'Petunjuk')

    // Write to buffer
    const buf: Buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' })

    setResponseHeaders(event, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="template-mobil.xlsx"',
        'Content-Length': buf.length.toString()
    })

    return buf
})
