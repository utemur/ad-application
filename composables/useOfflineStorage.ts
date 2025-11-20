export const useOfflineStorage = () => {
  const storageKey = 'ad-app-state'

  const getState = (): Record<string, unknown> => {
    if (typeof window === 'undefined') return {}

    try {
      const stored = localStorage.getItem(storageKey)
      return stored ? JSON.parse(stored) : {}
    } catch (error) {
      console.error('Failed to get state:', error)
      return {}
    }
  }

  const saveState = (key: string, data: unknown) => {
    if (typeof window === 'undefined') return

    try {
      const currentState = getState()
      currentState[key] = data
      localStorage.setItem(storageKey, JSON.stringify(currentState))
    } catch (error) {
      console.error('Failed to save state:', error)
    }
  }

  const getStateItem = <T>(key: string, defaultValue: T): T => {
    const state = getState()
    return state[key] !== undefined ? state[key] : defaultValue
  }

  const clearState = () => {
    if (typeof window === 'undefined') return
    localStorage.removeItem(storageKey)
  }

  return {
    saveState,
    getState,
    getStateItem,
    clearState
  }
}

