import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Stethoscope, Camera, MessageSquare } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200">
                <Shield className="w-3 h-3 mr-1" />
                AI Technology
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Early Detection
                <span className="text-emerald-600 block">Saves Lives</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Advanced AI-powered skin cancer detection platform. Upload images, get instant analysis, and receive
                professional guidance from our intelligent medical assistant.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                <Link href="/chat">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Start Analysis
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
              >
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-emerald-100">
              <img
                src="/justforYou.png"
                alt="Medical professional using AI for skin analysis"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Advanced AI-Powered Detection</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform combines cutting-edge artificial intelligence with medical expertise to provide accurate skin
              cancer screening and early detection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-emerald-100 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle className="text-emerald-900">Image Analysis</CardTitle>
                <CardDescription>
                  Upload high-quality images for instant AI-powered analysis using advanced computer vision
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-emerald-100 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Stethoscope className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle className="text-emerald-900">Medical Guidance</CardTitle>
                <CardDescription>
                  Receive professional recommendations and guidance based on AI analysis results
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-emerald-100 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle className="text-emerald-900">Interactive Chat</CardTitle>
                <CardDescription>
                  Engage with our AI assistant for personalized consultations and follow-up questions
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-emerald-600">95%</div>
              <div className="text-gray-600">Detection Accuracy</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-emerald-600">Regular</div>
              <div className="text-gray-600">Images Analyzed</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-emerald-600">24/7</div>
              <div className="text-gray-600">Available Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Take Control of Your Skin Health Today</h2>
            <p className="text-xl text-emerald-100">
              Early detection is key to successful treatment. Start your skin health journey with our AI-powered
              platform.
            </p>
            <Button asChild size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
              <Link href="/register">Get Started Free</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Shield className="w-6 h-6 text-emerald-400" />
                <span className="text-xl font-bold">SkinAI</span>
              </div>
              <p className="text-gray-400">
                Advanced AI-powered skin cancer detection platform for early diagnosis and prevention.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Platform</h3>
              <div className="space-y-2 text-gray-400">
                <Link href="/chat" className="block hover:text-white transition-colors">
                  AI Analysis
                </Link>
                <Link href="/about" className="block hover:text-white transition-colors">
                  About Us
                </Link>
                <Link href="/contact" className="block hover:text-white transition-colors">
                  Contact
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Legal</h3>
              <div className="space-y-2 text-gray-400">
                <Link href="/privacy" className="block hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="block hover:text-white transition-colors">
                  Terms of Service
                </Link>
                <Link href="/disclaimer" className="block hover:text-white transition-colors">
                  Medical Disclaimer
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Support</h3>
              <div className="space-y-2 text-gray-400">
                <div>24/7 Medical Support</div>
                <div>salihajamil14@gmail.com</div>
                
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>
              &copy; 2025 SkinAI. All rights reserved. This platform is for educational purposes and should not replace
              professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
