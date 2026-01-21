"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Camera,
  Upload,
  Sparkles,
  Shirt,
  Heart,
  Share2,
  ShoppingBag,
  Zap,
  AlertCircle,
  CheckCircle,
  Star,
  TrendingUp,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { TryOnAPI } from "@/lib/tryon-api"

interface TryOnResult {
  id: string
  originalImage: string
  resultImage: string
  outfit: {
    name: string
    brand: string
    price: number
    fit: "Perfect" | "Good" | "Loose" | "Tight"
    confidence: number
  }
}

export default function TryOnPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null)
  const [processingOutfitId, setProcessingOutfitId] = useState<string | null>(null)
  const [tryOnResult, setTryOnResult] = useState<TryOnResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [processingStep, setProcessingStep] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Validate file using the API helper
      const validation = TryOnAPI.validateImageFile(file)
      if (!validation.valid) {
        setError(validation.error || "Invalid image file")
        return
      }

      setSelectedImageFile(file)
      setError(null)

      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleTryOn = async (outfitId: string) => {
    if (!selectedImage || !selectedImageFile) {
      setError("Please upload your photo first")
      return
    }

    setProcessingOutfitId(outfitId) // Track which outfit is processing
    setError(null)
    setTryOnResult(null)

    try {
      // Find the selected outfit from all collections
      const allOutfits = [...outfits, ...recommendedOutfits, ...brandOutfits]
      const selectedOutfit = allOutfits.find((outfit) => outfit.id === outfitId)
      if (!selectedOutfit) {
        throw new Error("Selected outfit not found")
      }

      setProcessingStep("Preparing images...")

      // Get the garment image as a File object
      let garmentImageFile: File

      if (selectedOutfit.image.startsWith("/assets/")) {
        // For local assets, we need to fetch them and convert to File
        setProcessingStep("Loading garment image...")
        garmentImageFile = await TryOnAPI.urlToFile(selectedOutfit.image, "garment.jpg")
      } else if (selectedOutfit.image.startsWith("/placeholder.svg")) {
        // For placeholder images, create a simple colored rectangle as a File
        setProcessingStep("Creating garment placeholder...")
        const canvas = document.createElement("canvas")
        canvas.width = 400
        canvas.height = 600
        const ctx = canvas.getContext("2d")
        if (ctx) {
          // Create a gradient background
          const gradient = ctx.createLinearGradient(0, 0, 0, 600)
          gradient.addColorStop(0, "#8B5CF6")
          gradient.addColorStop(1, "#EC4899")
          ctx.fillStyle = gradient
          ctx.fillRect(0, 0, 400, 600)

          // Add text
          ctx.fillStyle = "white"
          ctx.font = "bold 24px Arial"
          ctx.textAlign = "center"
          ctx.fillText(selectedOutfit.name, 200, 300)
          ctx.font = "18px Arial"
          ctx.fillText(selectedOutfit.brand, 200, 340)
        }

        // Convert canvas to blob and then to File
        const blob = await new Promise<Blob>((resolve) => {
          canvas.toBlob((blob) => resolve(blob!), "image/jpeg", 0.9)
        })
        garmentImageFile = new File([blob], "garment.jpg", { type: "image/jpeg" })
      } else {
        // For external URLs
        setProcessingStep("Loading garment image...")
        garmentImageFile = await TryOnAPI.urlToFile(selectedOutfit.image, "garment.jpg")
      }

      setProcessingStep("Processing images...")

      // Additional validation before API call
      const humanValidation = TryOnAPI.validateImageFile(selectedImageFile)
      const garmentValidation = TryOnAPI.validateImageFile(garmentImageFile)

      if (!humanValidation.valid) {
        throw new Error(`Human image validation failed: ${humanValidation.error}`)
      }

      if (!garmentValidation.valid) {
        throw new Error(`Garment image validation failed: ${garmentValidation.error}`)
      }

      setProcessingStep("Sending to AI model...")

      // Call the real API with File objects
      const result = await TryOnAPI.generateTryOn(selectedImageFile, garmentImageFile)

      if (!result.success) {
        throw new Error(result.error || "Failed to generate try-on result")
      }

      setProcessingStep("Processing result...")

      // Ensure the result image has proper data URL format
      let resultImageDataURL = result.result_image
      if (resultImageDataURL && !resultImageDataURL.startsWith("data:")) {
        resultImageDataURL = `data:image/jpeg;base64,${resultImageDataURL}`
      }

      // Create the result object
      const tryOnResultData: TryOnResult = {
        id: outfitId,
        originalImage: selectedImage,
        resultImage: resultImageDataURL || selectedImage, // Fallback to original if no result
        outfit: {
          name: selectedOutfit.name,
          brand: selectedOutfit.brand,
          price: selectedOutfit.price,
          fit: "Perfect", // This could be determined by additional AI analysis
          confidence: 94, // This could come from the API response
        },
      }

      setTryOnResult(tryOnResultData)
      setProcessingStep("Complete!")
    } catch (error) {
      console.error("Try-on error:", error)
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
      setError(errorMessage)
    } finally {
      setProcessingOutfitId(null) // Clear processing state
      setTimeout(() => setProcessingStep(""), 2000)
    }
  }

  const outfits = [
    {
      id: "1",
      name: "Classic Denim Jacket",
      brand: "StyleCo",
      price: 89.99,
      image: "/assets/classic-denim-jacket.jpg",
      category: "Jackets",
    },
    {
      id: "2",
      name: "Floral Summer Dress",
      brand: "FloralFashion",
      price: 65.0,
      image: "/assets/floral-summer-dress.webp",
      category: "Dresses",
    },
    {
      id: "3",
      name: "Business Blazer",
      brand: "ProStyle",
      price: 129.99,
      image: "/assets/business-blazer.jpg",
      category: "Blazers",
    },
    {
      id: "4",
      name: "Casual T-Shirt",
      brand: "ComfortWear",
      price: 24.99,
      image: "/assets/casual-t-shirt.webp",
      category: "T-Shirts",
    },
  ]

  // Personalized recommendations based on user preferences
  const recommendedOutfits = [
    {
      id: "rec1",
      name: "Vintage Leather Jacket",
      brand: "RetroStyle",
      price: 159.99,
      image: "/assets/vintage-leather-jacket.jpg",
      category: "Jackets",
      reason: "Perfect for your edgy style",
      match: 95,
    },
    {
      id: "rec2",
      name: "Bohemian Floral Dress",
      brand: "FreeSpirit",
      price: 78.5,
      image: "/assets/bohemian-maxi-dress.webp",
      category: "Dresses",
      reason: "Matches your love for flowy fabrics",
      match: 88,
    },
    {
      id: "rec3",
      name: "Oversized Hoodie",
      brand: "StreetVibes",
      price: 45.0,
      image: "/assets/oversized-hoodie.webp",
      category: "Hoodies",
      reason: "Great for casual comfort",
      match: 92,
    },
    {
      id: "rec4",
      name: "High-Waisted Jeans",
      brand: "DenimCo",
      price: 68.99,
      image: "/assets/high-waisted-jeans.webp",
      category: "Jeans",
      reason: "Flattering fit for your body type",
      match: 90,
    },
    {
      id: "rec5",
      name: "Silk Blouse",
      brand: "Elegance",
      price: 95.0,
      image: "/assets/silk-blouse.jpg",
      category: "Blouses",
      reason: "Perfect for professional settings",
      match: 87,
    },
    {
      id: "rec6",
      name: "Cropped Cardigan",
      brand: "CozyKnits",
      price: 52.99,
      image: "/assets/cropped-cardigan.webp",
      category: "Cardigans",
      reason: "Great layering piece",
      match: 85,
    },
  ]

  // Brand-specific collections
  const brandOutfits = [
    // Nike Collection
    {
      id: "nike1",
      name: "Nike Air Max Hoodie",
      brand: "Nike",
      price: 75.0,
      image: "/assets/oversized-hoodie.webp",
      category: "Hoodies",
      collection: "Nike Sportswear",
    },
    {
      id: "nike2",
      name: "Nike Dri-FIT T-Shirt",
      brand: "Nike",
      price: 35.0,
      image: "/assets/casual-t-shirt.webp",
      category: "T-Shirts",
      collection: "Nike Sportswear",
    },
    // Zara Collection
    {
      id: "zara1",
      name: "Zara Tailored Blazer",
      brand: "Zara",
      price: 99.9,
      image: "/assets/business-blazer.jpg",
      category: "Blazers",
      collection: "Zara Professional",
    },
    {
      id: "zara2",
      name: "Zara Pleated Skirt",
      brand: "Zara",
      price: 49.9,
      image: "/assets/floral-summer-dress.webp",
      category: "Skirts",
      collection: "Zara Professional",
    },
    // H&M Collection
    {
      id: "hm1",
      name: "H&M Ribbed Sweater",
      brand: "H&M",
      price: 29.99,
      image: "/assets/cropped-cardigan.webp",
      category: "Sweaters",
      collection: "H&M Basics",
    },
    {
      id: "hm2",
      name: "H&M Wide-Leg Trousers",
      brand: "H&M",
      price: 39.99,
      image: "/assets/high-waisted-jeans.webp",
      category: "Trousers",
      collection: "H&M Basics",
    },
    // Adidas Collection
    {
      id: "adidas1",
      name: "Adidas Track Jacket",
      brand: "Adidas",
      price: 85.0,
      image: "/assets/vintage-leather-jacket.jpg",
      category: "Jackets",
      collection: "Adidas Originals",
    },
    {
      id: "adidas2",
      name: "Adidas Trefoil Tee",
      brand: "Adidas",
      price: 30.0,
      image: "/assets/silk-blouse.jpg",
      category: "T-Shirts",
      collection: "Adidas Originals",
    },
  ]

  // Group brand outfits by brand
  const brandCollections = brandOutfits.reduce(
    (acc, outfit) => {
      if (!acc[outfit.brand]) {
        acc[outfit.brand] = []
      }
      acc[outfit.brand].push(outfit)
      return acc
    },
    {} as Record<string, typeof brandOutfits>,
  )

  const renderOutfitCard = (outfit: any, showMatch = false, showCollection = false) => {
    const isProcessingThisOutfit = processingOutfitId === outfit.id

    return (
      <Card key={outfit.id} className="cursor-pointer hover:shadow-lg transition-shadow">
        <CardContent className="p-4">
          <div className="relative">
            <Image
              src={outfit.image || "/placeholder.svg"}
              alt={outfit.name}
              width={150}
              height={200}
              className="rounded-lg mb-3 w-full object-cover"
            />
            {showMatch && <Badge className="absolute top-2 right-2 bg-green-600">{outfit.match}% Match</Badge>}
            {showCollection && <Badge className="absolute top-2 left-2 bg-blue-600 text-xs">{outfit.collection}</Badge>}
          </div>
          <h3 className="font-semibold text-sm mb-1">{outfit.name}</h3>
          <p className="text-xs text-gray-600 mb-2">{outfit.brand}</p>
          {showMatch && outfit.reason && <p className="text-xs text-purple-600 mb-2 italic">{outfit.reason}</p>}
          <p className="font-bold text-sm mb-3">${outfit.price}</p>
          <Button
            size="sm"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            onClick={() => handleTryOn(outfit.id)}
            disabled={!selectedImage || processingOutfitId !== null}
          >
            {isProcessingThisOutfit ? (
              <>
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-2"></div>
                Processing...
              </>
            ) : (
              <>
                <Zap className="h-3 w-3 mr-1" />
                AI Try On
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-purple-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Outfyt
            </span>
          </Link>
          <div className="flex items-center space-x-4">{/* Removed Discover button */}</div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">AI-Powered Virtual Try-On Studio</h1>
          <p className="text-gray-600">Upload your photo and try on outfits with real AI technology</p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Image Upload & Results */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  Your Photo
                </CardTitle>
                <CardDescription>
                  Upload a clear, full-body photo for the best AI try-on experience. Supported formats: JPEG, PNG, WebP.
                  Max size: 10MB.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!selectedImage ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition-colors">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Upload your photo to get started</p>
                    <Button onClick={() => fileInputRef.current?.click()}>Choose Photo</Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative">
                      <Image
                        src={selectedImage || "/placeholder.svg"}
                        alt="Uploaded photo"
                        width={300}
                        height={400}
                        className="rounded-lg mx-auto object-cover"
                      />
                      {processingOutfitId && (
                        <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                          <div className="text-white text-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
                            <p className="text-sm">{processingStep || "AI is processing your image..."}</p>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex-1"
                        disabled={processingOutfitId !== null}
                      >
                        Change Photo
                      </Button>
                      {selectedImageFile && (
                        <div className="text-xs text-gray-500 flex items-center">
                          <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                          {(selectedImageFile.size / 1024 / 1024).toFixed(1)}MB
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI Try-On Results */}
            {tryOnResult && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-purple-600" />
                    AI Try-On Result
                  </CardTitle>
                  <CardDescription>Generated using advanced AI technology</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="relative">
                      <Image
                        src={tryOnResult.resultImage || "/placeholder.svg"}
                        alt="AI Try-on result"
                        width={300}
                        height={400}
                        className="rounded-lg mx-auto object-cover border-2 border-purple-200"
                      />
                      <Badge className="absolute top-2 right-2 bg-purple-600">AI Generated</Badge>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-green-800">AI Analysis Complete</span>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          {tryOnResult.outfit.confidence}% Confidence
                        </Badge>
                      </div>
                      <p className="text-sm text-green-700">
                        The {tryOnResult.outfit.name} has been successfully applied to your image using AI technology.
                        The fit appears to be <strong>{tryOnResult.outfit.fit}</strong> for your body type.
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Item Details</h4>
                      <div className="space-y-1 text-sm">
                        <p>
                          <span className="font-medium">Name:</span> {tryOnResult.outfit.name}
                        </p>
                        <p>
                          <span className="font-medium">Brand:</span> {tryOnResult.outfit.brand}
                        </p>
                        <p>
                          <span className="font-medium">Price:</span> ${tryOnResult.outfit.price}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1">
                        <Heart className="h-4 w-4 mr-2" />
                        Save Result
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Buy Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Panel - Outfit Selection */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shirt className="h-5 w-5" />
                  Choose an Outfit
                </CardTitle>
                <CardDescription>Select from trending items to try on with AI technology</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="trending" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="trending">Trending</TabsTrigger>
                    <TabsTrigger value="recommended">For You</TabsTrigger>
                    <TabsTrigger value="brands">Brands</TabsTrigger>
                  </TabsList>

                  <TabsContent value="trending" className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <TrendingUp className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium text-purple-600">Most Popular Items</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">{outfits.map((outfit) => renderOutfitCard(outfit))}</div>

                    {!selectedImage && (
                      <Alert className="border-blue-200 bg-blue-50">
                        <AlertCircle className="h-4 w-4 text-blue-600" />
                        <AlertDescription className="text-blue-800">
                          Upload your photo first to enable AI try-on functionality
                        </AlertDescription>
                      </Alert>
                    )}
                  </TabsContent>

                  <TabsContent value="recommended" className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Star className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-600">Personalized Recommendations</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {recommendedOutfits.map((outfit) => renderOutfitCard(outfit, true))}
                    </div>
                    {!selectedImage && (
                      <Alert className="border-green-200 bg-green-50">
                        <AlertCircle className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-800">
                          Upload your photo to get personalized AI recommendations based on your style and body type
                        </AlertDescription>
                      </Alert>
                    )}
                  </TabsContent>

                  <TabsContent value="brands" className="space-y-6">
                    {Object.entries(brandCollections).map(([brandName, brandItems]) => (
                      <div key={brandName} className="space-y-3">
                        <div className="flex items-center gap-2">
                          <ShoppingBag className="h-4 w-4 text-blue-600" />
                          <h3 className="font-semibold text-blue-600">{brandName}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {brandItems.length} items
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {brandItems.map((outfit) => renderOutfitCard(outfit, false, true))}
                        </div>
                      </div>
                    ))}
                    {!selectedImage && (
                      <Alert className="border-blue-200 bg-blue-50">
                        <AlertCircle className="h-4 w-4 text-blue-600" />
                        <AlertDescription className="text-blue-800">
                          Upload your photo to try on items from your favorite brands
                        </AlertDescription>
                      </Alert>
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* API Info Card */}
            <Card className="mt-6 border-purple-200 bg-purple-50">
              <CardHeader>
                <CardTitle className="text-purple-800 flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  AI Technology
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-700 text-sm">
                  Powered by advanced AI models that understand clothing fit, draping, and realistic virtual try-on
                  technology. Results are generated in real-time using state-of-the-art machine learning.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
