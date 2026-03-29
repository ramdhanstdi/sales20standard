<script setup lang="ts">
import { Car as LucideCar, Sparkles } from 'lucide-vue-next'
import type { Car } from '~/types'

// Fetch featured car
const { data: cars } = await useFetch<Car[]>('/api/cars')
const featuredCar = computed(() => cars.value?.find(car => car.isFeatured))
</script>

<template>
  <section class="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900">
    <!-- Background Image with Overlay -->
    <div 
      v-if="featuredCar" 
      class="absolute inset-0 z-0"
    >
      <img 
        :src="featuredCar.images?.[0]" 
        :alt="featuredCar.modelName"
        class="w-full h-full object-cover opacity-30"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-primary-900/80 to-transparent" />
    </div>

    <!-- Content -->
    <div class="container-custom relative z-10 py-20">
      <div class="max-w-3xl">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/20 border border-primary-400/30 backdrop-blur-sm mb-6 animate-fade-in">
          <Sparkles :size="20" class="text-primary-300" />
          <span class="text-sm font-medium text-primary-100">Mobil Pilihan</span>
        </div>

        <!-- Heading -->
        <h1 class="text-5xl md:text-7xl font-display font-bold text-white mb-6 animate-slide-up">
          {{ featuredCar?.modelName || 'Temukan Mobil Impian Anda' }}
        </h1>

        <!-- Description -->
        <p class="text-xl md:text-2xl text-gray-300 mb-4 animate-slide-up" style="animation-delay: 0.1s">
          {{ featuredCar?.promoText || 'Jelajahi koleksi mobil premium kami dengan konsultasi sales berpengalaman' }}
        </p>

        <!-- Price -->
        <div v-if="featuredCar" class="flex items-baseline gap-3 mb-8 animate-slide-up" style="animation-delay: 0.2s">
          <span class="text-sm font-medium text-primary-300 uppercase tracking-wider">Harga OTR Mulai</span>
          <span class="text-4xl md:text-5xl font-bold text-white">{{ featuredCar.price }}</span>
        </div>

        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row gap-4 animate-slide-up" style="animation-delay: 0.3s">
          <NuxtLink 
            v-if="featuredCar"
            :to="`/cars/${featuredCar.id}`"
            class="btn btn-primary text-lg inline-flex items-center gap-2 justify-center group"
          >
            <LucideCar :size="24" class="group-hover:animate-float" />
            Lihat Detail
          </NuxtLink>
          
          <a 
            href="#cars"
            class="btn btn-secondary text-lg backdrop-blur-sm bg-white/10 text-white hover:bg-white/20 border border-white/20"
          >
            Lihat Semua Mobil
          </a>
        </div>

        <!-- Category Badge -->
        <div v-if="featuredCar" class="mt-8">
          <span class="badge badge-primary text-lg px-4 py-2">
            {{ featuredCar.category }}
          </span>
        </div>
      </div>
    </div>

    <!-- Decorative Elements -->
    <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent z-10" />
  </section>
</template>
