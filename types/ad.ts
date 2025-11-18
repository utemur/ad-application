export interface AdAuthor {
  name: string
  avatar: string
}

export interface Ad {
  id: string
  title: string
  description: string
  author: AdAuthor
  category: string
  location: string
  startDate: string
  endDate: string
  duration: number
  priority: number
  rating: number
  status: 'active' | 'completed' | 'cancelled'
  comments?: AdComment[]
}

export interface AdComment {
  id: string
  text: string
  author: string
  createdAt: string
}

export interface AdFilters {
  searchQuery: string
  category: string
  location: string
  dateRange: { start: string; end: string } | null
}

