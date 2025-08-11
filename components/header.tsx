"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Phone, Mail, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import ZipCodeModal from "@/components/zip-code-modal"
import { detectUserZipCode, checkServiceArea } from "@/lib/location"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showZipModal, setShowZipModal] = useState(false)
  const [isDetectingLocation, setIsDetectingLocation] = useState(false)

  const handleBookNowClick = async () => {
    if (typeof window === "undefined") return

    // Check if we already have a saved ZIP code
    const existingZipCode = localStorage.getItem("userZipCode")
    if (existingZipCode) {
      // Verify we still serve this area
      const serviceCheck = checkServiceArea(existingZipCode)
      if (serviceCheck.inServiceArea) {
        window.location.href = "/booking"
        return
      }
    }

    // Try to detect location automatically
    setIsDetectingLocation(true)

    try {
      const locationData = await detectUserZipCode()

      if (locationData) {
        // Check if we serve this detected area
        const serviceCheck = checkServiceArea(locationData)

        if (serviceCheck.inServiceArea) {
          // Great! We serve this area, save it and redirect
          window.location.href = "/booking"
          return
        } else {
          // We don't serve this area, show modal with detected ZIP
          setShowZipModal(true)
          return
        }
      }
    } catch (error) {
      console.log("Location detection failed, showing manual input")
    }

    setIsDetectingLocation(false)
    // If location detection fails, show manual input modal
    setShowZipModal(true)
  }

  const handleZipCodeSubmit = (zipCode: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("userZipCode", zipCode)
      setShowZipModal(false)
      window.location.href = "/booking"
    }
  }

  return (
    <>
      {/* Promotional Banner */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white py-2 text-center relative">
        <div className="container mx-auto px-4">
          <p className="text-sm font-medium">
            🎉 $25 OFF For First Time Client. Use code{" "}
            <span className="font-bold bg-white text-green-600 px-2 py-1 rounded">25FIRST</span> at Checkout
          </p>
        </div>
      </div>

      <header className="bg-white shadow-lg sticky top-0 z-50">
        {/* Top bar */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-2">
          <div className="container mx-auto px-4 flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-1" />
                <span>(281) 925-9873</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-1" />
                <span>info@sparklecleantx.com</span>
              </div>
            </div>
            <div className="hidden md:block">
              <span>Licensed, Bonded & Insured</span>
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <div className="h-12 w-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">SparkleClean</h1>
                <p className="text-sm text-gray-600">Professional Cleaning Services</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
                About
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
                Services
              </Link>
              <Link href="/gallery" className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
                Gallery
              </Link>
              <Link href="/testimonials" className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
                Testimonials
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
                Contact
              </Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <Button
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-2 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
                onClick={handleBookNowClick}
                disabled={isDetectingLocation}
              >
                {isDetectingLocation ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Detecting...
                  </>
                ) : (
                  "Book Now"
                )}
              </Button>
            </div>

            {/* Mobile menu button */}
            <button className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
              <nav className="flex flex-col space-y-4 pt-4">
                <Link href="/" className="text-gray-700 hover:text-cyan-600 font-medium">
                  Home
                </Link>
                <Link href="/about" className="text-gray-700 hover:text-cyan-600 font-medium">
                  About
                </Link>
                <Link href="/services" className="text-gray-700 hover:text-cyan-600 font-medium">
                  Services
                </Link>
                <Link href="/gallery" className="text-gray-700 hover:text-cyan-600 font-medium">
                  Gallery
                </Link>
                <Link href="/testimonials" className="text-gray-700 hover:text-cyan-600 font-medium">
                  Testimonials
                </Link>
                <Link href="/blog" className="text-gray-700 hover:text-cyan-600 font-medium">
                  Blog
                </Link>
                <Link href="/contact" className="text-gray-700 hover:text-cyan-600 font-medium">
                  Contact
                </Link>
                <Button
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white mt-4 rounded-full"
                  onClick={() => {
                    setIsMenuOpen(false)
                    handleBookNowClick()
                  }}
                  disabled={isDetectingLocation}
                >
                  {isDetectingLocation ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Detecting...
                    </>
                  ) : (
                    "Book Now"
                  )}
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* ZIP Code Modal */}
      <ZipCodeModal
        isOpen={showZipModal}
        onClose={() => {
          setShowZipModal(false)
          setIsDetectingLocation(false)
        }}
        onZipCodeSubmit={handleZipCodeSubmit}
      />
    </>
  )
}
