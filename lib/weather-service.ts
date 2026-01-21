// Mock weather service for demonstration
// In production, this would integrate with a real weather API

export class WeatherService {
  static async getCurrentWeather(location = "New York"): Promise<{
    temperature: number
    condition: string
    humidity: number
    windSpeed: number
    location: string
    forecast: Array<{
      day: string
      high: number
      low: number
      condition: string
    }>
  }> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    return {
      temperature: 72,
      condition: "Partly Cloudy",
      humidity: 65,
      windSpeed: 8,
      location,
      forecast: [
        { day: "Today", high: 75, low: 62, condition: "Partly Cloudy" },
        { day: "Tomorrow", high: 78, low: 65, condition: "Sunny" },
        { day: "Wednesday", high: 71, low: 58, condition: "Rainy" },
        { day: "Thursday", high: 69, low: 55, condition: "Cloudy" },
        { day: "Friday", high: 73, low: 60, condition: "Sunny" },
      ],
    }
  }

  static getOutfitRecommendationsForWeather(
    temperature: number,
    condition: string,
  ): {
    recommended: string[]
    avoid: string[]
    accessories: string[]
  } {
    const recommendations = {
      recommended: [] as string[],
      avoid: [] as string[],
      accessories: [] as string[],
    }

    if (temperature < 50) {
      recommendations.recommended.push("Warm coat", "Sweater", "Long pants", "Closed shoes")
      recommendations.avoid.push("Shorts", "Tank tops", "Sandals")
      recommendations.accessories.push("Scarf", "Gloves", "Warm hat")
    } else if (temperature < 70) {
      recommendations.recommended.push("Light jacket", "Long sleeves", "Jeans")
      recommendations.avoid.push("Heavy coats", "Thick sweaters")
      recommendations.accessories.push("Light scarf", "Comfortable shoes")
    } else {
      recommendations.recommended.push("Light fabrics", "Breathable materials", "Comfortable shoes")
      recommendations.avoid.push("Heavy fabrics", "Dark colors in direct sun")
      recommendations.accessories.push("Sunglasses", "Light hat")
    }

    if (condition.toLowerCase().includes("rain")) {
      recommendations.accessories.push("Umbrella", "Waterproof jacket", "Water-resistant shoes")
    }

    if (condition.toLowerCase().includes("sunny")) {
      recommendations.accessories.push("Sunglasses", "Sun hat", "Sunscreen")
    }

    return recommendations
  }
}
