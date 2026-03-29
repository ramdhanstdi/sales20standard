<script setup lang="ts">
// SEO
useHead({
  title: 'Car Sales Point - Mobil Premium Terbaik',
  meta: [
    { name: 'description', content: 'Temukan mobil impian Anda dengan koleksi kendaraan premium kami. Konsultasi sales ahli dan harga kompetitif.' }
  ]
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Main Content -->
    <main class="flex-1 mb-20 md:mb-0">
      <HeroSection />
      <ProductGrid />
    </main>

    <!-- Sticky Footer -->
    <SalesFooter />
  </div>
</template>
