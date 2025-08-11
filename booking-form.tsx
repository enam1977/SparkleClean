"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Minus, Plus, Tag, CheckCircle, Phone, Mail } from "lucide-react"
import { toast } from "sonner"
import {
  createBooking,
  sendBookingNotification,
  getPricingSettings,
  validateFirstTimeClientCoupon,
} from "@/lib/database"
import type { PricingSetting } from "@/lib/supabase"
import PaymentModal from "@/components/payment-modal"
import PaymentSuccessModal from "@/components/payment-success-modal"
import type { PaymentResult } from "@/lib/payment"

interface BookingFormProps {
  propertyType: string
  category: string | null
  zipCode: string | null
  onBack: () => void
}

interface BookingData {
  customerName: string
  customerEmail: string
  customerPhone: string
  squareFootage: number
  bedrooms: number
  fullBathrooms: number
  halfBathrooms: number
  livingRooms: number
  kitchens: number
  diningRooms: number
  additionalServices: string[]
  scheduledDate: string
  scheduledTime: string
  cleaningFrequency: string
  cleaningPackage: string
  specialInstructions: string
  couponCode: string
  discount: number
  totalPrice: number
  bookingId?: string
}

const propertyTypeNames: { [key: string]: string } = {
  "single-family": "Single Family Home",
  townhouse: "Townhouse",
  apartment: "Apartment",
  condo: "Condominium",
  office: "Office Space",
  retail: "Retail Store",
  restaurant: "Restaurant",
  warehouse: "Warehouse",
}

const additionalServicesList = [
  { id: "oven", name: "Inside Oven", price: 26 },
  { id: "fridge", name: "Inside Refrigerator", price: 20 },
  { id: "windows", name: "Window Cleaning", price: 30 },
  { id: "carpet", name: "Carpet Cleaning", price: 39 },
  { id: "blinds", name: "Blinds & Curtains", price: 24 },
  { id: "spiders", name: "Spider Nest Removal", price: 12 },
  { id: "floor", name: "Floor Cleaning", price: 32 },
]

const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"]
const cleaningFrequencies = ["One-time", "Weekly", "Bi-weekly", "Monthly"]
const cleaningPackages = ["Basic", "Standard", "Premium"]

