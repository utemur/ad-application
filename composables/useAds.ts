import type { Ad, AdFilters } from '~/types/ad'

export const useAds = () => {
  const ads = useState<Ad[]>('ads', () => [])
  const filters = useState<AdFilters>('filters', () => ({
    searchQuery: '',
    category: '',
    location: '',
    dateRange: null
  }))

  const generateAdContent = async (prompt: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return `AI generated content for: ${prompt}. This is a detailed description of the ad based on the user's request.`
  }

  const loadAds = async () => {
    if (ads.value.length > 0) return

    const mockAds: Ad[] = [
      {
        id: '1',
        title: 'Drive me home from the airport',
        description: 'Need a reliable driver to pick me up from Tallinn airport',
        author: {
          name: 'Sophia Williams',
          avatar: 'https://i.pravatar.cc/150?img=1'
        },
        category: 'Grocery Deliveries & so...',
        location: 'Tallinn',
        startDate: '2025-05-25',
        endDate: '2025-05-28',
        duration: 4,
        priority: 5,
        rating: 5,
        status: 'active'
      },
      {
        id: '2',
        title: 'Pick up groceries on Saturday',
        description: 'Looking for someone to help with grocery shopping this weekend',
        author: {
          name: 'Liam Johnson',
          avatar: 'https://i.pravatar.cc/150?img=2'
        },
        category: 'Grocery Deliveries & so...',
        location: 'Tallinn',
        startDate: '2025-05-25',
        endDate: '2025-05-28',
        duration: 4,
        priority: 3,
        rating: 4,
        status: 'active'
      },
      {
        id: '3',
        title: 'Attend the conference next week',
        description: 'Need assistance with conference attendance and logistics',
        author: {
          name: 'Emma Brown',
          avatar: 'https://i.pravatar.cc/150?img=3'
        },
        category: 'Business project manag...',
        location: 'Tallinn',
        startDate: '2025-05-25',
        endDate: '2025-05-28',
        duration: 4,
        priority: 2,
        rating: 3,
        status: 'active'
      }
    ]

    ads.value = mockAds
  }

  const filteredAds = computed(() => {
    let result = [...ads.value]

    if (filters.value.searchQuery) {
      const query = filters.value.searchQuery.toLowerCase()
      result = result.filter(ad =>
        ad.title.toLowerCase().includes(query) ||
        ad.description.toLowerCase().includes(query) ||
        ad.author.name.toLowerCase().includes(query)
      )
    }

    if (filters.value.category) {
      result = result.filter(ad => ad.category === filters.value.category)
    }

    if (filters.value.location) {
      result = result.filter(ad => ad.location === filters.value.location)
    }

    if (filters.value.dateRange) {
      result = result.filter(ad => {
        const adStart = new Date(ad.startDate)
        const adEnd = new Date(ad.endDate)
        const filterStart = new Date(filters.value.dateRange!.start)
        const filterEnd = new Date(filters.value.dateRange!.end)
        return (adStart >= filterStart && adStart <= filterEnd) ||
               (adEnd >= filterStart && adEnd <= filterEnd) ||
               (adStart <= filterStart && adEnd >= filterEnd)
      })
    }

    return result
  })

  const categories = computed(() => {
    return Array.from(new Set(ads.value.map(ad => ad.category)))
  })

  const locations = computed(() => {
    return Array.from(new Set(ads.value.map(ad => ad.location)))
  })

  return {
    ads: readonly(ads),
    filters,
    filteredAds,
    categories,
    locations,
    loadAds,
    generateAdContent
  }
}

