import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price)
}

export function calculateDiscount(originalPrice: number, salePrice: number): number {
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100)
}

export function getTimeAgo(date: string): string {
  const now = new Date()
  const past = new Date(date)
  const diffInMs = now.getTime() - past.getTime()
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24))

  if (diffInDays === 0) return "Today"
  if (diffInDays === 1) return "Yesterday"
  if (diffInDays < 7) return `${diffInDays} days ago`
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`
  return `${Math.floor(diffInDays / 30)} months ago`
}

export function getSeasonFromDate(date: Date = new Date()): string {
  const month = date.getMonth()
  if (month >= 2 && month <= 4) return "Spring"
  if (month >= 5 && month <= 7) return "Summer"
  if (month >= 8 && month <= 10) return "Fall"
  return "Winter"
}

export function getWeatherRecommendation(
  temperature: number,
  condition: string,
): {
  layers: string[]
  avoid: string[]
  perfect: string[]
} {
  if (temperature < 40) {
    return {
      layers: ["Heavy coat", "Sweater", "Scarf", "Gloves"],
      avoid: ["Shorts", "Tank tops", "Sandals"],
      perfect: ["Wool sweaters", "Boots", "Warm jackets"],
    }
  } else if (temperature < 60) {
    return {
      layers: ["Light jacket", "Long sleeves", "Jeans"],
      avoid: ["Heavy coats", "Shorts"],
      perfect: ["Cardigans", "Light sweaters", "Closed shoes"],
    }
  } else if (temperature < 75) {
    return {
      layers: ["Light cardigan", "T-shirt", "Light pants"],
      avoid: ["Heavy jackets", "Thick sweaters"],
      perfect: ["Light layers", "Comfortable shoes", "Breathable fabrics"],
    }
  } else {
    return {
      layers: ["Light fabrics", "Shorts", "Tank tops"],
      avoid: ["Heavy fabrics", "Dark colors", "Thick layers"],
      perfect: ["Breathable fabrics", "Light colors", "Sandals"],
    }
  }
}
