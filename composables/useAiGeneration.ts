export const useAiGeneration = () => {
  const isGenerating = ref(false)

  const generateAdContent = async (prompt: string): Promise<string> => {
    isGenerating.value = true

    try {
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

      const templates = [
        `Подробное описание объявления: ${prompt}. Это объявление включает в себя все необходимые детали и требования для выполнения задачи.`,
        `На основе запроса "${prompt}" создано следующее объявление с полным описанием условий и ожиданий.`,
        `Объявление "${prompt}" содержит всю необходимую информацию для потенциальных исполнителей.`
      ]

      const randomTemplate = templates[Math.floor(Math.random() * templates.length)]
      return randomTemplate
    } finally {
      isGenerating.value = false
    }
  }

  return {
    isGenerating: readonly(isGenerating),
    generateAdContent
  }
}