export default function BookingForm({ propertyType, category, zipCode, onBack }: BookingFormProps) {
  const [bookingData, setBookingData] = useState<BookingData>({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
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
  })

  const [loading, setLoading] = useState(false)
  const [couponValidating, setCouponValidating] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)
  const [bookingId, setBookingId] = useState<string | null>(null)
  const [pricingSettings, setPricingSettings] = useState<PricingSetting[]>([])

  const [couponApplied, setCouponApplied] = useState(false)

  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null)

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

  const useCoupon = async (couponCode: string) => {
    // Placeholder for useCoupon logic
  }

  // Helper function to get pricing value
  const getPricingValue = (settingType: string, settingKey: string): number => {
    const setting = pricingSettings.find((s) => s.setting_type === settingType && s.setting_key === settingKey)
    return setting?.setting_value || 0
  }

  // Calculate total price
  const calculatePrice = () => {
    let basePrice = 0

    // Get base price based on property type
    if (category === "residential") {
      if (propertyType === "single-family") {
        basePrice = getPricingValue("residential_base", "single_family") || 118
      } else if (propertyType === "townhouse") {
        basePrice = getPricingValue("residential_base", "townhouse") || 102
      } else if (propertyType === "apartment") {
        basePrice = getPricingValue("residential_base", "apartment") || 94
      } else if (propertyType === "condo") {
        basePrice = getPricingValue("residential_base", "condo") || 98
      }
    } else if (category === "commercial") {
      if (propertyType === "office") {
        basePrice = getPricingValue("commercial_base", "office") || 150
      } else if (propertyType === "retail") {
        basePrice = getPricingValue("commercial_base", "retail") || 120
      } else if (propertyType === "restaurant") {
        basePrice = getPricingValue("commercial_base", "restaurant") || 180
      } else if (propertyType === "warehouse") {
        basePrice = getPricingValue("commercial_base", "warehouse") || 200
      }
    }

    // Apply square footage factor
    const sqftFactor = bookingData.squareFootage / 1000
    const sqftMultiplier =
      category === "residential"
        ? getPricingValue("residential_base", "sqft_factor") || 0.4
        : getPricingValue("commercial_base", "sqft_factor") || 0.25

    basePrice = basePrice * (1 + sqftFactor * sqftMultiplier)

    // Add room pricing (for residential only)
    let roomsPrice = 0
    if (category === "residential") {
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
      frequencyMultiplier = 0.85
    } else if (bookingData.cleaningFrequency === "Bi-weekly") {
      frequencyMultiplier = 0.9
    } else if (bookingData.cleaningFrequency === "Monthly") {
      frequencyMultiplier = 0.95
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

  const handleCountChange = (setter: (value: number) => void, current: number, increment: boolean) => {
    const newValue = increment ? current + 1 : Math.max(0, current - 1)
    setter(newValue)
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

    if (!bookingData.customerEmail || !bookingData.customerPhone) {
      toast.error("Please enter your email and phone number first to validate the coupon")
      return
    }

    setCouponValidating(true)
    try {
      const result = await validateFirstTimeClientCoupon(
        bookingData.couponCode,
        bookingData.customerEmail,
        bookingData.customerPhone,
        bookingData.totalPrice + bookingData.discount,
      )

      if (result.valid && result.discount) {
        setBookingData((prev) => ({ ...prev, discount: result.discount! }))
        setCouponApplied(true)
        toast.success(`Coupon applied! You saved $${result.discount}`)
      } else {
        setBookingData((prev) => ({ ...prev, discount: 0 }))
        setCouponApplied(false)
        toast.error(result.error || "Invalid or expired coupon code")
      }
    } catch (error) {
      console.error("Coupon validation failed:", error)
      toast.error("Failed to validate coupon")
    } finally {
      setCouponValidating(false)
    }
  }

  const handlePaymentClick = () => {
    // Validate required fields first
    if (!bookingData.customerName || !bookingData.customerEmail || !bookingData.customerPhone) {
      toast.error("Please fill in all contact information")
      return
    }

    if (!bookingData.scheduledDate || !bookingData.scheduledTime) {
      toast.error("Please select a date and time")
      return
    }

    // Show payment modal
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
        service_type: `${category} - ${propertyTypeNames[propertyType]}`,
        property_type: propertyTypeNames[propertyType],
        zip_code: zipCode || "",
        scheduled_date: bookingData.scheduledDate,
        scheduled_time: bookingData.scheduledTime,
        total_price: bookingData.totalPrice,
        status: "confirmed", // Changed from "pending" since payment is complete
        coupon_code: bookingData.couponCode || undefined,
        discount: bookingData.discount,
        special_instructions: bookingData.specialInstructions || undefined,
        square_footage: bookingData.squareFootage,
        rooms:
          category === "residential"
            ? {
                bedrooms: bookingData.bedrooms,
                fullBathrooms: bookingData.fullBathrooms,
                halfBathrooms: bookingData.halfBathrooms,
                livingRooms: bookingData.livingRooms,
                kitchens: bookingData.kitchens,
                diningRooms: bookingData.diningRooms,
              }
            : undefined,
        additional_services: bookingData.additionalServices,
        cleaning_frequency: bookingData.cleaningFrequency,
        cleaning_package: bookingData.cleaningPackage,
      })

      // Send notifications
      await sendBookingNotification(booking)

      // Update booking data with ID for success modal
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

  const resetForm = () => {
    setBookingSuccess(false)
    setBookingId(null)
    setBookingData({
      customerName: "",
      customerEmail: "",
      customerPhone: "",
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
    })
    setCouponApplied(false)
  }

  // Show success screen
  if (bookingSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="border-green-200 bg-green-50">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-800">Booking Successful! 🎉</CardTitle>
            <CardDescription className="text-green-700">
              Your cleaning service has been booked successfully
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                <strong>Booking ID:</strong> {bookingId}
                <br />
                <strong>Service:</strong> {propertyTypeNames[propertyType]} Cleaning
                <br />
                <strong>Date & Time:</strong> {bookingData.scheduledDate} at {bookingData.scheduledTime}
                <br />
                <strong>Total Price:</strong> ${bookingData.totalPrice}
              </AlertDescription>
            </Alert>

            <div className="bg-white rounded-lg p-4 border border-green-200">
              <h3 className="font-semibold text-gray-900 mb-3">What happens next?</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-cyan-600">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Confirmation Call</p>
                    <p className="text-sm text-gray-600">
                      We'll call you within 2 hours to confirm details and answer any questions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-cyan-600">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Cleaner Assignment</p>
                    <p className="text-sm text-gray-600">
                      We'll assign a professional cleaner and send you their details 24 hours before service.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-cyan-600">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Service Day</p>
                    <p className="text-sm text-gray-600">
                      Your cleaner will arrive on time and provide exceptional service.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Need to contact us?</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span>support@cleaningservice.com</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={resetForm} variant="outline" className="flex-1 bg-transparent">
                Book Another Service
              </Button>
              <Button onClick={() => (window.location.href = "/")} className="flex-1 bg-cyan-500 hover:bg-cyan-600">
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Button variant="outline" onClick={onBack} className="mb-4 flex items-center gap-2 bg-transparent">
          <ArrowLeft className="h-4 w-4" />
          Back to Property Types
        </Button>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{propertyTypeNames[propertyType]} Cleaning</h2>
          <p className="text-gray-600">Customize your cleaning service and get an instant quote</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Property Details */}
          <Card>
            <CardHeader>
              <CardTitle>Property Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="squareFootage">Square Footage</Label>
                <div className="flex items-center space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      handleCountChange(
                        (value) => handleInputChange("squareFootage", value),
                        bookingData.squareFootage,
                        false,
                      )
                    }
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    type="number"
                    value={bookingData.squareFootage}
                    onChange={(e) => handleInputChange("squareFootage", Number(e.target.value))}
                    className="text-center"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      handleCountChange(
                        (value) => handleInputChange("squareFootage", value),
                        bookingData.squareFootage,
                        true,
                      )
                    }
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rooms (only for residential) */}
          {category === "residential" && (
            <Card>
              <CardHeader>
                <CardTitle>Rooms</CardTitle>
                <CardDescription>Specify the number of each room type</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key: "bedrooms", label: "Bedrooms" },
                    { key: "fullBathrooms", label: "Full Bathrooms" },
                    { key: "halfBathrooms", label: "Half Bathrooms" },
                    { key: "livingRooms", label: "Living Rooms" },
                    { key: "kitchens", label: "Kitchens" },
                    { key: "diningRooms", label: "Dining Rooms" },
                  ].map(({ key, label }) => (
                    <div key={key}>
                      <Label>{label}</Label>
                      <div className="flex items-center space-x-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleCountChange(
                              (value) => handleInputChange(key as keyof BookingData, value),
                              bookingData[key as keyof BookingData] as number,
                              false,
                            )
                          }
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center">{bookingData[key as keyof BookingData]}</span>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleCountChange(
                              (value) => handleInputChange(key as keyof BookingData, value),
                              bookingData[key as keyof BookingData] as number,
                              true,
                            )
                          }
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Service Options */}
          <Card>
            <CardHeader>
              <CardTitle>Service Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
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
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {cleaningFrequencies.map((freq) => (
                        <SelectItem key={freq} value={freq}>
                          {freq} {freq !== "One-time" && "(Discount applied)"}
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
                    <div
                      key={service.id}
                      className={`border rounded-lg p-3 cursor-pointer transition-all ${
                        bookingData.additionalServices.includes(service.id)
                          ? "border-cyan-500 bg-cyan-50"
                          : "border-gray-200 hover:border-cyan-300"
                      }`}
                      onClick={() => handleAdditionalServiceToggle(service.id)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{service.name}</span>
                        <Badge variant="outline">
                          +${getPricingValue("additional_services", service.id) || service.price}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Schedule & Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Schedule & Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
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
                    <Label htmlFor="customerName">Full Name *</Label>
                    <Input
                      id="customerName"
                      value={bookingData.customerName}
                      onChange={(e) => handleInputChange("customerName", e.target.value)}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="customerEmail">Email *</Label>
                    <Input
                      id="customerEmail"
                      type="email"
                      value={bookingData.customerEmail}
                      onChange={(e) => handleInputChange("customerEmail", e.target.value)}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="customerPhone">Phone Number *</Label>
                  <Input
                    id="customerPhone"
                    type="tel"
                    value={bookingData.customerPhone}
                    onChange={(e) => handleInputChange("customerPhone", e.target.value)}
                    placeholder="+1 (555) 123-4567"
                    required
                  />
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
        </div>

        {/* Price Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Price Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-600 mb-2">${bookingData.totalPrice}</div>
                  <p className="text-gray-600">
                    {propertyTypeNames[propertyType]} • {bookingData.squareFootage} sqft
                  </p>
                  {bookingData.discount > 0 && (
                    <div className="mt-2">
                      <div className="text-sm text-gray-500 line-through">
                        ${bookingData.totalPrice + bookingData.discount}
                      </div>
                      <div className="text-sm text-green-600 font-medium">You saved ${bookingData.discount}!</div>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Coupon Code Section */}
                <div className="space-y-2">
                  <Label htmlFor="couponCode" className="flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Coupon Code
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="couponCode"
                      value={bookingData.couponCode}
                      onChange={(e) => handleInputChange("couponCode", e.target.value.toUpperCase())}
                      placeholder="Enter coupon code"
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      onClick={validateCouponCode}
                      disabled={couponValidating || !bookingData.couponCode.trim()}
                      size="sm"
                    >
                      {couponValidating ? "Checking..." : "Apply"}
                    </Button>
                  </div>
                  {couponApplied && (
                    <div className="text-sm text-green-600 flex items-center gap-1">
                      ✓ Coupon "{bookingData.couponCode}" applied
                    </div>
                  )}
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Base Price</span>
                    <span>Included</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Package ({bookingData.cleaningPackage})</span>
                    <span>
                      {bookingData.cleaningPackage === "Premium"
                        ? "+30%"
                        : bookingData.cleaningPackage === "Basic"
                          ? "-20%"
                          : "Standard"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frequency ({bookingData.cleaningFrequency})</span>
                    <span>
                      {bookingData.cleaningFrequency === "Weekly"
                        ? "-15%"
                        : bookingData.cleaningFrequency === "Bi-weekly"
                          ? "-10%"
                          : bookingData.cleaningFrequency === "Monthly"
                            ? "-5%"
                            : "No discount"}
                    </span>
                  </div>
                  {bookingData.additionalServices.length > 0 && (
                    <div className="flex justify-between">
                      <span>Additional Services</span>
                      <span>
                        +$
                        {bookingData.additionalServices.reduce((total, serviceId) => {
                          const service = additionalServicesList.find((s) => s.id === serviceId)
                          return total + (getPricingValue("additional_services", serviceId) || service?.price || 0)
                        }, 0)}
                      </span>
                    </div>
                  )}
                  {bookingData.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Coupon Discount</span>
                      <span>-${bookingData.discount}</span>
                    </div>
                  )}
                </div>

                <Separator />

                <Button
                  onClick={handlePaymentClick}
                  disabled={loading}
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
                  size="lg"
                >
                  {loading ? "Processing Your Booking..." : "Book This Service"}
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  * Final price may vary based on actual property condition
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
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
          serviceType: `${category} - ${propertyTypeNames[propertyType]}`,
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
            resetForm()
          }}
          paymentResult={paymentResult}
          bookingData={{
            customerName: bookingData.customerName,
            customerEmail: bookingData.customerEmail,
            customerPhone: bookingData.customerPhone,
            serviceType: `${category} - ${propertyTypeNames[propertyType]}`,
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
