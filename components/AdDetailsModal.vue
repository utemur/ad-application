<template>
  <UModal v-if="ad" v-model="modalOpen" :ui="{ width: 'sm:max-w-2xl' }">
    <UCard>
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-semibold">Детали объявления</h3>
          <UButton
            color="gray"
            variant="ghost"
            icon="i-heroicons-x-mark"
            @click="close"
          />
        </div>
      </template>

      <div class="space-y-6">
        <div class="flex items-start gap-4">
          <UAvatar
            :src="ad.author.avatar"
            :alt="ad.author.name"
            size="lg"
          />
          <div class="flex-1">
            <h4 class="text-2xl font-bold text-gray-900 mb-2">
              {{ ad.title }}
            </h4>
            <p class="text-gray-600 mb-4">{{ ad.author.name }}</p>
            <div class="flex items-center gap-4">
              <UBadge
                :color="getPriorityColor(ad.priority)"
                variant="subtle"
              >
                Приоритет: {{ ad.priority }}
              </UBadge>
              <UBadge color="green" variant="subtle">
                Рейтинг: ⭐ {{ ad.rating }}
              </UBadge>
            </div>
          </div>
        </div>

        <div>
          <h5 class="font-semibold text-gray-900 mb-2">Описание</h5>
          <p class="text-gray-700">{{ ad.description }}</p>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <h5 class="font-semibold text-gray-900 mb-1">Категория</h5>
            <p class="text-gray-600">{{ ad.category }}</p>
          </div>
          <div>
            <h5 class="font-semibold text-gray-900 mb-1">Местоположение</h5>
            <p class="text-gray-600">{{ ad.location }}</p>
          </div>
          <div>
            <h5 class="font-semibold text-gray-900 mb-1">Даты</h5>
            <p class="text-gray-600">
              {{ formatDateRange(ad.startDate, ad.endDate) }}
            </p>
          </div>
          <div>
            <h5 class="font-semibold text-gray-900 mb-1">Длительность</h5>
            <p class="text-gray-600">{{ ad.duration }} {{ pluralizeDays(ad.duration) }}</p>
          </div>
        </div>

        <div>
          <h5 class="font-semibold text-gray-900 mb-3">Комментарии</h5>
          <div class="space-y-3 mb-4">
            <div
              v-for="comment in adComments"
              :key="comment.id"
              class="bg-gray-50 rounded-lg p-3"
            >
              <div class="flex items-center justify-between mb-1">
                <span class="font-medium text-sm">{{ comment.author }}</span>
                <span class="text-xs text-gray-500">{{ formatDate(comment.createdAt) }}</span>
              </div>
              <p class="text-sm text-gray-700">{{ comment.text }}</p>
            </div>
          </div>

          <div class="flex gap-2">
            <UInput
              v-model="newComment"
              placeholder="Добавить комментарий..."
              class="flex-1"
            />
            <UButton @click="addComment">
              Отправить
            </UButton>
          </div>
        </div>

        <div class="flex gap-2">
          <UButton
            color="primary"
            variant="solid"
            class="flex-1"
            @click="updateStatus('active')"
          >
            Активно
          </UButton>
          <UButton
            color="green"
            variant="outline"
            class="flex-1"
            @click="updateStatus('completed')"
          >
            Завершено
          </UButton>
          <UButton
            color="red"
            variant="outline"
            class="flex-1"
            @click="updateStatus('cancelled')"
          >
            Отменено
          </UButton>
        </div>
      </div>
    </UCard>
  </UModal>
</template>

<script setup lang="ts">
import type { Ad, AdComment } from '~/types/ad'

interface Props {
  ad: Ad | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: Ad | null]
}>()

const { saveState, getStateItem } = useOfflineStorage()
const modalOpen = ref(false)
const newComment = ref('')
const adComments = ref<AdComment[]>([])

const loadComments = () => {
  if (!props.ad) return

  const savedComments = getStateItem<AdComment[]>(`ad-${props.ad.id}-comments`, [])
  adComments.value = savedComments.length > 0
    ? savedComments
    : (props.ad.comments || [])
}

watch(() => props.ad, (newAd) => {
  modalOpen.value = newAd !== null
  if (newAd) {
    loadComments()
  }
}, { immediate: true })

watch(modalOpen, (isOpen) => {
  if (!isOpen) {
    emit('update:modelValue', null)
  }
})


const close = () => {
  emit('update:modelValue', null)
  newComment.value = ''
}

const addComment = () => {
  if (!newComment.value.trim() || !props.ad) return

  const comment: AdComment = {
    id: Date.now().toString(),
    text: newComment.value,
    author: 'Вы',
    createdAt: new Date().toISOString()
  }

  adComments.value.push(comment)
  saveState(`ad-${props.ad.id}-comments`, adComments.value)
  newComment.value = ''
}

const updateStatus = (status: 'active' | 'completed' | 'cancelled') => {
  if (!props.ad) return

  const updatedAd = { ...props.ad, status }
  saveState(`ad-${props.ad.id}-status`, status)
  emit('update:modelValue', updatedAd)
}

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

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const pluralizeDays = (count: number): string => {
  if (count === 1) return 'день'
  if (count >= 2 && count <= 4) return 'дня'
  return 'дней'
}
</script>

