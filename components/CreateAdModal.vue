<template>
  <UModal v-if="props.modelValue" v-model="modalOpen" :ui="{ width: 'sm:max-w-2xl' }">
    <UCard>
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-semibold">Создать объявление</h3>
          <UButton
            color="gray"
            variant="ghost"
            icon="i-heroicons-x-mark"
            @click="close"
          />
        </div>
      </template>

      <div class="space-y-4">
        <UInput
          v-model="formData.title"
          label="Название"
          placeholder="Введите название объявления"
          required
        />

        <UTextarea
          v-model="formData.description"
          label="Описание"
          placeholder="Опишите ваше объявление..."
          :rows="4"
        />

        <div class="grid grid-cols-2 gap-4">
          <USelectMenu
            v-model="formData.category"
            :options="categoryOptions"
            label="Категория"
          />
          <UInput
            v-model="formData.location"
            label="Местоположение"
            placeholder="Город"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <UInput
            v-model="formData.startDate"
            type="date"
            label="Дата начала"
          />
          <UInput
            v-model="formData.endDate"
            type="date"
            label="Дата окончания"
          />
        </div>

        <div class="flex items-center gap-4">
          <UInput
            v-model.number="formData.priority"
            type="number"
            label="Приоритет"
            :min="1"
            :max="5"
            class="w-32"
          />
          <UInput
            v-model.number="formData.rating"
            type="number"
            label="Рейтинг"
            :min="1"
            :max="5"
            class="w-32"
          />
        </div>

        <UButton
          :loading="isGenerating"
          :disabled="!isFormValid"
          color="primary"
          block
          @click="generateWithAi"
        >
          <UIcon name="i-heroicons-sparkles" class="w-5 h-5 mr-2" />
          Сгенерировать с помощью AI
        </UButton>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <UButton variant="ghost" @click="close">
            Отмена
          </UButton>
          <UButton
            :disabled="!isFormValid"
            @click="createAd"
          >
            Создать
          </UButton>
        </div>
      </template>
    </UCard>
  </UModal>
</template>

<script setup lang="ts">
import type { Ad } from '~/types/ad'

const emit = defineEmits<{
  created: [ad: Ad]
  'update:modelValue': [value: boolean]
}>()

const props = defineProps<{
  modelValue: boolean
}>()

const { generateAdContent, isGenerating } = useAiGeneration()
const { ads } = useAds()

const modalOpen = ref(props.modelValue)

watch(() => props.modelValue, (newValue) => {
  modalOpen.value = newValue
})

watch(modalOpen, (isOpen) => {
  emit('update:modelValue', isOpen)
})

const formData = ref({
  title: '',
  description: '',
  category: '',
  location: '',
  startDate: '',
  endDate: '',
  priority: 3,
  rating: 4
})

const categoryOptions = [
  { label: 'Grocery Deliveries & so...', value: 'Grocery Deliveries & so...' },
  { label: 'Business project manag...', value: 'Business project manag...' },
  { label: 'Transportation', value: 'Transportation' },
  { label: 'Other', value: 'Other' }
]

const isFormValid = computed(() => {
  return formData.value.title.trim() !== '' &&
         formData.value.description.trim() !== '' &&
         formData.value.category !== '' &&
         formData.value.location !== ''
})

const generateWithAi = async () => {
  if (!formData.value.title) return

  const generated = await generateAdContent(formData.value.title)
  formData.value.description = generated
}

const createAd = () => {
  if (!isFormValid.value) return

  const newAd: Ad = {
    id: Date.now().toString(),
    title: formData.value.title,
    description: formData.value.description,
    author: {
      name: 'Вы',
      avatar: 'https://i.pravatar.cc/150?img=10'
    },
    category: formData.value.category,
    location: formData.value.location,
    startDate: formData.value.startDate,
    endDate: formData.value.endDate,
    duration: calculateDuration(formData.value.startDate, formData.value.endDate),
    priority: formData.value.priority,
    rating: formData.value.rating,
    status: 'active'
  }

  ads.value.push(newAd)
  emit('created', newAd)
  close()
}

const calculateDuration = (start: string, end: string): number => {
  if (!start || !end) return 1
  const startDate = new Date(start)
  const endDate = new Date(end)
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays || 1
}

const close = () => {
  formData.value = {
    title: '',
    description: '',
    category: '',
    location: '',
    startDate: '',
    endDate: '',
    priority: 3,
    rating: 4
  }
  modalOpen.value = false
}
</script>

