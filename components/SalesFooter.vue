<script setup lang="ts">
import { MessageCircle, Phone, User } from 'lucide-vue-next'
import type { SalesProfile } from '~/types'

const { data: profile } = await useFetch<SalesProfile>('/api/sales-profile')

// Generate WhatsApp link using custom message template
const whatsappLink = computed(() => {
  if (!profile.value?.whatsapp) return '#'
  const number = profile.value.whatsapp.replace(/\D/g, '')
  // Footer is generic (no specific car), so replace placeholders with empty/generic values
  const template = profile.value.whatsappMessage
    || 'Halo! Saya tertarik untuk beli mobil. Bisa dibantu?'
  const message = template
    .replace(/\{model\}/g, 'mobil pilihan saya')
    .replace(/\{harga\}/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
})
</script>

<template>
  <footer 
    v-if="profile"
    class="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-2xl md:relative md:mt-20"
  >
    <div class="container-custom py-4 md:py-8">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <!-- Sales Profile -->
        <div class="flex items-center gap-4">
          <!-- Profile Photo -->
          <div class="relative">
            <div class="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-4 border-primary-500 shadow-lg">
              <img 
                :src="profile.photoUrl" 
                :alt="profile.name"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white" />
          </div>

          <!-- Info -->
          <div>
            <div class="flex items-center gap-2 mb-1">
              <User :size="18" class="text-gray-600" />
              <p class="text-sm text-gray-600 font-medium">Konsultan Penjualan Anda</p>
            </div>
            <h3 class="text-xl md:text-2xl font-display font-bold text-gray-900">
              {{ profile.name }}
            </h3>
            <p class="text-sm text-gray-600">{{ profile.position }}</p>
          </div>
        </div>

        <!-- CTA Buttons -->
        <div class="flex gap-3 w-full md:w-auto">
          <a 
            :href="`tel:${profile.whatsapp}`"
            class="btn btn-secondary flex-1 md:flex-initial inline-flex items-center gap-2 justify-center group"
          >
            <Phone :size="20" class="group-hover:animate-float" />
            <span class="hidden md:inline">Telepon</span>
            <span class="md:hidden">Telepon</span>
          </a>

          <a 
            :href="whatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-whatsapp flex-1 md:flex-initial justify-center group"
          >
            <MessageCircle :size="20" class="group-hover:animate-float" />
            <span class="hidden md:inline">Chat WhatsApp</span>
            <span class="md:hidden">WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
