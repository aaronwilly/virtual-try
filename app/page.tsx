import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Shirt, Cloud, Heart, ShoppingBag, Zap, Camera, Star } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-purple-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Outfyt
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/try-on" className="text-gray-600 hover:text-purple-600 transition-colors">
              Try On
            </Link>
            <Button asChild>
              <Link href="/try-on">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-pink-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-lg">
            AI-Powered Fashion Technology
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
            Try it before you touch it
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Outfyt uses advanced AI and AR to help you see how clothes actually look and fit before purchasing. Make
            smarter fashion decisions with realistic virtual try-ons.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              asChild
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 text-lg px-8 py-4"
            >
              <Link href="/try-on">Start Virtual Try-On</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="hover:bg-purple-50 transform hover:scale-105 transition-all duration-200 text-lg px-8 py-4 border-2"
            >
              <Link href="/try-on">Explore AI Try-On</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Fashion Showcase Section - Simplified */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">Experience the Future of Fashion</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how our AI technology transforms the way you shop for clothes with realistic virtual try-ons.
            </p>
          </div>

          {/* Simple Fashion Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 mb-4 group-hover:scale-105 transition-transform duration-300">
                <Camera className="h-16 w-16 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Upload Photo</h3>
                <p className="text-gray-600">Take or upload a clear photo of yourself</p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-8 mb-4 group-hover:scale-105 transition-transform duration-300">
                <Shirt className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Choose Outfit</h3>
                <p className="text-gray-600">Select from thousands of clothing items</p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 mb-4 group-hover:scale-105 transition-transform duration-300">
                <Zap className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">AI Processing</h3>
                <p className="text-gray-600">Our AI creates realistic try-on results</p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-8 mb-4 group-hover:scale-105 transition-transform duration-300">
                <Star className="h-16 w-16 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">See Results</h3>
                <p className="text-gray-600">View how clothes look and fit on you</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Why Outfyt is Different</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 bg-gradient-to-br from-purple-50 to-white">
              <CardHeader className="text-center p-8">
                <Zap className="h-16 w-16 text-purple-600 mb-6 mx-auto" />
                <CardTitle className="text-xl mb-4">Smart Fit Estimation</CardTitle>
                <CardDescription className="text-base">
                  AI-powered body recognition analyzes your measurements for accurate fit predictions
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 bg-gradient-to-br from-pink-50 to-white">
              <CardHeader className="text-center p-8">
                <Sparkles className="h-16 w-16 text-pink-600 mb-6 mx-auto" />
                <CardTitle className="text-xl mb-4">Realistic AR Try-On</CardTitle>
                <CardDescription className="text-base">
                  Advanced AR technology that shows how clothes actually drape and fit on your body
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 bg-gradient-to-br from-red-50 to-white">
              <CardHeader className="text-center p-8">
                <Heart className="h-16 w-16 text-red-500 mb-6 mx-auto" />
                <CardTitle className="text-xl mb-4">Personalized Recommendations</CardTitle>
                <CardDescription className="text-base">
                  Get outfit suggestions based on your style, body type, and occasion
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 bg-gradient-to-br from-blue-50 to-white">
              <CardHeader className="text-center p-8">
                <Shirt className="h-16 w-16 text-blue-600 mb-6 mx-auto" />
                <CardTitle className="text-xl mb-4">Smart Outfit Analysis</CardTitle>
                <CardDescription className="text-base">
                  AI analyzes how different outfits look on you for better fashion decisions
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 bg-gradient-to-br from-green-50 to-white">
              <CardHeader className="text-center p-8">
                <Cloud className="h-16 w-16 text-green-600 mb-6 mx-auto" />
                <CardTitle className="text-xl mb-4">Weather Integration</CardTitle>
                <CardDescription className="text-base">
                  Get outfit suggestions based on weather conditions and your mood
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 bg-gradient-to-br from-orange-50 to-white">
              <CardHeader className="text-center p-8">
                <ShoppingBag className="h-16 w-16 text-orange-600 mb-6 mx-auto" />
                <CardTitle className="text-xl mb-4">Try Before You Buy</CardTitle>
                <CardDescription className="text-base">
                  See exactly how clothes will look on you before making any purchase decisions
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-r from-purple-100 via-pink-50 to-purple-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <span className="text-3xl font-bold text-white">1</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Upload or Capture</h3>
              <p className="text-lg text-gray-600">Take a photo or use live AR to start your virtual try-on session</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <span className="text-3xl font-bold text-white">2</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">AI Analysis</h3>
              <p className="text-lg text-gray-600">
                Our AI analyzes your body type and measurements for accurate fitting
              </p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <span className="text-3xl font-bold text-white">3</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">See & Decide</h3>
              <p className="text-lg text-gray-600">View realistic results and make confident fashion choices</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Trusted by Thousands</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-5xl font-bold text-purple-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                10K+
              </div>
              <p className="text-xl text-gray-600">Happy Users</p>
            </div>
            <div className="group">
              <div className="text-5xl font-bold text-pink-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                50K+
              </div>
              <p className="text-xl text-gray-600">Try-Ons Completed</p>
            </div>
            <div className="group">
              <div className="text-5xl font-bold text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                500+
              </div>
              <p className="text-xl text-gray-600">Partner Brands</p>
            </div>
            <div className="group">
              <div className="text-5xl font-bold text-green-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                94%
              </div>
              <p className="text-xl text-gray-600">Accuracy Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-16 text-white max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Shopping Experience?</h2>
            <p className="text-xl mb-10 opacity-90">
              Join thousands of users making smarter fashion decisions with Outfyt
            </p>
            <Button
              size="lg"
              className="bg-white text-purple-600 hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 text-lg px-8 py-4"
              asChild
            >
              <Link href="/try-on">Start Your Virtual Try-On</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <Sparkles className="h-8 w-8 text-purple-400" />
            <span className="text-2xl font-bold">Outfyt</span>
          </div>
          <div className="text-center text-gray-400">
            <p>&copy; 2024 Outfyt. All rights reserved.</p>
            <p className="mt-2">Making fashion decisions smarter, one try-on at a time.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
