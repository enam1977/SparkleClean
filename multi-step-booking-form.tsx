"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, Home, Users, DollarSign, CheckCircle, ArrowLeft, ArrowRight } from "lucide-react"
import { toast } from "sonner"
import { createBooking, validateCoupon, sendBookingNotification, getPricingSettings } from "@/lib/database"
import type { PricingSetting } from "@/lib/supabase"
import PaymentModal from "@/components/payment-modal"
import PaymentSuccessModal from "@/components/payment-success-modal"
import type { PaymentResult } from "@/lib/payment"

interface BookingData {
  // Customer Info
  customerName: string
  customerEmail: string
  customerPhone: string

  // Service Details
  serviceType: string
  propertyType: string
  zipCode: string
  squareFootage: number

  // Rooms
  bedrooms: number
  fullBathrooms: number
  halfBathrooms: number
  livingRooms: number
  kitchens: number
  diningRooms: number

  // Additional Services
  additionalServices: string[]

  // Scheduling
  scheduledDate: string
  scheduledTime: string
  cleaningFrequency: string
  cleaningPackage: string

  // Special Instructions
  specialInstructions: string

  // Pricing
  couponCode: string
  discount: number
  totalPrice: number

  bookingId?: string
}

const initialBookingData: BookingData = {
  customerName: "",
  customerEmail: "",
  customerPhone: "",
  serviceType: "Standard Cleaning",
  propertyType: "Single Family",
  zipCode: "",
  squareFootage: 1500,
  bedrooms: 3,
  fullBathrooms: 2,
  halfBathrooms: 1,
  livingRooms: 1,
  kitchens: 1,
  diningRooms: 1,
  additionalServices: [],
  scheduledDate: "",
  scheduledTime: "",
  cleaningFrequency: "One-time",
  cleaningPackage: "Standard",
  specialInstructions: "",
  couponCode: "",
  discount: 0,
  totalPrice: 0,
}

const serviceTypes = ["Standard Cleaning", "Deep Cleaning", "Move-in/Move-out", "Post-Construction", "Office Cleaning"]

const propertyTypes = ["Single Family", "Townhouse", "Apartment", "Condo", "Office", "Retail", "Warehouse"]

const additionalServicesList = [
  { id: "oven", name: "Inside Oven", price: 26 },
  { id: "fridge", name: "Inside Refrigerator", price: 20 },
  { id: "windows", name: "Window Cleaning", price: 30 },
  { id: "carpet", name: "Carpet Cleaning", price: 39 },
]

const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"]

const cleaningFrequencies = ["One-time", "Weekly", "Bi-weekly", "Monthly"]

const cleaningPackages = ["Basic", "Standard", "Premium"]

