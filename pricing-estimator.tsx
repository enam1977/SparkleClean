"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Minus, Plus } from "lucide-react"

export default function PricingEstimator() {
  const [propertyType, setPropertyType] = useState("")
  const [squareFootage, setSquareFootage] = useState(1200)
  const [bedrooms, setBedrooms] = useState(1)
  const [fullBathrooms, setFullBathrooms] = useState(1)
  const [halfBathrooms, setHalfBathrooms] = useState(0)
  const [otherRooms, setOtherRooms] = useState(0)
  const [frequency, setFrequency] = useState("")
  const [cleaningPackage, setCleaningPackage] = useState("")
  const [additionalServices, setAdditionalServices] = useState<string[]>([])

  const propertyTypes = [
    { value: "single", label: "Single Family", basePrice: 118 },
    { value: "townhouse", label: "Townhouse", basePrice: 102 },
    { value: "apartment", label: "Apartment", basePrice: 94 },
    { value: "condo", label: "Condominium", basePrice: 98 },
  ]

  const frequencies = [
    { value: "one-time", label: "One Time", discount: 0 },
    { value: "weekly", label: "Weekly", discount: 0.15 },
    { value: "bi-weekly", label: "Bi-Weekly", discount: 0.1 },
    { value: "monthly", label: "Monthly", discount: 0.05 },
  ]

  const packages = [
    { value: "standard", label: "Standard Clean", multiplier: 1 },
    { value: "deep", label: "Deep Clean", multiplier: 1.5 },
    { value: "move", label: "Move In/Out Clean", multiplier: 1.75 },
  ]

  const services = [
    { value: "windows", label: "Window Cleaning", price: 30 },
    { value: "spiders", label: "Spider Nest Removal", price: 12 },
    { value: "blinds", label: "Blinds & Curtains", price: 24 },
    { value: "fridge", label: "Inside Refrigerator", price: 20 },
    { value: "oven", label: "Inside Oven", price: 26 },
    { value: "carpet", label: "Carpet/Rug Cleaning", price: 39 },
    { value: "floor", label: "Floor Cleaning", price: 32 },
  ]

  const calculatePrice = () => {
    if (!propertyType) return 0

    const property = propertyTypes.find((p) => p.value === propertyType)
    if (!property) return 0

    let basePrice = property.basePrice

    // Square footage factor
    const sqftFactor = (squareFootage / 1000) * 0.4
    basePrice = basePrice * (1 + sqftFactor)

    // Room pricing
    let roomsPrice = 12 + 18 + 8 // Living room + Kitchen + Dining room (always included)
    roomsPrice += bedrooms * 8 // Bedrooms
    roomsPrice += fullBathrooms * 14 // Full bathrooms
    roomsPrice += halfBathrooms * 8 // Half bathrooms
    roomsPrice += otherRooms * 6 // Other rooms

    // Additional services
    const additionalServicesPrice = additionalServices.reduce((total, serviceValue) => {
      const service = services.find((s) => s.value === serviceValue)
      return total + (service?.price || 0)
    }, 0)

    let subtotal = basePrice + roomsPrice + additionalServicesPrice

    // Package multiplier (only for one-time cleaning)
    if (frequency === "one-time" && cleaningPackage) {
      const pkg = packages.find((p) => p.value === cleaningPackage)
      if (pkg) {
        subtotal = subtotal * pkg.multiplier
      }
    }

    // Frequency discount
    const frequencyData = frequencies.find((f) => f.value === frequency)
    const discountAmount = frequencyData ? subtotal * frequencyData.discount : 0

    return Math.round(subtotal - discountAmount)
  }

  const handleServiceToggle = (serviceValue: string) => {
    setAdditionalServices((prev) =>
      prev.includes(serviceValue) ? prev.filter((s) => s !== serviceValue) : [...prev, serviceValue],
    )
  }

  const handleCountChange = (setter: (value: number) => void, current: number, increment: boolean) => {
    const newValue = increment ? current + 1 : Math.max(0, current - 1)
    setter(newValue)
  }

  const estimatedPrice = calculatePrice()

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Get Your Instant Quote</h2>
        <p className="text-gray-600">Customize your cleaning service and see the price in real-time</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Property Type */}
          <Card>
            <CardHeader>
              <CardTitle>Property Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="propertyType">Property Type</Label>
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select property type" />
                  </SelectTrigger>
                  <SelectContent>
                    {propertyTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="squareFootage">Square Footage</Label>
                <div className="flex items-center space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleCountChange(setSquareFootage, squareFootage, false)}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    type="number"
                    value={squareFootage}
                    onChange={(e) => setSquareFootage(Number(e.target.value))}
                    className="text-center"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleCountChange(setSquareFootage, squareFootage, true)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rooms */}
          <Card>
            <CardHeader>
              <CardTitle>Rooms</CardTitle>
              <CardDescription>Living room, kitchen, and dining room are always included</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Bedrooms</Label>
                  <div className="flex items-center space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleCountChange(setBedrooms, bedrooms, false)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{bedrooms}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleCountChange(setBedrooms, bedrooms, true)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <Label>Full Bathrooms</Label>
                  <div className="flex items-center space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleCountChange(setFullBathrooms, fullBathrooms, false)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{fullBathrooms}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleCountChange(setFullBathrooms, fullBathrooms, true)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <Label>Half Bathrooms</Label>
                  <div className="flex items-center space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleCountChange(setHalfBathrooms, halfBathrooms, false)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{halfBathrooms}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleCountChange(setHalfBathrooms, halfBathrooms, true)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <Label>Other Rooms</Label>
                  <div className="flex items-center space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleCountChange(setOtherRooms, otherRooms, false)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{otherRooms}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleCountChange(setOtherRooms, otherRooms, true)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Frequency and Package */}
          <Card>
            <CardHeader>
              <CardTitle>Service Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="frequency">Cleaning Frequency</Label>
                <Select value={frequency} onValueChange={setFrequency}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    {frequencies.map((freq) => (
                      <SelectItem key={freq.value} value={freq.value}>
                        {freq.label} {freq.discount > 0 && `(${freq.discount * 100}% discount)`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {frequency === "one-time" && (
                <div>
                  <Label htmlFor="package">Cleaning Package</Label>
                  <Select value={cleaningPackage} onValueChange={setCleaningPackage}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select package" />
                    </SelectTrigger>
                    <SelectContent>
                      {packages.map((pkg) => (
                        <SelectItem key={pkg.value} value={pkg.value}>
                          {pkg.label} {pkg.multiplier > 1 && `(${(pkg.multiplier - 1) * 100}% premium)`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Additional Services */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Services</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {services.map((service) => (
                  <div
                    key={service.value}
                    className={`border rounded-lg p-3 cursor-pointer transition-all ${
                      additionalServices.includes(service.value)
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-blue-300"
                    }`}
                    onClick={() => handleServiceToggle(service.value)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{service.label}</span>
                      <Badge variant="outline">+${service.price}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Price Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Price Estimate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {propertyType && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span>Base Price ({propertyTypes.find((p) => p.value === propertyType)?.label})</span>
                      <span>${propertyTypes.find((p) => p.value === propertyType)?.basePrice}</span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span>Square Footage Factor</span>
                      <span>
                        {squareFootage > 1000 ? "+" : ""}
                        {Math.round(
                          (propertyTypes.find((p) => p.value === propertyType)?.basePrice || 0) *
                            ((squareFootage / 1000) * 0.4),
                        )}
                      </span>
                    </div>

                    <Separator />

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Living Room</span>
                        <span>$12</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Kitchen</span>
                        <span>$18</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Dining Room</span>
                        <span>$8</span>
                      </div>
                      {bedrooms > 0 && (
                        <div className="flex justify-between">
                          <span>Bedrooms ({bedrooms})</span>
                          <span>${bedrooms * 8}</span>
                        </div>
                      )}
                      {fullBathrooms > 0 && (
                        <div className="flex justify-between">
                          <span>Full Bathrooms ({fullBathrooms})</span>
                          <span>${fullBathrooms * 14}</span>
                        </div>
                      )}
                      {halfBathrooms > 0 && (
                        <div className="flex justify-between">
                          <span>Half Bathrooms ({halfBathrooms})</span>
                          <span>${halfBathrooms * 8}</span>
                        </div>
                      )}
                      {otherRooms > 0 && (
                        <div className="flex justify-between">
                          <span>Other Rooms ({otherRooms})</span>
                          <span>${otherRooms * 6}</span>
                        </div>
                      )}
                    </div>

                    {additionalServices.length > 0 && (
                      <>
                        <Separator />
                        <div className="space-y-2 text-sm">
                          {additionalServices.map((serviceValue) => {
                            const service = services.find((s) => s.value === serviceValue)
                            return (
                              <div key={serviceValue} className="flex justify-between">
                                <span>{service?.label}</span>
                                <span>+${service?.price}</span>
                              </div>
                            )
                          })}
                        </div>
                      </>
                    )}

                    {frequency === "one-time" && cleaningPackage && (
                      <>
                        <Separator />
                        <div className="flex justify-between text-sm">
                          <span>Package ({packages.find((p) => p.value === cleaningPackage)?.label})</span>
                          <span>
                            {packages.find((p) => p.value === cleaningPackage)?.multiplier === 1
                              ? "Base price"
                              : `${((packages.find((p) => p.value === cleaningPackage)?.multiplier || 1) - 1) * 100}% premium`}
                          </span>
                        </div>
                      </>
                    )}

                    {frequency && frequency !== "one-time" && (
                      <>
                        <Separator />
                        <div className="flex justify-between text-sm text-green-600">
                          <span>Frequency Discount ({frequencies.find((f) => f.value === frequency)?.label})</span>
                          <span>-{(frequencies.find((f) => f.value === frequency)?.discount || 0) * 100}%</span>
                        </div>
                      </>
                    )}

                    <Separator />

                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-cyan-600">${estimatedPrice}</span>
                    </div>
                  </>
                )}

                {!propertyType && (
                  <div className="text-center text-gray-500 py-8">
                    <p>Select your property type to see pricing</p>
                  </div>
                )}

                {estimatedPrice > 0 && (
                  <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white mt-4">Book This Service</Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
