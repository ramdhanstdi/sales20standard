<script setup lang="ts">
import { ArrowRight, Gauge, Zap } from 'lucide-vue-next'
import type { Car } from '~/types'

interface Props {
  car: Car
}

const props = defineProps<Props>()

// Parse specs for display
const specs = computed(() => {
  try {
    return JSON.parse(props.car.specs)
  } catch {
    return {}
  }
})
</script>

<template>
  <NuxtLink 
    :to="`/cars/${car.id}`"
    class="card card-hover overflow-hidden group"
  >
    <!-- Image -->
    <div class="relative h-64 overflow-hidden bg-gray-100">
      <img 
        :src="car.images?.[0]" 
        :alt="car.modelName"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      
      <!-- Featured Badge -->
      <div 
        v-if="car.isFeatured"
        class="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary-500 text-white text-sm font-medium shadow-lg flex items-center gap-1"
      >
        <Zap :size="16" class="fill-current" />
        Pilihan
      </div>

      <!-- Category Badge -->
      <div class="absolute top-4 right-4">
        <span class="badge badge-primary shadow-lg">
          {{ car.category }}
        </span>
      </div>

      <!-- Hover Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>

    <!-- Content -->
    <div class="p-6">
      <!-- Model Name -->
      <h3 class="text-2xl font-display font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
        {{ car.modelName }}
      </h3>

      <!-- Promo Text -->
      <p 
        v-if="car.promoText" 
        class="text-sm text-gray-600 mb-4 line-clamp-2"
      >
        {{ car.promoText }}
      </p>

      <!-- Specs -->
      <div v-if="specs.engine || specs.transmission" class="flex items-center gap-4 mb-4 text-sm text-gray-600">
        <div v-if="specs.engine" class="flex items-center gap-1">
          <Gauge :size="16" />
          <span>{{ specs.engine }}</span>
        </div>
        <div v-if="specs.transmission" class="flex items-center gap-1">
          <span>{{ specs.transmission }}</span>
        </div>
      </div>

      <!-- Price & CTA -->
      <div class="flex items-center justify-between pt-4 border-t border-gray-100">
        <div>
          <p class="text-sm text-gray-500 mb-1">Harga Mulai</p>
          <p class="text-2xl font-bold text-primary-600">{{ car.price }}</p>
        </div>

        <div class="btn btn-primary group-hover:shadow-glow transition-all flex items-center gap-2">
          Lihat
          <ArrowRight :size="18" class="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
