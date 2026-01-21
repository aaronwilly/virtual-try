export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  preferences: {
    style: string[]
    bodyType: string
    size: {
      top: string
      bottom: string
      dress: string
      shoes: string
    }
  }
}

export interface WardrobeItem {
  id: string
  name: string
  category: string
  color: string
  season: string
  image: string
  lastWorn: string
  timesWorn: number
  price?: number
  brand?: string
  tags: string[]
}

export interface Outfit {
  id: string
  name: string
  items: string[] // WardrobeItem IDs
  occasion: string
  weather: string
  image: string
  rating?: number
  lastWorn?: string
}

export interface TryOnSession {
  id: string
  userId: string
  originalImage: string
  resultImage: string
  outfitId: string
  timestamp: Date
  fitAnalysis: {
    fit: "Perfect" | "Good" | "Loose" | "Tight"
    confidence: number
    recommendations: string[]
  }
}

export interface Product {
  id: string
  name: string
  brand: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  image: string
  category: string
  colors: string[]
  sizes: string[]
  description: string
  trending?: boolean
  sale?: boolean
}

export interface WeatherData {
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  location: string
  forecast: {
    day: string
    high: number
    low: number
    condition: string
  }[]
}

export interface AIAnalysis {
  bodyMeasurements: {
    chest: number
    waist: number
    hips: number
    height: number
    weight?: number
  }
  skinTone: string
  bodyType: "pear" | "apple" | "hourglass" | "rectangle" | "inverted-triangle"
  recommendations: {
    styles: string[]
    colors: string[]
    fits: string[]
  }
}

export interface Recommendation {
  id: string
  type: "outfit" | "item" | "style"
  title: string
  description: string
  items: Product[]
  confidence: number
  reason: string
  occasion?: string
  weather?: string
}
