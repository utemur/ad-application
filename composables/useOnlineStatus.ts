import { useOnline } from '@vueuse/core'

export const useOnlineStatus = () => {
  const isOnline = useOnline()

  const showOfflineMessage = ref(false)

  watch(isOnline, (online) => {
    if (!online) {
      showOfflineMessage.value = true
      setTimeout(() => {
        showOfflineMessage.value = false
      }, 3000)
    }
  })

  return {
    isOnline: readonly(isOnline),
    showOfflineMessage: readonly(showOfflineMessage)
  }
}

