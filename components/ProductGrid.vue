<script setup lang="ts">
import { Filter, Loader2 } from 'lucide-vue-next'
import type { Car } from '~/types'

// Fetch cars with reactivity
const selectedCategory = ref<string>('all')

const { data: cars, pending, error, refresh } = await useFetch<Car[]>('/api/cars', {
  query: {
    category: computed(() => selectedCategory.value === 'all' ? undefined : selectedCategory.value)
  },
  key: 'cars-list'
})

// Extract unique categories from cars
const categories = computed(() => {
  if (!cars.value) return []
  const uniqueCategories = [...new Set(cars.value.map(car => car.category))]
  return ['all', ...uniqueCategories]
})

// Filter cars
const filteredCars = computed(() => {
  if (!cars.value) return []
  if (selectedCategory.value === 'all') return cars.value
  return cars.value.filter(car => car.category === selectedCategory.value)
})

// Category button click handler
function selectCategory(category: string) {
  selectedCategory.value = category
}
</script>

<template>
  <section id="cars" class="py-20 bg-gray-50">
    <div class="container-custom">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <h2 class="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
          Jelajahi Koleksi Kami
        </h2>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          Temukan kendaraan sempurna dari koleksi mobil premium kami
        </p>
      </div>

      <!-- Category Filters -->
      <div class="flex items-center justify-center gap-3 mb-12 flex-wrap">
        <div class="flex items-center gap-2 text-gray-600 mr-2">
          <Filter :size="20" />
          <span class="font-medium">Filter:</span>
        </div>
        
        <button
          v-for="category in categories"
          :key="category"
          @click="selectCategory(category)"
          :class="[
            'px-6 py-2 rounded-lg font-medium transition-all duration-300',
            selectedCategory === category 
              ? 'bg-primary-600 text-white shadow-lg' 
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
          ]"
        >
          {{ category === 'all' ? 'Semua' : category.charAt(0).toUpperCase() + category.slice(1) }}
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="pending" class="flex items-center justify-center py-20">
        <Loader2 :size="48" class="animate-spin text-primary-600" />
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-center py-20">
        <p class="text-red-600 text-lg mb-4">Gagal memuat data mobil</p>
        <button @click="() => refresh()" class="btn btn-primary">
          Coba Lagi
        </button>
      </div>

      <!-- Empty State -->
      <div v-else-if="!filteredCars || filteredCars.length === 0" class="text-center py-20">
        <p class="text-gray-600 text-lg">Tidak ada mobil di kategori ini</p>
      </div>

      <!-- Cars Grid -->
      <div 
        v-else 
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <CarCard 
          v-for="car in filteredCars" 
          :key="car.id"
          :car="car"
          class="animate-fade-in"
        />
      </div>
    </div>
  </section>
</template>