export default function MultiStepBookingForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [bookingData, setBookingData] = useState<BookingData>(initialBookingData)
  const [loading, setLoading] = useState(false)
  const [pricingSettings, setPricingSettings] = useState<PricingSetting[]>([])
  const [couponValidating, setCouponValidating] = useState(false)

  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null)

  const totalSteps = 6

  // Load pricing settings
  useEffect(() => {
    const loadPricingSettings = async () => {
      try {
        const settings = await getPricingSettings()
        setPricingSettings(settings)
      } catch (error) {
        console.error("Failed to load pricing settings:", error)
      }
    }
    loadPricingSettings()
  }, [])

  // Use coupon hook at the top level
  const [couponApplied, setCouponApplied] = useState(false)
  useEffect(() => {
    const applyCoupon = async () => {
      if (bookingData.couponCode && !couponApplied) {
        const result = await validateCoupon(bookingData.couponCode, bookingData.totalPrice)
        if (result.valid && result.discount) {
          setBookingData((prev) => ({ ...prev, discount: result.discount! }))
          toast.success(`Coupon applied! You saved $${result.discount}`)
        } else {
          setBookingData((prev) => ({ ...prev, discount: 0 }))
          toast.error("Invalid or expired coupon code")
        }
        setCouponApplied(true)
      }
    }
    applyCoupon()
  }, [bookingData.couponCode, bookingData.totalPrice])

  // Helper function to get pricing value
  const getPricingValue = (settingType: string, settingKey: string): number => {
    const setting = pricingSettings.find((s) => s.setting_type === settingType && s.setting_key === settingKey)
    return setting?.setting_value || 0
  }

  // Calculate total price
  const calculatePrice = () => {
    let basePrice = 0

    // Get base price based on property type
    if (bookingData.propertyType === "Single Family") {
      basePrice = getPricingValue("residential_base", "single_family") || 118
    } else if (bookingData.propertyType === "Townhouse") {
      basePrice = getPricingValue("residential_base", "townhouse") || 102
    } else if (bookingData.propertyType === "Apartment") {
      basePrice = getPricingValue("residential_base", "apartment") || 94
    } else if (bookingData.propertyType === "Condo") {
      basePrice = getPricingValue("residential_base", "condo") || 98
    } else if (bookingData.propertyType === "Office") {
      basePrice = getPricingValue("commercial_base", "office") || 150
    } else if (bookingData.propertyType === "Retail") {
      basePrice = getPricingValue("commercial_base", "retail") || 120
    } else if (bookingData.propertyType === "Warehouse") {
      basePrice = getPricingValue("commercial_base", "warehouse") || 200
    }

    // Apply square footage factor
    const sqftFactor = bookingData.squareFootage / 1000
    const sqftMultiplier = propertyTypes.slice(0, 4).includes(bookingData.propertyType)
      ? getPricingValue("residential_base", "sqft_factor") || 0.4
      : getPricingValue("commercial_base", "sqft_factor") || 0.25

    basePrice = basePrice * (1 + sqftFactor * sqftMultiplier)

    // Add room pricing (for residential only)
    let roomsPrice = 0
    if (propertyTypes.slice(0, 4).includes(bookingData.propertyType)) {
      roomsPrice += bookingData.bedrooms * (getPricingValue("room_pricing", "bedroom") || 8)
      roomsPrice += bookingData.fullBathrooms * (getPricingValue("room_pricing", "full_bathroom") || 14)
      roomsPrice += bookingData.halfBathrooms * (getPricingValue("room_pricing", "half_bathroom") || 8)
      roomsPrice += bookingData.livingRooms * (getPricingValue("room_pricing", "living_room") || 12)
      roomsPrice += bookingData.kitchens * (getPricingValue("room_pricing", "kitchen") || 18)
      roomsPrice += bookingData.diningRooms * (getPricingValue("room_pricing", "dining_room") || 8)
    }

    // Add additional services
    let extrasPrice = 0
    bookingData.additionalServices.forEach((serviceId) => {
      const service = additionalServicesList.find((s) => s.id === serviceId)
      if (service) {
        extrasPrice += getPricingValue("additional_services", serviceId) || service.price
      }
    })

    // Apply package multiplier
    let packageMultiplier = 1
    if (bookingData.cleaningPackage === "Premium") {
      packageMultiplier = 1.3
    } else if (bookingData.cleaningPackage === "Basic") {
      packageMultiplier = 0.8
    }

    // Apply frequency discount
    let frequencyMultiplier = 1
    if (bookingData.cleaningFrequency === "Weekly") {
      frequencyMultiplier = 0.9
    } else if (bookingData.cleaningFrequency === "Bi-weekly") {
      frequencyMultiplier = 0.95
    } else if (bookingData.cleaningFrequency === "Monthly") {
      frequencyMultiplier = 0.98
    }

    const subtotal = (basePrice + roomsPrice + extrasPrice) * packageMultiplier * frequencyMultiplier
    const finalPrice = Math.max(50, Math.round(subtotal - bookingData.discount))

    return finalPrice
  }

  // Update total price when relevant data changes
  useEffect(() => {
    const newPrice = calculatePrice()
    setBookingData((prev) => ({ ...prev, totalPrice: newPrice }))
  }, [
    bookingData.propertyType,
    bookingData.squareFootage,
    bookingData.bedrooms,
    bookingData.fullBathrooms,
    bookingData.halfBathrooms,
    bookingData.livingRooms,
    bookingData.kitchens,
    bookingData.diningRooms,
    bookingData.additionalServices,
    bookingData.cleaningPackage,
    bookingData.cleaningFrequency,
    bookingData.discount,
    pricingSettings,
  ])

  const handleInputChange = (field: keyof BookingData, value: any) => {
    setBookingData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAdditionalServiceToggle = (serviceId: string) => {
    setBookingData((prev) => ({
      ...prev,
      additionalServices: prev.additionalServices.includes(serviceId)
        ? prev.additionalServices.filter((id) => id !== serviceId)
        : [...prev.additionalServices, serviceId],
    }))
  }

  const validateCouponCode = async () => {
    if (!bookingData.couponCode.trim()) {
      toast.error("Please enter a coupon code")
      return
    }

    setCouponValidating(true)
    try {
      const result = await validateCoupon(bookingData.couponCode, bookingData.totalPrice)

      if (result.valid && result.discount) {
        setBookingData((prev) => ({ ...prev, discount: result.discount! }))
        toast.success(`Coupon applied! You saved $${result.discount}`)
      } else {
        setBookingData((prev) => ({ ...prev, discount: 0 }))
        toast.error("Invalid or expired coupon code")
      }
    } catch (error) {
      console.error("Coupon validation failed:", error)
      toast.error("Failed to validate coupon")
    } finally {
      setCouponValidating(false)
    }
  }

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handlePaymentClick = () => {
    setShowPaymentModal(true)
  }

  const handlePaymentSuccess = async (result: PaymentResult) => {
    setPaymentResult(result)
    setShowPaymentModal(false)

    setLoading(true)
    try {
      // Create booking after successful payment
      const booking = await createBooking({
        customer_name: bookingData.customerName,
        customer_email: bookingData.customerEmail,
        customer_phone: bookingData.customerPhone,
        service_type: bookingData.serviceType,
        property_type: bookingData.propertyType,
        zip_code: bookingData.zipCode,
        scheduled_date: bookingData.scheduledDate,
        scheduled_time: bookingData.scheduledTime,
        total_price: bookingData.totalPrice,
        status: "confirmed", // Changed from "pending" since payment is complete
        coupon_code: bookingData.couponCode || undefined,
        discount: bookingData.discount,
        special_instructions: bookingData.specialInstructions || undefined,
        square_footage: bookingData.squareFootage,
        rooms: {
          bedrooms: bookingData.bedrooms,
          fullBathrooms: bookingData.fullBathrooms,
          halfBathrooms: bookingData.halfBathrooms,
          livingRooms: bookingData.livingRooms,
          kitchens: bookingData.kitchens,
          diningRooms: bookingData.diningRooms,
        },
        additional_services: bookingData.additionalServices,
        cleaning_frequency: bookingData.cleaningFrequency,
        cleaning_package: bookingData.cleaningPackage,
      })

      // Send notifications
      await sendBookingNotification(booking)

      // Update booking data with ID
      setBookingData((prev) => ({ ...prev, bookingId: booking.id }))

      // Show success modal
      setShowSuccessModal(true)
    } catch (error) {
      console.error("Booking creation failed:", error)
      toast.error("❌ Failed to create booking after payment. Please contact support.")
    } finally {
      setLoading(false)
    }
  }

  const updateFormData = (updates: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...updates }))
  }

  const toggleAdditionalService = (serviceId: string) => {
    const services = bookingData.additionalServices.includes(serviceId)
      ? bookingData.additionalServices.filter((id) => id !== serviceId)
      : [...bookingData.additionalServices, serviceId]

    updateFormData({ additionalServices: services })
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                Property Details
              </CardTitle>
              <CardDescription>Tell us about your property</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="serviceType">Service Type</Label>
                  <Select
                    value={bookingData.serviceType}
                    onValueChange={(value) => handleInputChange("serviceType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="propertyType">Property Type</Label>
                  <Select
                    value={bookingData.propertyType}
                    onValueChange={(value) => handleInputChange("propertyType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {propertyTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="zipCode">ZIP Code</Label>
                  <Input
                    id="zipCode"
                    value={bookingData.zipCode}
                    onChange={(e) => handleInputChange("zipCode", e.target.value)}
                    placeholder="Enter ZIP code"
                  />
                </div>
                <div>
                  <Label htmlFor="squareFootage">Square Footage</Label>
                  <Input
                    id="squareFootage"
                    type="number"
                    value={bookingData.squareFootage}
                    onChange={(e) => handleInputChange("squareFootage", Number.parseInt(e.target.value) || 0)}
                    placeholder="1500"
                  />
                </div>
              </div>

              {propertyTypes.slice(0, 4).includes(bookingData.propertyType) && (
                <div>
                  <Label>Room Count</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                    <div>
                      <Label htmlFor="bedrooms" className="text-sm">
                        Bedrooms
                      </Label>
                      <Input
                        id="bedrooms"
                        type="number"
                        min="0"
                        value={bookingData.bedrooms}
                        onChange={(e) => handleInputChange("bedrooms", Number.parseInt(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="fullBathrooms" className="text-sm">
                        Full Bathrooms
                      </Label>
                      <Input
                        id="fullBathrooms"
                        type="number"
                        min="0"
                        value={bookingData.fullBathrooms}
                        onChange={(e) => handleInputChange("fullBathrooms", Number.parseInt(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="halfBathrooms" className="text-sm">
                        Half Bathrooms
                      </Label>
                      <Input
                        id="halfBathrooms"
                        type="number"
                        min="0"
                        value={bookingData.halfBathrooms}
                        onChange={(e) => handleInputChange("halfBathrooms", Number.parseInt(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="livingRooms" className="text-sm">
                        Living Rooms
                      </Label>
                      <Input
                        id="livingRooms"
                        type="number"
                        min="0"
                        value={bookingData.livingRooms}
                        onChange={(e) => handleInputChange("livingRooms", Number.parseInt(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="kitchens" className="text-sm">
                        Kitchens
                      </Label>
                      <Input
                        id="kitchens"
                        type="number"
                        min="0"
                        value={bookingData.kitchens}
                        onChange={(e) => handleInputChange("kitchens", Number.parseInt(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="diningRooms" className="text-sm">
                        Dining Rooms
                      </Label>
                      <Input
                        id="diningRooms"
                        type="number"
                        min="0"
                        value={bookingData.diningRooms}
                        onChange={(e) => handleInputChange("diningRooms", Number.parseInt(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )

      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Service Options
              </CardTitle>
              <CardDescription>Customize your cleaning service</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cleaningPackage">Cleaning Package</Label>
                  <Select
                    value={bookingData.cleaningPackage}
                    onValueChange={(value) => handleInputChange("cleaningPackage", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {cleaningPackages.map((pkg) => (
                        <SelectItem key={pkg} value={pkg}>
                          {pkg}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="cleaningFrequency">Frequency</Label>
                  <Select
                    value={bookingData.cleaningFrequency}
                    onValueChange={(value) => handleInputChange("cleaningFrequency", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {cleaningFrequencies.map((freq) => (
                        <SelectItem key={freq} value={freq}>
                          {freq}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Additional Services</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                  {additionalServicesList.map((service) => (
                    <div key={service.id} className="flex items-center space-x-2 p-3 border rounded-lg">
                      <Checkbox
                        id={service.id}
                        checked={bookingData.additionalServices.includes(service.id)}
                        onCheckedChange={() => handleAdditionalServiceToggle(service.id)}
                      />
                      <div className="flex-1">
                        <Label htmlFor={service.id} className="font-medium">
                          {service.name}
                        </Label>
                        <p className="text-sm text-gray-500">
                          +${getPricingValue("additional_services", service.id) || service.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="specialInstructions">Special Instructions</Label>
                <Textarea
                  id="specialInstructions"
                  value={bookingData.specialInstructions}
                  onChange={(e) => handleInputChange("specialInstructions", e.target.value)}
                  placeholder="Any special requests or areas that need extra attention..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        )

      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Schedule & Contact
              </CardTitle>
              <CardDescription>When would you like your cleaning?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="scheduledDate">Preferred Date</Label>
                  <Input
                    id="scheduledDate"
                    type="date"
                    value={bookingData.scheduledDate}
                    onChange={(e) => handleInputChange("scheduledDate", e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div>
                  <Label htmlFor="scheduledTime">Preferred Time</Label>
                  <Select
                    value={bookingData.scheduledTime}
                    onValueChange={(value) => handleInputChange("scheduledTime", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="customerName">Full Name</Label>
                    <Input
                      id="customerName"
                      value={bookingData.customerName}
                      onChange={(e) => handleInputChange("customerName", e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <Label htmlFor="customerEmail">Email</Label>
                    <Input
                      id="customerEmail"
                      type="email"
                      value={bookingData.customerEmail}
                      onChange={(e) => handleInputChange("customerEmail", e.target.value)}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="customerPhone">Phone Number</Label>
                  <Input
                    id="customerPhone"
                    type="tel"
                    value={bookingData.customerPhone}
                    onChange={(e) => handleInputChange("customerPhone", e.target.value)}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case 4:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Review & Payment
              </CardTitle>
              <CardDescription>Review your booking details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-medium mb-2">Service Details</h4>
                    <p>
                      <span className="text-gray-500">Service:</span> {bookingData.serviceType}
                    </p>
                    <p>
                      <span className="text-gray-500">Property:</span> {bookingData.propertyType}
                    </p>
                    <p>
                      <span className="text-gray-500">Package:</span> {bookingData.cleaningPackage}
                    </p>
                    <p>
                      <span className="text-gray-500">Frequency:</span> {bookingData.cleaningFrequency}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Schedule</h4>
                    <p>
                      <span className="text-gray-500">Date:</span> {bookingData.scheduledDate}
                    </p>
                    <p>
                      <span className="text-gray-500">Time:</span> {bookingData.scheduledTime}
                    </p>
                    <p>
                      <span className="text-gray-500">Location:</span> {bookingData.zipCode}
                    </p>
                  </div>
                </div>

                {bookingData.additionalServices.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Additional Services</h4>
                    <div className="flex flex-wrap gap-2">
                      {bookingData.additionalServices.map((serviceId) => {
                        const service = additionalServicesList.find((s) => s.id === serviceId)
                        return service ? (
                          <Badge key={serviceId} variant="outline">
                            {service.name} (+${getPricingValue("additional_services", serviceId) || service.price})
                          </Badge>
                        ) : null
                      })}
                    </div>
                  </div>
                )}

                <Separator />

                <div>
                  <h4 className="font-medium mb-2">Coupon Code</h4>
                  <div className="flex gap-2">
                    <Input
                      value={bookingData.couponCode}
                      onChange={(e) => handleInputChange("couponCode", e.target.value)}
                      placeholder="Enter coupon code"
                    />
                    <Button variant="outline" onClick={validateCouponCode} disabled={couponValidating}>
                      {couponValidating ? "Validating..." : "Apply"}
                    </Button>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total Price:</span>
                    <div className="text-right">
                      {bookingData.discount > 0 && (
                        <div className="text-sm text-gray-500 line-through">
                          ${bookingData.totalPrice + bookingData.discount}
                        </div>
                      )}
                      <div className="text-green-600">${bookingData.totalPrice}</div>
                      {bookingData.discount > 0 && (
                        <div className="text-sm text-green-600">You saved ${bookingData.discount}!</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case 5:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                Booking Confirmed!
              </CardTitle>
              <CardDescription>Your cleaning service has been scheduled</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-6">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Thank you, {bookingData.customerName}!</h3>
                <p className="text-gray-600 mb-4">
                  Your booking has been submitted successfully. We'll contact you shortly to confirm the details.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg text-left">
                  <h4 className="font-medium mb-2">Booking Summary:</h4>
                  <p>
                    <span className="text-gray-500">Service:</span> {bookingData.serviceType}
                  </p>
                  <p>
                    <span className="text-gray-500">Date:</span> {bookingData.scheduledDate}
                  </p>
                  <p>
                    <span className="text-gray-500">Time:</span> {bookingData.scheduledTime}
                  </p>
                  <p>
                    <span className="text-gray-500">Total:</span> ${bookingData.totalPrice}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )

      default:
        return null
    }
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return bookingData.propertyType && bookingData.zipCode && bookingData.squareFootage > 0
      case 2:
        return true // Optional step
      case 3:
        return (
          bookingData.scheduledDate &&
          bookingData.scheduledTime &&
          bookingData.customerName &&
          bookingData.customerEmail &&
          bookingData.customerPhone
        )
      case 4:
        return true
      default:
        return false
    }
  }

  if (currentStep === 5) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        {renderStep()}
        <div className="mt-6 text-center">
          <Button
            onClick={() => {
              setCurrentStep(1)
              setBookingData(initialBookingData)
              setCouponApplied(false)
            }}
          >
            Book Another Service
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                step <= currentStep ? "bg-cyan-500 border-cyan-500 text-white" : "border-gray-300 text-gray-300"
              }`}
            >
              {step}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>Property</span>
          <span>Services</span>
          <span>Schedule</span>
          <span>Review</span>
        </div>
      </div>

      {renderStep()}

      {/* Navigation buttons */}
      <div className="flex justify-between mt-6">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 1}
          className="flex items-center gap-2 bg-transparent"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </Button>

        {currentStep < 4 ? (
          <Button onClick={nextStep} disabled={!isStepValid()} className="flex items-center gap-2">
            Next
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handlePaymentClick} disabled={loading || !isStepValid()} className="flex items-center gap-2">
            {loading ? "Processing..." : "Proceed to Payment"}
            <CheckCircle className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Price display */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="font-medium">Estimated Total:</span>
          <span className="text-2xl font-bold text-green-600">${bookingData.totalPrice}</span>
        </div>
        {bookingData.discount > 0 && (
          <div className="text-sm text-green-600 text-right">Discount applied: -${bookingData.discount}</div>
        )}
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPaymentSuccess={handlePaymentSuccess}
        bookingData={{
          customerName: bookingData.customerName,
          customerEmail: bookingData.customerEmail,
          customerPhone: bookingData.customerPhone,
          serviceType: bookingData.serviceType,
          scheduledDate: bookingData.scheduledDate,
          scheduledTime: bookingData.scheduledTime,
          totalPrice: bookingData.totalPrice,
          discount: bookingData.discount,
          couponCode: bookingData.couponCode,
        }}
      />

      {/* Payment Success Modal */}
      {paymentResult && (
        <PaymentSuccessModal
          isOpen={showSuccessModal}
          onClose={() => {
            setShowSuccessModal(false)
            setCurrentStep(1)
            setBookingData(initialBookingData)
            setCouponApplied(false)
          }}
          paymentResult={paymentResult}
          bookingData={{
            customerName: bookingData.customerName,
            customerEmail: bookingData.customerEmail,
            customerPhone: bookingData.customerPhone,
            serviceType: bookingData.serviceType,
            scheduledDate: bookingData.scheduledDate,
            scheduledTime: bookingData.scheduledTime,
            totalPrice: bookingData.totalPrice,
            discount: bookingData.discount,
            couponCode: bookingData.couponCode,
            bookingId: bookingData.bookingId,
          }}
        />
      )}
    </div>
  )
}
