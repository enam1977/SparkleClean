"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { CheckCircle, XCircle, Calendar, MapPin, DollarSign, User } from "lucide-react"

interface Booking {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  serviceType: string
  propertyType: string
  zipCode: string
  scheduledDate: string
  scheduledTime: string
  totalPrice: number
  status: "pending" | "assigned" | "confirmed" | "completed" | "cancelled"
  assignedCleaner?: string
  couponCode?: string
  discount?: number
  specialInstructions?: string
}

export default function CleanerAcceptPage() {
  const params = useParams()
  const bookingId = params.bookingId as string
  const [booking, setBooking] = useState<Booking | null>(null)
  const [cleanerName, setCleanerName] = useState("")
  const [cleanerEmail, setCleanerEmail] = useState("")
  const [notes, setNotes] = useState("")
  const [isAccepted, setIsAccepted] = useState(false)
  const [isDeclined, setIsDeclined] = useState(false)

  useEffect(() => {
    // Load booking from localStorage (in production, this would be an API call)
    const savedBookings = localStorage.getItem("bookings")
    if (savedBookings) {
      const bookings = JSON.parse(savedBookings)
      const foundBooking = bookings.find((b: Booking) => b.id === bookingId)
      if (foundBooking) {
        setBooking(foundBooking)
      }
    }
  }, [bookingId])

  const handleAccept = () => {
    if (!cleanerName || !cleanerEmail) {
      alert("Please enter your name and email")
      return
    }

    if (booking) {
      // Update booking status
      const savedBookings = localStorage.getItem("bookings")
      if (savedBookings) {
        const bookings = JSON.parse(savedBookings)
        const updatedBookings = bookings.map((b: Booking) =>
          b.id === bookingId ? { ...b, status: "confirmed", assignedCleaner: cleanerName } : b,
        )
        localStorage.setItem("bookings", JSON.stringify(updatedBookings))
      }

      // Simulate notification to owner
      console.log(`📧 Notification sent to owner:`)
      console.log(`✅ Booking ${bookingId} has been accepted by ${cleanerName} (${cleanerEmail})`)
      console.log(`Customer: ${booking.customerName}`)
      console.log(`Date: ${booking.scheduledDate} at ${booking.scheduledTime}`)
      console.log(`Service: ${booking.serviceType} - ${booking.propertyType}`)
      console.log(`Price: $${booking.totalPrice}`)
      if (notes) {
        console.log(`Cleaner Notes: ${notes}`)
      }

      setIsAccepted(true)
    }
  }

  const handleDecline = () => {
    if (booking) {
      // Simulate notification to owner
      console.log(`📧 Notification sent to owner:`)
      console.log(`❌ Booking ${bookingId} has been declined by cleaner`)
      console.log(`Customer: ${booking.customerName}`)
      console.log(`Date: ${booking.scheduledDate} at ${booking.scheduledTime}`)
      console.log(`Reason: ${notes || "No reason provided"}`)

      setIsDeclined(true)
    }
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Booking Not Found</CardTitle>
            <CardDescription className="text-center">
              The booking you're looking for doesn't exist or has been removed.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  if (isAccepted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-700">Booking Accepted!</CardTitle>
            <CardDescription>
              You have successfully accepted this cleaning job. The customer and owner have been notified.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-medium text-green-800 mb-2">Next Steps:</h3>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• You will receive a confirmation email with customer details</li>
                <li>• Contact the customer 24 hours before the appointment</li>
                <li>• Arrive on time with all necessary cleaning supplies</li>
                <li>• Complete the job and update the status in your cleaner portal</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isDeclined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl text-red-700">Booking Declined</CardTitle>
            <CardDescription>
              You have declined this cleaning job. The owner has been notified and will assign it to another cleaner.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">New Cleaning Job Available</h1>
          <p className="text-gray-600">Review the details and accept or decline this booking</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Booking Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-blue-500" />
                Booking Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">Date</Label>
                  <p className="font-medium">{booking.scheduledDate}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Time</Label>
                  <p className="font-medium">{booking.scheduledTime}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Service Type</Label>
                  <p className="font-medium">{booking.serviceType}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Property Type</Label>
                  <p className="font-medium">{booking.propertyType}</p>
                </div>
              </div>

              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                <span className="text-sm text-gray-500">ZIP Code:</span>
                <span className="ml-1 font-medium">{booking.zipCode}</span>
              </div>

              <div className="flex items-center">
                <DollarSign className="h-4 w-4 mr-2 text-green-500" />
                <span className="text-lg font-bold text-green-600">${booking.totalPrice}</span>
                {booking.couponCode && (
                  <Badge variant="outline" className="ml-2">
                    Coupon: {booking.couponCode}
                  </Badge>
                )}
              </div>

              {booking.specialInstructions && (
                <div>
                  <Label className="text-sm font-medium text-gray-500">Special Instructions</Label>
                  <p className="text-sm bg-gray-50 p-3 rounded-lg mt-1">{booking.specialInstructions}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2 text-blue-500" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-500">Name</Label>
                <p className="font-medium">{booking.customerName}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-500">Email</Label>
                <p className="font-medium">{booking.customerEmail}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-500">Phone</Label>
                <p className="font-medium">{booking.customerPhone}</p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">Important Notes:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Contact customer 24 hours before appointment</li>
                  <li>• Confirm access details and parking</li>
                  <li>• Bring all necessary cleaning supplies</li>
                  <li>• Take before/after photos if requested</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cleaner Response Form */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Your Response</CardTitle>
            <CardDescription>Please provide your information and accept or decline this job</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cleanerName">Your Name *</Label>
                <Input
                  id="cleanerName"
                  value={cleanerName}
                  onChange={(e) => setCleanerName(e.target.value)}
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <Label htmlFor="cleanerEmail">Your Email *</Label>
                <Input
                  id="cleanerEmail"
                  type="email"
                  value={cleanerEmail}
                  onChange={(e) => setCleanerEmail(e.target.value)}
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any questions or special notes about this job..."
                rows={3}
              />
            </div>

            <div className="flex space-x-4 pt-4">
              <Button onClick={handleAccept} className="flex-1 bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Accept Job
              </Button>
              <Button
                onClick={handleDecline}
                variant="outline"
                className="flex-1 border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Decline Job
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
