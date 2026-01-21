export interface TryOnRequest {
  human_image: File
  garment_image: File
}

export interface TryOnResponse {
  success: boolean
  result_image?: string
  error?: string
}

export class TryOnAPI {
  // The correct API endpoint for the virtual try-on service
  private static readonly API_URL = "https://"

  static async generateTryOn(humanImageFile: File, garmentImageFile: File): Promise<TryOnResponse> {
    try {
      console.log("Starting try-on generation with real API...")
      console.log("Human image file:", humanImageFile.name, humanImageFile.size, "bytes")
      console.log("Garment image file:", garmentImageFile.name, garmentImageFile.size, "bytes")

      // Convert images to proper format before sending
      const processedHumanImage = await this.processImageFile(humanImageFile, "human_image")
      const processedGarmentImage = await this.processImageFile(garmentImageFile, "garment_image")

      // Create FormData for the API request
      const formData = new FormData()
      formData.append("humanimage", processedHumanImage)
      formData.append("garmentimage", processedGarmentImage)

      console.log("Sending FormData request to:", this.API_URL)

      // Make the API request with FormData
      const response = await fetch(this.API_URL, {
        method: "POST",
        body: formData, // No Content-Type header needed - browser sets it automatically for FormData
      })

      console.log("Response status:", response.status)
      console.log("Response headers:", Object.fromEntries(response.headers.entries()))

      if (!response.ok) {
        const errorText = await response.text()
        console.error("API Error Response:", errorText)
        throw new Error(`API request failed: ${response.status} ${response.statusText}. Response: ${errorText}`)
      }

      const result = await response.json()
      console.log("API Response received successfully")

      // Extract the result image from the response
      let resultImage = null
      if (result.data && Array.isArray(result.data) && result.data.length > 0) {
        resultImage = result.data[0]
      } else if (result.output) {
        resultImage = result.output
      } else if (result.result_image) {
        resultImage = result.result_image
      } else if (result.image) {
        resultImage = result.image
      }

      if (!resultImage) {
        console.error("No result image found in response:", result)
        throw new Error("No result image found in API response")
      }

      // Return the successful response
      return {
        success: true,
        result_image: resultImage,
      }
    } catch (error) {
      console.error("Try-on API error:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error occurred",
      }
    }
  }

  // Process image file to ensure proper format and compatibility
  private static async processImageFile(file: File, purpose: string): Promise<File> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      const img = new Image()

      img.onload = () => {
        try {
          // Set canvas dimensions
          canvas.width = img.width
          canvas.height = img.height

          // Fill with white background to handle transparency
          if (ctx) {
            ctx.fillStyle = "white"
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            // Draw the image on top
            ctx.drawImage(img, 0, 0)
          }

          // Convert to blob with JPEG format (no transparency)
          canvas.toBlob(
            (blob) => {
              if (blob) {
                const processedFile = new File([blob], `${purpose}.jpg`, {
                  type: "image/jpeg",
                  lastModified: Date.now(),
                })
                resolve(processedFile)
              } else {
                reject(new Error("Failed to process image"))
              }
            },
            "image/jpeg",
            0.9, // High quality
          )
        } catch (error) {
          console.error("Error processing image:", error)
          // If processing fails, return original file
          resolve(file)
        }
      }

      img.onerror = () => {
        console.error("Error loading image for processing")
        // If loading fails, return original file
        resolve(file)
      }

      // Set crossOrigin to handle CORS issues
      img.crossOrigin = "anonymous"

      // Create object URL for the file
      const objectURL = URL.createObjectURL(file)
      img.src = objectURL

      // Clean up object URL after a delay
      setTimeout(() => {
        URL.revokeObjectURL(objectURL)
      }, 5000)
    })
  }

  // Helper method to convert a data URL to a File object
  static dataURLToFile(dataURL: string, filename: string): File {
    const arr = dataURL.split(",")
    const mime = arr[0].match(/:(.*?);/)?.[1] || "image/jpeg"
    const bstr = atob(arr[1])
    let n = bstr.length
    const u8arr = new Uint8Array(n)

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n)
    }

    return new File([u8arr], filename, { type: mime })
  }

  // Helper method to convert a URL to a File object
  static async urlToFile(url: string, filename: string): Promise<File> {
    try {
      const response = await fetch(url)
      const blob = await response.blob()

      // Process the blob to ensure it's in the right format
      const file = new File([blob], filename, { type: blob.type || "image/jpeg" })
      return await this.processImageFile(file, filename.split(".")[0])
    } catch (error) {
      console.error("Failed to convert URL to File:", error)
      throw new Error("Failed to load image from URL")
    }
  }

  // Helper method to convert a file to a data URL (for preview purposes)
  static async fileToDataURL(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  // Helper method to validate image file
  static validateImageFile(file: File): { valid: boolean; error?: string } {
    // Check file type
    if (!file.type.startsWith("image/")) {
      return { valid: false, error: "File must be an image" }
    }

    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      return { valid: false, error: "Image file size must be less than 10MB" }
    }

    // Check for supported formats
    const supportedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
    if (!supportedTypes.includes(file.type)) {
      return { valid: false, error: "Supported formats: JPEG, PNG, WebP" }
    }

    return { valid: true }
  }
}
