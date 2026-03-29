<script setup lang="ts">
import { 
  ArrowLeft, 
  MessageCircle, 
  Calendar,
  Gauge,
  Fuel,
  Users,
  Cog,
  Zap,
  PlayCircle
} from 'lucide-vue-next'
import type { Car, CarSpecs } from '~/types'

const route = useRoute()
const carId = route.params.id as string

// Fetch car data
const { data: car, error } = await useFetch<Car>(`/api/cars/${carId}`)

// Handle not found
if (!car.value || error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Mobil tidak ditemukan'
  })
}

// Image gallery state
const selectedImage = ref(car.value?.images?.[0] || '')

// Parse specs
const specs = computed<CarSpecs>(() => {
  try {
    return JSON.parse(car.value?.specs || '{}')
  } catch {
    return {}
  }
})

// YouTube embed URL
const youtubeEmbedUrl = computed(() => {
  if (!car.value?.videoUrl) return ''
  return `https://www.youtube.com/embed/${car.value.videoUrl}`
})

// WhatsApp message - uses custom template from sales profile
const { data: profile } = await useFetch('/api/sales-profile')

// Helper: replace {model} and {harga} placeholders
function buildWaMessage(template: string, model: string, harga: string) {
  return template
    .replace(/\{model\}/g, model)
    .replace(/\{harga\}/g, harga)
}

