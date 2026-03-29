<script setup lang="ts">
import { Upload, Loader2, CheckCircle, AlertCircle, Database, FileSpreadsheet, User, Save, Download } from 'lucide-vue-next'
import type { UploadResponse, SalesProfile } from '~/types'

// ── Sales Profile ─────────────────────────────────────────────────────────────
const { data: currentProfile, refresh: refreshProfile } = await useFetch<SalesProfile>('/api/sales-profile')

const profileForm = reactive({
  name:             currentProfile.value?.name             ?? '',
  whatsapp:         currentProfile.value?.whatsapp         ?? '',
  photoUrl:         currentProfile.value?.photoUrl         ?? '',
  position:         currentProfile.value?.position         ?? '',
  whatsappMessage:  currentProfile.value?.whatsappMessage  ?? ''
})
const savingProfile = ref(false)
const profileResult = ref<{ success: boolean; message: string } | null>(null)

async function saveProfile() {
  savingProfile.value = true
  profileResult.value = null
  try {
    const res = await $fetch<{ success: boolean; message: string }>('/api/sales-profile', {
      method: 'PUT',
      body: profileForm
    })
    profileResult.value = res
    await refreshProfile()
  } catch {
    profileResult.value = { success: false, message: 'Gagal menyimpan profil' }
  } finally {
    savingProfile.value = false
  }
}

// ── Excel Upload ──────────────────────────────────────────────────────────────
const selectedFile = ref<File | null>(null)
const uploading = ref(false)
const uploadResult = ref<UploadResponse | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)

const { data: cars } = await useFetch('/api/cars')
const carCount = computed(() => cars.value?.length || 0)

function onFileSelected(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    selectedFile.value = target.files[0]
    uploadResult.value = null
  }
}

async function uploadFile() {
  if (!selectedFile.value) {
    uploadResult.value = { success: false, message: 'Silakan pilih file terlebih dahulu', errors: ['Tidak ada file'] }
    return
  }
  uploading.value = true
  uploadResult.value = null
  try {
    const formData = new FormData()
    formData.append('file', selectedFile.value)
    const response = await $fetch<UploadResponse>('/api/upload-cars', { method: 'POST', body: formData })
    uploadResult.value = response
    if (response.success) {
      await refreshNuxtData('cars-list')
      selectedFile.value = null
      if (fileInput.value) fileInput.value.value = ''
    }
  } catch (error) {
    uploadResult.value = { success: false, message: 'Gagal mengupload file', errors: [error instanceof Error ? error.message : 'Unknown error'] }
  } finally {
    uploading.value = false
  }
}

