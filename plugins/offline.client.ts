export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') return

  const { $pwa } = useNuxtApp()

  if ($pwa) {
    $pwa.installPrompt = () => {
      console.log('PWA install prompt available')
    }
  }

  window.addEventListener('online', () => {
    console.log('Application is online')
  })

  window.addEventListener('offline', () => {
    console.log('Application is offline')
  })
})

