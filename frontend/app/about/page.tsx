import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Award, Heart, Brain, Microscope, Globe } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <Navbar />

      <div className="container mx-auto px-4 pt-20 pb-16">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="max-w-3xl mx-auto space-y-6">
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
              <Award className="w-3 h-3 mr-1" />
              Trusted by Users!
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Revolutionizing Skin Cancer
              <span className="text-emerald-600 block">Early Detection</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We're on a mission to make skin cancer detection accessible, accurate, and immediate through the power of
              artificial intelligence and machine learning.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Every year, millions of people worldwide are diagnosed with skin cancer. Early detection is crucial
                  for successful treatment, yet many cases go undiagnosed until it's too late.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  SkinAI bridges this gap by providing instant, AI-powered skin lesion analysis that's accessible to
                  everyone, anywhere, at any time. Our technology empowers individuals to take control of their skin
                  health and seek professional care when needed.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="text-2xl font-bold text-emerald-600">90%</div>
                  <div className="text-sm text-gray-600">Detection Accuracy</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="text-2xl font-bold text-emerald-600">Targeted to</div>
                  <div className="text-sm text-gray-600">Impact Lives</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/justforYou2.png"
                alt="Medical team working with AI technology"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything we do is guided by our commitment to improving healthcare outcomes through responsible AI
              innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center border-emerald-100 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle className="text-emerald-900">Patient First</CardTitle>
                <CardDescription>
                  Every decision we make prioritizes patient safety, privacy, and well-being above all else.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center border-emerald-100 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle className="text-emerald-900">Scientific Rigor</CardTitle>
                <CardDescription>
                  Our AI models are built on peer-reviewed research.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center border-emerald-100 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle className="text-emerald-900">Global Access</CardTitle>
                <CardDescription>
                  We believe quality healthcare should be accessible to everyone, regardless of location or resources.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center border-emerald-100 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle className="text-emerald-900">Data Security</CardTitle>
                <CardDescription>
                  Your health data is protected with enterprise-grade security.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Technology Section */}
        <section className="mb-20 bg-white rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-gray-900">Advanced AI Technology</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our platform leverages state-of-the-art deep learning algorithms trained on millions of dermatological
                  images from leading medical institutions worldwide.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Microscope className="w-3 h-3 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Computer Vision Analysis</h3>
                    <p className="text-gray-600">
                      Advanced image processing identifies subtle patterns invisible to the naked eye.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Brain className="w-3 h-3 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Deep Learning Models</h3>
                    <p className="text-gray-600">
                      Continuously learning algorithms improve accuracy with every analysis.
                    </p>
                  </div>
                </div>

                
              </div>
            </div>

            <div className="relative">
              <img
                src="/justforYou3.png"
                alt="AI technology analyzing medical images"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Expert Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A multidisciplinary team of AI Developer, and AI Models working together
              to advance skin cancer detection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-emerald-100">
              <CardHeader>
                <img
                  src="/stockkk1.jpg"
                  alt="Saliha Jamil"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <CardTitle className="text-emerald-900">Saliha Jamil</CardTitle>
                <CardDescription>Bachelors In Artificial Intelligence</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Lead AI Developer - SkinAI
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-emerald-100">
              <CardHeader>
                <img
                  src="/stockkk.jpg"
                  alt="Tajallah Adil"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <CardTitle className="text-emerald-900">Tajallah Adil</CardTitle>
                <CardDescription>Bachelors In Artificial Intelligence</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Developer - SkinAI
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-emerald-100">
              <CardHeader>
                <img
                  src="/stockkk6.jpg"
                  alt="Muhammad Arslan Gondal"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <CardTitle className="text-emerald-900">Muhammad Arslan Gondal</CardTitle>
                <CardDescription>Bachelors In Artificial Intelligence</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Team member - SkinAI
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-emerald-600 rounded-2xl p-8 lg:p-12 text-white">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">Ready to Take Control of Your Skin Health?</h2>
            <p className="text-xl text-emerald-100">
              Join thousands of users who trust SkinAI for early skin cancer detection. Start your journey to better
              skin health today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
                <Link href="/chat">Start Free Analysis</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-emerald-600 bg-transparent"
              >
                <Link href="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
