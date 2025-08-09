"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Download, Mail, Phone, Calendar, CreditCard } from "lucide-react"
import type { PaymentResult } from "@/lib/payment"

interface PaymentSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  paymentResult: PaymentResult
  bookingData: {
    customerName: string
    customerEmail: string
    customerPhone: string
    serviceType: string
    scheduledDate: string
    scheduledTime: string
    totalPrice: number
    discount: number
    couponCode?: string
    bookingId?: string
  }
}

export default function PaymentSuccessModal({ isOpen, onClose, paymentResult, bookingData }: PaymentSuccessModalProps) {
  const handleDownloadReceipt = () => {
    // Create a simple receipt content
    const receiptContent = `
SPARKLE CLEAN SERVICES
Payment Receipt
========================

Transaction ID: ${paymentResult.transactionId}
Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}

CUSTOMER INFORMATION:
Name: ${bookingData.customerName}
Email: ${bookingData.customerEmail}
Phone: ${bookingData.customerPhone}

SERVICE DETAILS:
Service: ${bookingData.serviceType}
Date: ${bookingData.scheduledDate}
Time: ${bookingData.scheduledTime}
${bookingData.bookingId ? `Booking ID: ${bookingData.bookingId}` : ""}

PAYMENT DETAILS:
Payment Method: ${paymentResult.paymentMethod}
${bookingData.couponCode ? `Discount (${bookingData.couponCode}): -$${bookingData.discount}` : ""}
Total Paid: $${bookingData.totalPrice}

Thank you for choosing SparkleClean!
For support, contact us at:
Phone: (555) 123-4567
Email: support@sparkleclean.com
    `

    // Create and download the receipt
    const blob = new Blob([receiptContent], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `SparkleClean_Receipt_${paymentResult.transactionId}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const handleEmailReceipt = () => {
    const subject = `Payment Receipt - SparkleClean Service (${paymentResult.transactionId})`
    const body = `Dear ${bookingData.customerName},

Thank you for your payment! Here are your booking and payment details:

BOOKING DETAILS:
- Service: ${bookingData.serviceType}
- Date: ${bookingData.scheduledDate}
- Time: ${bookingData.scheduledTime}
- Total: $${bookingData.totalPrice}

PAYMENT DETAILS:
- Transaction ID: ${paymentResult.transactionId}
- Payment Method: ${paymentResult.paymentMethod}
- Amount Paid: $${bookingData.totalPrice}

We'll contact you 24 hours before your scheduled service to confirm details.

Best regards,
SparkleClean Team`

    const mailtoLink = `mailto:${bookingData.customerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.open(mailtoLink)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <DialogTitle className="text-2xl text-green-800">Payment Successful! 🎉</DialogTitle>
          <DialogDescription className="text-green-700">
            Your booking has been confirmed and payment processed
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Payment Confirmation */}
          <Card className="border-green-200 bg-green-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Payment Confirmed
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Transaction ID:</span>
                <Badge variant="outline" className="font-mono text-xs">
                  {paymentResult.transactionId}
                </Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>Payment Method:</span>
                <span className="font-medium">{paymentResult.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Amount Paid:</span>
                <span className="font-semibold text-green-600">${paymentResult.amount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Date & Time:</span>
                <span className="font-medium">
                  {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Booking Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Booking Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Service:</span>
                <span className="font-medium">{bookingData.serviceType}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Date & Time:</span>
                <span className="font-medium">
                  {bookingData.scheduledDate} at {bookingData.scheduledTime}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Customer:</span>
                <span className="font-medium">{bookingData.customerName}</span>
              </div>
              {bookingData.bookingId && (
                <div className="flex justify-between text-sm">
                  <span>Booking ID:</span>
                  <Badge variant="outline" className="font-mono text-xs">
                    {bookingData.bookingId}
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">What's Next?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-blue-600">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Confirmation Email</p>
                    <p className="text-sm text-gray-600">Check your email for booking confirmation and receipt</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-blue-600">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Cleaner Assignment</p>
                    <p className="text-sm text-gray-600">We'll assign a professional cleaner within 2 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-blue-600">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Pre-Service Contact</p>
                    <p className="text-sm text-gray-600">Your cleaner will contact you 24 hours before service</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-gray-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span>support@sparkleclean.com</span>
                </div>
                <p className="text-xs text-gray-600 mt-2">Available 24/7 for any questions or concerns</p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={handleDownloadReceipt}
                className="flex items-center gap-2 bg-transparent"
              >
                <Download className="h-4 w-4" />
                Download Receipt
              </Button>
              <Button variant="outline" onClick={handleEmailReceipt} className="flex items-center gap-2 bg-transparent">
                <Mail className="h-4 w-4" />
                Email Receipt
              </Button>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => (window.location.href = "/")} className="flex-1">
                Back to Home
              </Button>
              <Button onClick={onClose} className="flex-1 bg-green-600 hover:bg-green-700">
                Done
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
