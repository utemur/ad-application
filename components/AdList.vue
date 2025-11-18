<template>
  <div class="container mx-auto px-4 py-6 max-w-7xl">
    <UAlert
      v-if="showOfflineMessage"
      color="orange"
      variant="soft"
      title="Приложение работает в офлайн режиме"
      description="Некоторые функции могут быть ограничены"
      class="mb-4"
    />

    <div class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Объявления</h1>
        <p class="text-gray-600">Найдите подходящее объявление для вас</p>
      </div>
      <UButton
        icon="i-heroicons-plus"
        @click="showCreateModal = true"
      >
        Создать
      </UButton>
    </div>

    <AdSearchAndFilters />

    <div class="mt-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-semibold text-gray-800">Недавние объявления</h2>
        <UButton
          variant="ghost"
          icon="i-heroicons-arrows-up-down"
          size="sm"
          @click="toggleSort"
        >
          Сортировка
        </UButton>
      </div>

      <div v-if="isLoading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="animate-pulse">
          <div class="bg-white rounded-lg p-6 h-48"></div>
        </div>
      </div>

      <div v-else-if="filteredAds.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">Объявления не найдены</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AdCard
          v-for="ad in sortedAds"
          :key="ad.id"
          :ad="ad"
          @click="openAdDetails(ad)"
        />
      </div>
    </div>

    <AdDetailsModal
      v-model="selectedAd"
      :ad="selectedAd"
    />

    <CreateAdModal
      v-model="showCreateModal"
      @created="handleAdCreated"
    />
  </div>
</template>

<script setup lang="ts">
import type { Ad } from '~/types/ad'

const { filteredAds, loadAds } = useAds()
const { showOfflineMessage } = useOnlineStatus()
const isLoading = ref(true)
const selectedAd = ref<Ad | null>(null)
const sortOrder = ref<'asc' | 'desc'>('desc')
const showCreateModal = ref(false)

const sortedAds = computed(() => {
  const ads = [...filteredAds.value]
  return ads.sort((a, b) => {
    if (sortOrder.value === 'asc') {
      return a.priority - b.priority
    }
    return b.priority - a.priority
  })
})

const toggleSort = () => {
  sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
}

const openAdDetails = (ad: Ad) => {
  selectedAd.value = ad
}

const handleAdCreated = (ad: Ad) => {
  selectedAd.value = ad
  showCreateModal.value = false
}

onMounted(async () => {
  await loadAds()
  isLoading.value = false
})
</script>