// SEO
useHead({ title: 'Panel Admin - Car Sales Point', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900 py-12 px-4">
    <div class="max-w-4xl mx-auto space-y-8">

      <!-- Header -->
      <div class="text-center">
        <div class="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
          <Database :size="24" class="text-primary-300" />
          <span class="text-white font-medium">Panel Admin</span>
        </div>
        <h1 class="text-5xl font-display font-bold text-white mb-4">Kelola Database</h1>
        <p class="text-xl text-gray-300">Atur profil sales dan inventori mobil</p>
      </div>

      <!-- Stats -->
      <div class="card p-6 bg-white/95 backdrop-blur-sm">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 font-medium mb-1">Inventori Saat Ini</p>
            <p class="text-4xl font-bold text-primary-600">{{ carCount }} Mobil</p>
          </div>
          <Database :size="48" class="text-primary-300" />
        </div>
      </div>

      <!-- ── Profil Sales ────────────────────────────────────────────────────── -->
      <div class="card p-8 bg-white/95 backdrop-blur-sm">
        <h2 class="text-2xl font-display font-bold text-gray-900 mb-6 flex items-center gap-3">
          <User :size="28" class="text-primary-600" />
          Profil Sales
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nama</label>
            <input v-model="profileForm.name" type="text" class="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-400 focus:outline-none" placeholder="Nama sales" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nomor WhatsApp</label>
            <input v-model="profileForm.whatsapp" type="text" class="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-400 focus:outline-none" placeholder="+6281234567890" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Jabatan</label>
            <input v-model="profileForm.position" type="text" class="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-400 focus:outline-none" placeholder="Senior Sales Consultant" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">URL Foto</label>
            <input v-model="profileForm.photoUrl" type="text" class="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-400 focus:outline-none" placeholder="https://..." />
          </div>
        </div>

        <!-- WhatsApp Message Template -->
        <div class="mt-5">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Template Pesan WhatsApp
          </label>
          <textarea
            v-model="profileForm.whatsappMessage"
            rows="3"
            class="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-400 focus:outline-none font-mono text-sm resize-y"
            placeholder="Halo! Saya tertarik dengan {model} seharga {harga}. Bisa minta info lebih detail?"
          />
          <p class="mt-1.5 text-xs text-gray-500">
            Gunakan <code class="bg-gray-100 px-1 rounded">{model}</code> untuk nama mobil dan
            <code class="bg-gray-100 px-1 rounded">{harga}</code> untuk harga secara otomatis.
          </p>
        </div>

        <!-- Save Button -->
        <button
          @click="saveProfile"
          :disabled="savingProfile"
          class="mt-5 btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Loader2 v-if="savingProfile" :size="18" class="animate-spin" />
          <Save v-else :size="18" />
          {{ savingProfile ? 'Menyimpan...' : 'Simpan Profil' }}
        </button>

        <!-- Profile result -->
        <div v-if="profileResult" class="mt-4">
          <div
            :class="profileResult.success ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'"
            class="flex items-center gap-3 p-3 rounded-lg border text-sm"
          >
            <CheckCircle v-if="profileResult.success" :size="18" />
            <AlertCircle v-else :size="18" />
            {{ profileResult.message }}
          </div>
        </div>
      </div>

      <!-- ── Upload Excel ────────────────────────────────────────────────────── -->
      <div class="card p-8 bg-white/95 backdrop-blur-sm">
        <div class="flex items-center justify-between flex-wrap gap-4 mb-6">
          <h2 class="text-2xl font-display font-bold text-gray-900 flex items-center gap-3">
            <FileSpreadsheet :size="28" class="text-primary-600" />
            Upload File Excel
          </h2>

          <!-- Download Template Button -->
          <a
            href="/api/download-template"
            download="template-mobil.xlsx"
            class="btn btn-secondary inline-flex items-center gap-2 text-sm"
          >
            <Download :size="18" />
            Download Template Excel
          </a>
        </div>

        <!-- File Input -->
        <div class="mb-6">
          <label
            for="file-upload"
            class="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <Upload :size="40" class="mb-3 text-gray-400" />
            <p v-if="!selectedFile" class="text-sm text-gray-600">
              <span class="font-semibold">Klik untuk pilih file Excel</span>
            </p>
            <p v-else class="text-sm text-primary-600 font-semibold">{{ selectedFile.name }}</p>
            <p class="text-xs text-gray-500 mt-1">Mendukung .xlsx dan .xls</p>
            <input ref="fileInput" id="file-upload" type="file" accept=".xlsx,.xls" @change="onFileSelected" class="hidden" />
          </label>
        </div>

        <button
          @click="uploadFile"
          :disabled="!selectedFile || uploading"
          class="btn btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Loader2 v-if="uploading" :size="24" class="animate-spin" />
          <Upload v-else :size="24" />
          {{ uploading ? 'Mengupload...' : 'Update Database' }}
        </button>

        <!-- Upload Result -->
        <div v-if="uploadResult" class="mt-6">
          <div v-if="uploadResult.success" class="flex items-start gap-3 p-4 rounded-lg bg-green-50 border border-green-200">
            <CheckCircle :size="24" class="text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p class="font-medium text-green-900">{{ uploadResult.message }}</p>
              <p v-if="uploadResult.carsAdded" class="text-sm text-green-700 mt-1">Menambahkan {{ uploadResult.carsAdded }} mobil ke database</p>
            </div>
          </div>
          <div v-else class="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200">
            <AlertCircle :size="24" class="text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p class="font-medium text-red-900 mb-2">{{ uploadResult.message }}</p>
              <ul v-if="uploadResult.errors?.length" class="space-y-1">
                <li v-for="(err, i) in uploadResult.errors" :key="i" class="text-sm text-red-700">• {{ err }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Format Info -->
      <div class="card p-8 bg-white/95 backdrop-blur-sm">
        <h3 class="text-xl font-bold text-gray-900 mb-4">Format File Excel</h3>
        <div class="bg-gray-900 rounded-lg overflow-x-auto">
          <table class="w-full text-sm text-left font-mono text-gray-300">
            <thead class="text-xs uppercase bg-gray-800 text-gray-400">
              <tr>
                <th class="px-4 py-2">Kolom</th>
                <th class="px-4 py-2">Tipe</th>
                <th class="px-4 py-2">Keterangan</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-gray-700"><td class="px-4 py-3 text-primary-400">Model</td><td class="px-4 py-3">Text</td><td class="px-4 py-3">Toyota Fortuner 2024</td></tr>
              <tr class="border-b border-gray-700"><td class="px-4 py-3 text-primary-400">Category</td><td class="px-4 py-3">Text</td><td class="px-4 py-3">SUV / MPV / Sedan / Hatchback</td></tr>
              <tr class="border-b border-gray-700"><td class="px-4 py-3 text-primary-400">Price</td><td class="px-4 py-3">Text</td><td class="px-4 py-3">Rp 550.000.000</td></tr>
              <tr class="border-b border-gray-700"><td class="px-4 py-3 text-primary-400">ImageURLs</td><td class="px-4 py-3">Text (koma)</td><td class="px-4 py-3">url1.jpg, url2.jpg, url3.jpg</td></tr>
              <tr class="border-b border-gray-700"><td class="px-4 py-3 text-primary-400">VideoUrl</td><td class="px-4 py-3">YouTube ID</td><td class="px-4 py-3">dQw4w9WgXcQ</td></tr>
              <tr class="border-b border-gray-700"><td class="px-4 py-3 text-primary-400">Specs</td><td class="px-4 py-3">JSON</td><td class="px-4 py-3">{"engine":"2.7L","transmission":"Matic"}</td></tr>
              <tr class="border-b border-gray-700"><td class="px-4 py-3 text-primary-400">PromoText</td><td class="px-4 py-3">Text (Opsional)</td><td class="px-4 py-3">Promo spesial bulan ini!</td></tr>
              <tr><td class="px-4 py-3 text-primary-400">IsFeatured</td><td class="px-4 py-3">Boolean</td><td class="px-4 py-3">TRUE atau 1</td></tr>
            </tbody>
          </table>
        </div>
        <div class="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p class="text-sm text-yellow-800">
            <strong>⚠️ Peringatan:</strong> Upload file baru akan <strong>menghapus semua mobil lama</strong> dan menggantinya. Pastikan file berisi inventori lengkap.
          </p>
        </div>
      </div>

      <!-- Back to Home -->
      <div class="text-center">
        <NuxtLink to="/" class="inline-flex items-center gap-2 text-white hover:text-primary-300 transition-colors">
          ← Kembali ke Website
        </NuxtLink>
      </div>

    </div>
  </div>
</template>