const whatsappLink = computed(() => {
  if (!profile.value?.whatsapp) return '#'
  const number = profile.value.whatsapp.replace(/\D/g, '')
  const template = profile.value.whatsappMessage
    || 'Halo! Saya tertarik dengan {model} seharga {harga}. Bisa minta info lebih detail?'
  const msg = buildWaMessage(template, car.value?.modelName ?? '', car.value?.price ?? '')
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`
})

const testDriveLink = computed(() => {
  if (!profile.value?.whatsapp) return '#'
  const number = profile.value.whatsapp.replace(/\D/g, '')
  const message = `Halo! Saya mau jadwalkan test drive untuk ${car.value?.modelName}. Kapan bisa?`
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
})

// SEO
useHead({
  title: `${car.value?.modelName} - Car Sales Point`,
  meta: [
    { name: 'description', content: `${car.value?.modelName} - ${car.value?.promoText || 'Kendaraan premium untuk dijual'}. Harga mulai ${car.value?.price}.` }
  ]
})
</script>

<template>
  <div v-if="car" class="min-h-screen bg-gray-50 pb-24 md:pb-8">
    <!-- Breadcrumb -->
    <div class="bg-white border-b">
      <div class="container-custom py-4">
        <NuxtLink 
          to="/"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-all"
        >
          <ArrowLeft :size="20" />
          Kembali ke Beranda
        </NuxtLink>
      </div>
    </div>

    <!-- Car Header -->
    <div class="bg-white py-8 border-b">
      <div class="container-custom">
        <div class="inline-block px-4 py-2 rounded-lg bg-primary-500 text-white mb-4">
          {{ car.category }}
        </div>
        <h1 class="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
          {{ car.modelName }}
        </h1>
        <p v-if="car.promoText" class="text-xl text-gray-600 max-w-3xl">
          {{ car.promoText }}
        </p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="container-custom py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Left Column - Gallery & Details -->
        <div class="lg:col-span-2 space-y-8">
          <!-- Image Gallery -->
          <div class="card overflow-hidden">
            <!-- Main Image -->
            <div class="relative bg-gray-100 overflow-hidden" style="aspect-ratio: 16/9">
              <img
                :src="selectedImage"
                :alt="car.modelName"
                class="w-full h-full object-cover transition-all duration-300"
              />
              <!-- Image counter badge -->
              <div v-if="car.images && car.images.length > 1" class="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/50 text-white text-xs font-medium">
                {{ car.images.indexOf(selectedImage) + 1 }} / {{ car.images.length }}
              </div>
            </div>

            <!-- Thumbnail Strip -->
            <div v-if="car.images && car.images.length > 0" class="flex gap-2 p-4 bg-gray-50 overflow-x-auto">
              <button
                v-for="(image, index) in car.images"
                :key="index"
                @click="selectedImage = image"
                :class="[
                  'flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all duration-200',
                  selectedImage === image
                    ? 'border-primary-600 ring-2 ring-primary-300 ring-offset-1 opacity-100'
                    : 'border-gray-200 hover:border-primary-400 opacity-70 hover:opacity-100'
                ]"
                :title="`Foto ${index + 1}`"
              >
                <img
                  :src="image"
                  :alt="`${car.modelName} - Foto ${index + 1}`"
                  class="w-full h-full object-cover"
                />
              </button>
            </div>
          </div>

          <!-- Price Card -->
          <div class="card p-8 bg-gradient-to-br from-primary-50 to-white border-2 border-primary-200">
            <div class="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p class="text-sm text-primary-600 font-medium mb-2 uppercase tracking-wider">Harga OTR</p>
                <p class="text-5xl font-bold text-primary-900">{{ car.price }}</p>
              </div>
              <a 
                :href="whatsappLink"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-whatsapp text-lg"
              >
                <MessageCircle :size="24" />
                Minta Harga Terbaik
              </a>
            </div>
          </div>

          <!-- Video Section -->
          <div v-if="car.videoUrl" class="card overflow-hidden">
            <div class="aspect-video bg-black">
              <iframe 
                :src="youtubeEmbedUrl"
                class="w-full h-full"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              />
            </div>
            <div class="p-6 bg-gray-900 text-white flex items-center gap-3">
              <PlayCircle :size="24" class="text-primary-400" />
              <div>
                <p class="font-medium">Tonton Video Review</p>
                <p class="text-sm text-gray-400">Lihat mobil ini beraksi</p>
              </div>
            </div>
          </div>

          <!-- Specifications -->
          <div class="card p-8">
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-6 flex items-center gap-3">
              <Cog :size="32" class="text-primary-600" />
              Spesifikasi & Fitur
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Engine -->
              <div v-if="specs.engine" class="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div class="p-3 rounded-lg bg-primary-100">
                  <Gauge :size="24" class="text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-600 font-medium mb-1">Mesin</p>
                  <p class="text-lg font-semibold text-gray-900">{{ specs.engine }}</p>
                </div>
              </div>

              <!-- Transmission -->
              <div v-if="specs.transmission" class="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div class="p-3 rounded-lg bg-primary-100">
                  <Cog :size="24" class="text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-600 font-medium mb-1">Transmisi</p>
                  <p class="text-lg font-semibold text-gray-900">{{ specs.transmission }}</p>
                </div>
              </div>

              <!-- Fuel Type -->
              <div v-if="specs.fuelType" class="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div class="p-3 rounded-lg bg-primary-100">
                  <Fuel :size="24" class="text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-600 font-medium mb-1">Bahan Bakar</p>
                  <p class="text-lg font-semibold text-gray-900">{{ specs.fuelType }}</p>
                </div>
              </div>

              <!-- Seating -->
              <div v-if="specs.seatingCapacity" class="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div class="p-3 rounded-lg bg-primary-100">
                  <Users :size="24" class="text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-600 font-medium mb-1">Kapasitas</p>
                  <p class="text-lg font-semibold text-gray-900">{{ specs.seatingCapacity }} Penumpang</p>
                </div>
              </div>

              <!-- Horsepower -->
              <div v-if="specs.horsepower" class="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div class="p-3 rounded-lg bg-primary-100">
                  <Zap :size="24" class="text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-600 font-medium mb-1">Tenaga</p>
                  <p class="text-lg font-semibold text-gray-900">{{ specs.horsepower }}</p>
                </div>
              </div>

              <!-- Drivetrain -->
              <div v-if="specs.drivetrain" class="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div class="p-3 rounded-lg bg-primary-100">
                  <Cog :size="24" class="text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-600 font-medium mb-1">Penggerak</p>
                  <p class="text-lg font-semibold text-gray-900">{{ specs.drivetrain }}</p>
                </div>
              </div>
            </div>

            <!-- Features List -->
            <div v-if="specs.features && specs.features.length > 0" class="mt-8">
              <h3 class="text-xl font-bold text-gray-900 mb-4">Fitur Unggulan</h3>
              <ul class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <li 
                  v-for="(feature, index) in specs.features" 
                  :key="index"
                  class="flex items-center gap-2 text-gray-700"
                >
                  <div class="w-2 h-2 rounded-full bg-primary-500" />
                  {{ feature }}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Right Column - CTA Sidebar -->
        <div class="lg:col-span-1">
          <div class="card p-6 sticky top-8 space-y-6">
            <h3 class="text-2xl font-bold text-gray-900">Tertarik dengan mobil ini?</h3>
            <p class="text-gray-600">
              Hubungi konsultan kami untuk mendapatkan penawaran terbaik dan simulasi kredit
            </p>

            <div class="space-y-3">
              <a 
                :href="whatsappLink"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-whatsapp w-full justify-center"
              >
                <MessageCircle :size="20" />
                Chat WhatsApp
              </a>

              <a 
                :href="testDriveLink"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary w-full flex gap-2 justify-center"
              >
                <Calendar :size="20" />
                Jadwalkan Test Drive
              </a>
            </div>

            <div class="pt-6 border-t space-y-4">
              <h4 class="font-bold text-gray-900">Mengapa pilih kami?</h4>
              <ul class="space-y-3 text-sm text-gray-600">
                <li class="flex items-start gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5" />
                  <span>Harga kompetitif</span>
                </li>
                <li class="flex items-start gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5" />
                  <span>Konsultasi ahli</span>
                </li>
                <li class="flex items-start gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5" />
                  <span>Pilihan kredit fleksibel</span>
                </li>
                <li class="flex items-start gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5" />
                  <span>Layanan purna jual</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
