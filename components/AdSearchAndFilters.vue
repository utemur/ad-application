<template>
  <div class="bg-white rounded-lg shadow-sm p-4 mb-6">
    <div class="flex flex-col md:flex-row gap-4">
      <div class="flex-1">
        <UInput
          v-model="filters.searchQuery"
          placeholder="Поиск объявлений..."
          icon="i-heroicons-magnifying-glass"
          size="lg"
          class="w-full"
        />
      </div>

      <USelectMenu
        v-model="filters.category"
        :options="categoryOptions"
        placeholder="Категория"
        class="w-full md:w-48"
      />

      <USelectMenu
        v-model="filters.location"
        :options="locationOptions"
        placeholder="Местоположение"
        class="w-full md:w-48"
      />

      <UButton
        variant="outline"
        icon="i-heroicons-funnel"
        @click="showFilters = !showFilters"
      >
        Фильтры
      </UButton>
    </div>

    <UCard v-if="showFilters" class="mt-4">
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Диапазон дат
          </label>
          <div class="flex gap-2">
            <UInput
              v-model="dateStart"
              type="date"
              placeholder="Начало"
              class="flex-1"
            />
            <UInput
              v-model="dateEnd"
              type="date"
              placeholder="Конец"
              class="flex-1"
            />
          </div>
        </div>

        <div class="flex justify-end gap-2">
          <UButton variant="ghost" @click="clearFilters">
            Сбросить
          </UButton>
          <UButton @click="applyFilters">
            Применить
          </UButton>
        </div>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
const { filters, categories, locations } = useAds()
const showFilters = ref(false)
const dateStart = ref('')
const dateEnd = ref('')

const categoryOptions = computed(() => [
  { label: 'Все категории', value: '' },
  ...categories.value.map(cat => ({ label: cat, value: cat }))
])

const locationOptions = computed(() => [
  { label: 'Все местоположения', value: '' },
  ...locations.value.map(loc => ({ label: loc, value: loc }))
])

const applyFilters = () => {
  if (dateStart.value && dateEnd.value) {
    filters.value.dateRange = {
      start: dateStart.value,
      end: dateEnd.value
    }
  } else {
    filters.value.dateRange = null
  }
  showFilters.value = false
}

const clearFilters = () => {
  filters.value.searchQuery = ''
  filters.value.category = ''
  filters.value.location = ''
  filters.value.dateRange = null
  dateStart.value = ''
  dateEnd.value = ''
  showFilters.value = false
}
</script>

