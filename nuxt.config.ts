// @ts-nocheck
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  // TypeScript configuration
  typescript: {
    strict: true,
    typeCheck: false  // Disabled to prevent dev server crashes on type errors
  },

  // Modules
  modules: [
    '@nuxtjs/tailwindcss'
  ],

  // CSS
  css: ['~/assets/css/main.css'],

  // Runtime configuration
  runtimeConfig: {
    // Private keys (only available server-side)
    databaseUrl: process.env.DATABASE_URL,

    // Public keys (exposed to client)
    public: {
      appUrl: process.env.APP_URL || 'http://localhost:3000',
      adminSecretPath: process.env.ADMIN_SECRET_PATH || 'x9z2k4m7p3q8'
    }
  },

  // Route rules for SWR (Stale-While-Revalidate) caching
  // This provides SSG-like performance with dynamic content
  routeRules: {
    '/': {
      swr: 3600 // Cache for 1 hour (3600 seconds)
    },
    '/cars/**': {
      swr: 3600 // Cache car detail pages for 1 hour
    },
    '/api/**': {
      cors: true,
      headers: {
        'Access-Control-Allow-Origin': '*'
      }
    }
  },

  // Nitro configuration for production
  nitro: {
    preset: 'node-server',
    storage: {
      cache: {
        driver: 'memory'
      }
    }
  },

  // App configuration
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Car Sales Point - Premium Vehicles',
      meta: [
        { name: 'description', content: 'Find your dream car with our premium selection of vehicles. Expert sales consultation and competitive pricing.' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  }
})
