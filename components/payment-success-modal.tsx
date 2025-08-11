"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Download, Mail, Phone } from "lucide-react"
import type { PaymentResult } from "@/lib/payment"

interface PaymentSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  paymentResult: PaymentResult
  bookingId: string
  onNewBooking: () => void
}

export default function PaymentSuccessModal({
  isOpen,
  onClose,
  paymentResult,
  bookingId,
  onNewBooking,
}: PaymentSuccessModalProps) {
  const handleDownloadReceipt = () => {
    // Create a simple receipt content
    const receiptContent = `
CLEANING SERVICE RECEIPT
========================

Transaction ID: ${paymentResult.transactionId}
Booking ID: ${bookingId}
Amount: $${paymentResult.amount}
Payment Method: ${paymentResult.paymentMethod}
Date: ${new Date(paymentResult.timestamp).toLocaleDateString()}
Time: ${new Date(paymentResult.timestamp).toLocaleTimeString()}

Thank you for your business!
    `.trim()

    // Create and download the receipt
    const blob = new Blob([receiptContent], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `receipt-${bookingId}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const handleNewBooking = () => {
    onNewBooking()
    onClose()
  }

  const handleGoHome = () => {
    window.location.href = "/"
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Payment Successful!</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>

          {/* Payment Details */}
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4 space-y-3">
              <div className="text-center">
                <p className="text-lg font-semibold text-green-800">${paymentResult.amount} Paid Successfully</p>
                <p className="text-sm text-green-600">Transaction ID: {paymentResult.transactionId}</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Booking ID:</span>
                  <span className="font-medium">{bookingId}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Method:</span>
                  <span className="font-medium capitalize">{paymentResult.paymentMethod.replace("_", " ")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date & Time:</span>
                  <span className="font-medium">{new Date(paymentResult.timestamp).toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What's Next */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">What happens next?</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-cyan-600">1</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Confirmation Email</p>
                  <p className="text-sm text-gray-600">You'll receive a confirmation email with all booking details.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-cyan-600">2</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Cleaner Assignment</p>
                  <p className="text-sm text-gray-600">
                    We'll assign a professional cleaner and contact you 24 hours before service.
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

          {/* Contact Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Need help?</h3>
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

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleDownloadReceipt}
              variant="outline"
              className="w-full flex items-center gap-2 bg-transparent"
            >
              <Download className="w-4 h-4" />
              Download Receipt
            </Button>

            <div className="grid grid-cols-2 gap-3">
              <Button onClick={handleNewBooking} variant="outline" className="bg-transparent">
                Book Again
              </Button>
              <Button onClick={handleGoHome} className="bg-cyan-500 hover:bg-cyan-600">
                Go Home
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
