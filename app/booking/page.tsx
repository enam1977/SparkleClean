"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import PropertyTypeSelection from "@/components/property-type-selection"
import BookingForm from "@/components/booking-form"
import ZipCodeModal from "@/components/zip-code-modal"

export default function BookingPage() {
  const [zipCode, setZipCode] = useState<string | null>(null)
  const [showZipModal, setShowZipModal] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedPropertyType, setSelectedPropertyType] = useState<string | null>(null)
  const searchParams = useSearchParams()

  useEffect(() => {
    // Check if ZIP code is in URL params
    const zipFromParams = searchParams.get("zip")
    if (zipFromParams) {
      setZipCode(zipFromParams)
      setShowZipModal(false)
    } else {
      // Check if ZIP code is in localStorage
      const savedZip = localStorage.getItem("userZipCode")
      if (savedZip) {
        setZipCode(savedZip)
        setShowZipModal(false)
      }
    }
  }, [searchParams])

  const handleZipCodeSubmit = (newZipCode: string) => {
    setZipCode(newZipCode)
    setShowZipModal(false)
    localStorage.setItem("userZipCode", newZipCode)
  }

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    setSelectedPropertyType(null) // Reset property type when category changes
  }

  const handlePropertyTypeSelect = (propertyType: string) => {
    setSelectedPropertyType(propertyType)
  }

  const handleBackToCategories = () => {
    setSelectedCategory(null)
    setSelectedPropertyType(null)
  }

  const handleBackToPropertyTypes = () => {
    setSelectedPropertyType(null)
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[200px] w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-90"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Book Your Cleaning</h1>
          {zipCode && (
            <div className="bg-white/90 px-4 py-1 rounded-full">
              <p className="text-cyan-600">
                Serving ZIP Code: <span className="font-semibold">{zipCode}</span> in Greater Houston
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-gray-50 flex-1">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {!selectedCategory && <PropertyTypeSelection onCategorySelect={handleCategorySelect} zipCode={zipCode} />}

            {selectedCategory && !selectedPropertyType && (
              <PropertyTypeSelection
                selectedCategory={selectedCategory}
                onPropertyTypeSelect={handlePropertyTypeSelect}
                onBack={handleBackToCategories}
                zipCode={zipCode}
              />
            )}

            {selectedPropertyType && (
              <BookingForm
                propertyType={selectedPropertyType}
                category={selectedCategory}
                zipCode={zipCode}
                onBack={handleBackToPropertyTypes}
              />
            )}
          </div>
        </div>
      </section>

      {/* ZIP Code Modal */}
      <ZipCodeModal
        isOpen={showZipModal}
        onClose={() => setShowZipModal(false)}
        onZipCodeSubmit={handleZipCodeSubmit}
      />
    </div>
  )
}
