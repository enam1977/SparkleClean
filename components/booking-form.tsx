"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>We'll use this to confirm your booking</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
                  <Label htmlFor="customerPhone">Phone Number *</Label>
                  <Input
                    id="customerPhone"
                    type="tel"
                    value={bookingData.customerPhone}
                    onChange={(e) => handleInputChange("customerPhone", e.target.value)}
                    placeholder="(555) 123-4567"
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="customerEmail">Email Address *</Label>
                <Input
                  id="customerEmail"
                  type="email"
                  value={bookingData.customerEmail}
                  onChange={(e) => handleInputChange("customerEmail", e.target.value)}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Property Details */}
          <Card>
            <CardHeader>
              <CardTitle>Property Details</CardTitle>
              <CardDescription>Help us understand your space</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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

              {category === "residential" && (
                <div className="space-y-4">
                  <Label>Room Count</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { key: "bedrooms", label: "Bedrooms" },
                      { key: "fullBathrooms", label: "Full Bathrooms" },
                      { key: "halfBathrooms", label: "Half Bathrooms" },
                      { key: "livingRooms", label: "Living Rooms" },
                      { key: "kitchens", label: "Kitchens" },
                      { key: "diningRooms", label: "Dining Rooms" },
                    ].map(({ key, label }) => (
                      <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm font-medium">{label}</span>
                        <div className="flex items-center gap-2">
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
                            className="h-8 w-8 p-0"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">
                            {bookingData[key as keyof BookingData] as number}
                          </span>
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
                            className="h-8 w-8 p-0"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Additional Services */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Services</CardTitle>
              <CardDescription>Enhance your cleaning with these optional services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {additionalServicesList.map((service) => (
                  <div
                    key={service.id}
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                      bookingData.additionalServices.includes(service.id)
                        ? "border-cyan-500 bg-cyan-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => handleAdditionalServiceToggle(service.id)}
                  >
                    <div>
                      <span className="font-medium">{service.name}</span>
                      <div className="text-sm text-gray-500">+${service.price}</div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        bookingData.additionalServices.includes(service.id)
                          ? "border-cyan-500 bg-cyan-500"
                          : "border-gray-300"
                      }`}
                    >
                      {bookingData.additionalServices.includes(service.id) && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Scheduling */}
          <Card>
            <CardHeader>
              <CardTitle>Schedule Your Service</CardTitle>
              <CardDescription>Choose your preferred date and time</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="scheduledDate">Preferred Date *</Label>
                  <Input
                    id="scheduledDate"
                    type="date"
                    value={bookingData.scheduledDate}
                    onChange={(e) => handleInputChange("scheduledDate", e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="scheduledTime">Preferred Time *</Label>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cleaningFrequency">Cleaning Frequency</Label>
                  <Select
                    value={bookingData.cleaningFrequency}
                    onValueChange={(value) => handleInputChange("cleaningFrequency", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {cleaningFrequencies.map((frequency) => (
                        <SelectItem key={frequency} value={frequency}>
                          {frequency}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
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
              </div>
            </CardContent>
          </Card>

          {/* Special Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Special Instructions</CardTitle>
              <CardDescription>Any specific requests or notes for our team</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={bookingData.specialInstructions}
                onChange={(e) => handleInputChange("specialInstructions", e.target.value)}
                placeholder="Please let us know about any special requirements, access instructions, or areas that need extra attention..."
                rows={4}
              />
            </CardContent>
          </Card>
        </div>

        {/* Price Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Service Type:</span>
                  <span>{propertyTypeNames[propertyType]}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Square Footage:</span>
                  <span>{bookingData.squareFootage} sq ft</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Package:</span>
                  <span>{bookingData.cleaningPackage}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Frequency:</span>
                  <span>{bookingData.cleaningFrequency}</span>
                </div>
                {bookingData.additionalServices.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-sm font-medium">Additional Services:</span>
                    {bookingData.additionalServices.map((serviceId) => {
                      const service = additionalServicesList.find((s) => s.id === serviceId)
                      return (
                        <div key={serviceId} className="flex justify-between text-sm text-gray-600 ml-2">
                          <span>• {service?.name}</span>
                          <span>+${service?.price}</span>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              <Separator />

              {/* Coupon Code */}
              <div className="space-y-3">
                <Label htmlFor="couponCode">Coupon Code</Label>
                <div className="flex gap-2">
                  <Input
                    id="couponCode"
                    value={bookingData.couponCode}
                    onChange={(e) => handleInputChange("couponCode", e.target.value)}
                    placeholder="Enter code"
                    disabled={couponApplied}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={validateCouponCode}
                    disabled={couponValidating || couponApplied}
                    className="shrink-0 bg-transparent"
                  >
                    {couponValidating ? "..." : couponApplied ? "✓" : "Apply"}
                  </Button>
                </div>
                {couponApplied && bookingData.discount > 0 && (
                  <div className="flex items-center gap-2 text-green-600 text-sm">
                    <Tag className="h-4 w-4" />
                    <span>Coupon applied! You saved ${bookingData.discount}</span>
                  </div>
                )}
              </div>

              <Separator />

              {/* Price Breakdown */}
              <div className="space-y-2">
                {bookingData.discount > 0 && (
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal:</span>
                    <span>${bookingData.totalPrice + bookingData.discount}</span>
                  </div>
                )}
                {bookingData.discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount:</span>
                    <span>-${bookingData.discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>${bookingData.totalPrice}</span>
                </div>
              </div>

              <Button
                onClick={handlePaymentClick}
                className="w-full bg-cyan-500 hover:bg-cyan-600"
                size="lg"
                disabled={loading}
              >
                {loading ? "Processing..." : `Book Now - $${bookingData.totalPrice}`}
              </Button>

              <p className="text-xs text-gray-500 text-center">
                You'll be charged after service completion. Cancel anytime before 24 hours.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          amount={bookingData.totalPrice}
          onSuccess={handlePaymentSuccess}
          bookingDetails={{
            customerName: bookingData.customerName,
            customerEmail: bookingData.customerEmail,
            serviceType: `${category} - ${propertyTypeNames[propertyType]}`,
            scheduledDate: bookingData.scheduledDate,
            scheduledTime: bookingData.scheduledTime,
          }}
        />
      )}

      {/* Success Modal */}
      {showSuccessModal && paymentResult && (
        <PaymentSuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          paymentResult={paymentResult}
          bookingId={bookingData.bookingId || ""}
          onNewBooking={resetForm}
        />
      )}
    </div>
  )
}
