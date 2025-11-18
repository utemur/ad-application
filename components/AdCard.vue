<template>
  <UCard
    class="cursor-pointer hover:shadow-lg transition-shadow"
    @click="$emit('click')"
  >
    <div class="flex items-start gap-4">
      <UAvatar
        :src="ad.author.avatar"
        :alt="ad.author.name"
        size="md"
      />

      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between mb-2">
          <h3 class="font-semibold text-gray-900 truncate">
            {{ ad.author.name }}
          </h3>
          <div class="flex items-center gap-2 flex-shrink-0">
            <UBadge
              :color="getPriorityColor(ad.priority)"
              variant="subtle"
              size="sm"
            >
              {{ ad.priority }}
            </UBadge>
            <UBadge color="green" variant="subtle" size="sm">
              ⭐ {{ ad.rating }}
            </UBadge>
          </div>
        </div>

        <h4 class="font-medium text-lg text-gray-800 mb-2">
          {{ ad.title }}
        </h4>

        <div class="space-y-1 text-sm text-gray-600">
          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-user-group" class="w-4 h-4" />
            <span class="truncate">{{ ad.category }}</span>
          </div>

          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-map-pin" class="w-4 h-4" />
            <span>{{ ad.location }}</span>
          </div>

          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-calendar" class="w-4 h-4" />
            <span>{{ formatDateRange(ad.startDate, ad.endDate) }}</span>
          </div>

          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-clock" class="w-4 h-4" />
            <span>{{ ad.duration }} {{ pluralizeDays(ad.duration) }}</span>
          </div>
        </div>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { Ad } from '~/types/ad'

interface Props {
  ad: Ad
}

defineProps<Props>()
defineEmits<{
  click: []
}>()

const getPriorityColor = (priority: number): string => {
  if (priority >= 5) return 'red'
  if (priority >= 3) return 'orange'
  return 'yellow'
}

const formatDateRange = (start: string, end: string): string => {
  const startDate = new Date(start)
  const endDate = new Date(end)
  const startFormatted = startDate.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit'
  })
  const endFormatted = endDate.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
  return `${startFormatted} - ${endFormatted}`
}

const pluralizeDays = (count: number): string => {
  if (count === 1) return 'день'
  if (count >= 2 && count <= 4) return 'дня'
  return 'дней'
}
</script>

