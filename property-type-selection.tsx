"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Home, Building2 } from "lucide-react"

interface PropertyTypeSelectionProps {
  selectedCategory?: string
  onCategorySelect?: (category: string) => void
  onPropertyTypeSelect?: (propertyType: string) => void
  onBack?: () => void
  zipCode: string | null
}

const categories = [
  {
    id: "residential",
    name: "Residential",
    description: "Homes, apartments, and personal living spaces",
    icon: Home,
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "commercial",
    name: "Commercial",
    description: "Offices, retail spaces, and business facilities",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
]

const propertyTypes = {
  residential: [
    {
      id: "single-family",
      name: "Single Family Home",
      description: "Detached houses with yards",
      basePrice: 118,
      image:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "townhouse",
      name: "Townhouse",
      description: "Multi-level attached homes",
      basePrice: 102,
      image:
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "apartment",
      name: "Apartment",
      description: "Multi-unit residential buildings",
      basePrice: 94,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "condo",
      name: "Condominium",
      description: "Owned units in shared buildings",
      basePrice: 98,
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ],
  commercial: [
    {
      id: "office",
      name: "Office Space",
      description: "Corporate and professional offices",
      basePrice: 150,
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "retail",
      name: "Retail Store",
      description: "Shops, boutiques, and retail spaces",
      basePrice: 120,
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "restaurant",
      name: "Restaurant",
      description: "Dining establishments and food service",
      basePrice: 180,
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "warehouse",
      name: "Warehouse",
      description: "Storage and distribution facilities",
      basePrice: 200,
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ],
}

export default function PropertyTypeSelection({
  selectedCategory,
  onCategorySelect,
  onPropertyTypeSelect,
  onBack,
  zipCode,
}: PropertyTypeSelectionProps) {
  if (!selectedCategory) {
    // Show category selection (Residential vs Commercial)
    return (
      <div className="text-center">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Service Type</h2>
          <p className="text-gray-600 text-lg">Select the type of property you need cleaned</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Card
                key={category.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden"
                onClick={() => onCategorySelect?.(category.id)}
              >
                <div className="relative h-48">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <IconComponent className="h-16 w-16 text-white" />
                  </div>
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-gray-600">{category.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    )
  }

  // Show property type selection within the selected category
  const categoryData = categories.find((cat) => cat.id === selectedCategory)
  const properties = propertyTypes[selectedCategory as keyof typeof propertyTypes] || []

  return (
    <div>
      {/* Back button and header */}
      <div className="mb-8">
        <Button variant="outline" onClick={onBack} className="mb-4 flex items-center gap-2 bg-transparent">
          <ArrowLeft className="h-4 w-4" />
          Back to Categories
        </Button>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{categoryData?.name} Properties</h2>
          <p className="text-gray-600 text-lg">Select your specific property type to get an accurate quote</p>
        </div>
      </div>

      {/* Property type cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {properties.map((property) => (
          <Card
            key={property.id}
            className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden"
            onClick={() => onPropertyTypeSelect?.(property.id)}
          >
            <div className="relative h-40">
              <img
                src={property.image || "/placeholder.svg"}
                alt={property.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-cyan-500 text-white px-2 py-1 rounded text-sm font-semibold">
                From ${property.basePrice}
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="text-lg font-bold text-gray-900 mb-2">{property.name}</h3>
              <p className="text-gray-600 text-sm">{property.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
