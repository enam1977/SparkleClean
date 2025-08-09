"use client"

import Link from "next/link"
import { ArrowRight, Calendar, MessageSquare, Clock, Star, CheckCircle, Users, Award, Shield } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ServiceCard from "../components/service-card"
import ChatbotButton from "../components/chatbot-button"
import { useState } from "react"
import ZipCodeModal from "../components/zip-code-modal"

export default function Home() {
  const [isZipModalOpen, setIsZipModalOpen] = useState(false)

  const handleBookNowClick = () => {
    if (typeof window !== "undefined") {
      const savedZip = localStorage.getItem("userZipCode")
      if (savedZip) {
        window.location.href = `/booking?zip=${savedZip}`
      } else {
        setIsZipModalOpen(true)
      }
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Enhanced Hero Section */}
      <section className="relative h-[700px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 opacity-95"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Floating elements */}
        <div className="absolute top-20 right-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 left-10 w-32 h-32 bg-cyan-300/20 rounded-full blur-2xl animate-pulse delay-1000"></div>

        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-start z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Star className="h-4 w-4 text-yellow-400 mr-2" />
              <span className="text-white text-sm font-medium">Rated #1 Cleaning Service in Texas</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Professional
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                Cleaning Services
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl leading-relaxed">
              Transform your space with our expert cleaning team. Reliable, thorough, and eco-friendly services across
              Greater Houston, Dallas, Austin & San Antonio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                size="lg"
                className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold shadow-xl transform hover:scale-105 transition-all duration-200"
                onClick={handleBookNowClick}
              >
                Book Now <Calendar className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 text-white/80">
              <div className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                <span className="text-sm">Licensed & Insured</span>
              </div>
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                <span className="text-sm">500+ Happy Customers</span>
              </div>
              <div className="flex items-center">
                <Award className="h-5 w-5 mr-2" />
                <span className="text-sm">Satisfaction Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-600 mb-2">500+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-600 mb-2">5★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-600 mb-2">4</div>
              <div className="text-gray-600">Cities Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-600 mb-2">24/7</div>
              <div className="text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Introduction Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center bg-cyan-100 rounded-full px-4 py-2 mb-6">
                <span className="text-cyan-600 text-sm font-medium">Why Choose SparkleClean?</span>
              </div>

              <h2 className="text-4xl font-bold text-gray-800 mb-6 leading-tight">
                Experience the Difference of
                <span className="text-cyan-600"> Professional Cleaning</span>
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We're not just another cleaning service. Our team of trained professionals uses eco-friendly products
                and proven techniques to deliver exceptional results that exceed your expectations every time.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mr-4 flex-shrink-0">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">5-Star Service</h3>
                    <p className="text-gray-600 text-sm">Consistently rated excellent by our customers</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mr-4 flex-shrink-0">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Always On Time</h3>
                    <p className="text-gray-600 text-sm">Punctual service you can depend on</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mr-4 flex-shrink-0">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Fully Insured</h3>
                    <p className="text-gray-600 text-sm">Licensed, bonded, and insured for your peace of mind</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mr-4 flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Satisfaction Guaranteed</h3>
                    <p className="text-gray-600 text-sm">100% satisfaction or we'll make it right</p>
                  </div>
                </div>
              </div>

              <Link href="/about">
                <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 rounded-full">
                  Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -top-8 -left-8 h-72 w-72 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-3xl transform rotate-6"></div>
                <div className="absolute -bottom-8 -right-8 h-72 w-72 bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl transform -rotate-6"></div>
                <img
                  src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                  alt="Professional cleaning team at work"
                  className="relative z-10 rounded-2xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white rounded-full px-6 py-3 mb-6 shadow-lg">
              <span className="text-cyan-600 text-sm font-medium">Our Services</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Comprehensive Cleaning Solutions</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From regular maintenance to specialized deep cleaning, we offer a complete range of services to keep your
              space pristine and healthy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="Residential Cleaning"
              description="Keep your home spotless with our regular or one-time cleaning services."
              icon="Home"
              imageUrl="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            />
            <ServiceCard
              title="Commercial Cleaning"
              description="Professional cleaning solutions for offices, retail spaces, and more."
              icon="Building"
              imageUrl="https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80"
            />
            <ServiceCard
              title="Deep Cleaning"
              description="Thorough cleaning of every nook and cranny for a truly fresh space."
              icon="Sparkles"
              imageUrl="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
            />
            <ServiceCard
              title="Move In/Out Cleaning"
              description="Start fresh in your new home or leave your old one spotless."
              icon="Truck"
              imageUrl="https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
            />
            <ServiceCard
              title="Post-Construction"
              description="Clean up after renovations or new construction projects."
              icon="Hammer"
              imageUrl="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fA%3D%3D&auto=format&fit=crop&w=1631&q=80"
            />
            <ServiceCard
              title="Specialized Services"
              description="Carpet cleaning, window washing, and other specialized services."
              icon="Zap"
              imageUrl="https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 rounded-full shadow-lg">
                View All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Blog Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-cyan-100 rounded-full px-6 py-3 mb-6">
              <span className="text-cyan-600 text-sm font-medium">Cleaning Tips & Insights</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Expert Cleaning Advice</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover professional cleaning tips, tricks, and insights from our experienced team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src="https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                  alt="Natural cleaning products"
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-cyan-600 transition-colors">
                  10 Natural Cleaning Solutions for a Healthier Home
                </h3>
                <p className="text-gray-600 mb-4">
                  Discover eco-friendly alternatives to harsh chemical cleaners that are safe for your family and pets.
                </p>
                <Link href="/blog/natural-cleaning-solutions">
                  <Button
                    variant="outline"
                    className="text-cyan-600 border-cyan-600 hover:bg-cyan-50 rounded-full bg-transparent"
                  >
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                  alt="Spring cleaning checklist"
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-cyan-600 transition-colors">
                  The Ultimate Spring Cleaning Checklist
                </h3>
                <p className="text-gray-600 mb-4">
                  A comprehensive guide to deep cleaning your home from top to bottom this spring season.
                </p>
                <Link href="/blog/spring-cleaning-checklist">
                  <Button
                    variant="outline"
                    className="text-cyan-600 border-cyan-600 hover:bg-cyan-50 rounded-full bg-transparent"
                  >
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src="https://images.unsplash.com/photo-1626436819821-d2a9136f0e6b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                  alt="Kitchen cleaning"
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-cyan-600 transition-colors">
                  5 Kitchen Cleaning Hacks Professional Cleaners Use
                </h3>
                <p className="text-gray-600 mb-4">
                  Learn the secrets of the pros to keep your kitchen spotless with minimal effort.
                </p>
                <Link href="/blog/kitchen-cleaning-hacks">
                  <Button
                    variant="outline"
                    className="text-cyan-600 border-cyan-600 hover:bg-cyan-50 rounded-full bg-transparent"
                  >
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/blog">
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 rounded-full shadow-lg">
                View All Articles <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-cyan-300/20 rounded-full blur-xl animate-pulse delay-1000"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready for a Cleaner Space?</h2>
          <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of satisfied customers who trust SparkleClean for their cleaning needs. Book your service
            today and experience the difference.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-10">
            <Button
              size="lg"
              className="bg-white text-cyan-600 hover:bg-gray-100 px-10 py-4 rounded-full text-lg font-semibold shadow-xl transform hover:scale-105 transition-all duration-200"
              onClick={handleBookNowClick}
            >
              Book Now <Calendar className="ml-2 h-5 w-5" />
            </Button>

            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-cyan-600 px-10 py-4 rounded-full text-lg font-semibold backdrop-blur-sm bg-transparent"
              >
                Contact Us <MessageSquare className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 text-white/80">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>Free Estimates</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>Same Day Service</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>100% Satisfaction Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Chatbot Button */}
      <ChatbotButton />

      {/* Zip Code Modal */}
      {isZipModalOpen && (
        <ZipCodeModal
          isOpen={isZipModalOpen}
          onClose={() => setIsZipModalOpen(false)}
          onSubmit={(zipCode) => {
            if (typeof window !== "undefined") {
              localStorage.setItem("userZipCode", zipCode)
              window.location.href = `/booking?zip=${zipCode}`
            }
          }}
        />
      )}
    </div>
  )
}
