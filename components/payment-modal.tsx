"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Lock, AlertCircle } from "lucide-react"
import { toast } from "sonner"
import {
  processPayment,
  formatCardNumber,
  formatExpiryDate,
  validateCardNumber,
  validateExpiryDate,
  validateCVV,
  getCardType,
  PAYMENT_METHODS,
  type PaymentData,
  type PaymentResult,
} from "@/lib/payment"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  amount: number
  onSuccess: (result: PaymentResult) => void
  bookingDetails: {
    customerName: string
    customerEmail: string
    serviceType: string
    scheduledDate: string
    scheduledTime: string
  }
}

export default function PaymentModal({ isOpen, onClose, amount, onSuccess, bookingDetails }: PaymentModalProps) {
  const [paymentData, setPaymentData] = useState<PaymentData>({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: bookingDetails.customerName,
    billingAddress: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "US",
    },
  })

  const [processing, setProcessing] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (field: keyof PaymentData | string, value: string) => {
    if (field === "cardNumber") {
      const formatted = formatCardNumber(value)
      setPaymentData((prev) => ({ ...prev, cardNumber: formatted }))
    } else if (field === "expiryDate") {
      const formatted = formatExpiryDate(value)
      setPaymentData((prev) => ({ ...prev, expiryDate: formatted }))
    } else if (field === "cvv") {
      // Only allow digits and limit to 4 characters
      const cleaned = value.replace(/\D/g, "").substring(0, 4)
      setPaymentData((prev) => ({ ...prev, cvv: cleaned }))
    } else if (field.startsWith("billingAddress.")) {
      const addressField = field.split(".")[1]
      setPaymentData((prev) => ({
        ...prev,
        billingAddress: {
          ...prev.billingAddress,
          [addressField]: value,
        },
      }))
    } else {
      setPaymentData((prev) => ({ ...prev, [field]: value }))
    }

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!paymentData.cardholderName.trim()) {
      newErrors.cardholderName = "Cardholder name is required"
    }

    if (!validateCardNumber(paymentData.cardNumber)) {
      newErrors.cardNumber = "Please enter a valid card number"
    }

    if (!validateExpiryDate(paymentData.expiryDate)) {
      newErrors.expiryDate = "Please enter a valid expiry date"
    }

    if (!validateCVV(paymentData.cvv)) {
      newErrors.cvv = "Please enter a valid CVV"
    }

    if (!paymentData.billingAddress.street.trim()) {
      newErrors["billingAddress.street"] = "Street address is required"
    }

    if (!paymentData.billingAddress.city.trim()) {
      newErrors["billingAddress.city"] = "City is required"
    }

    if (!paymentData.billingAddress.state.trim()) {
      newErrors["billingAddress.state"] = "State is required"
    }

    if (!paymentData.billingAddress.zipCode.trim()) {
      newErrors["billingAddress.zipCode"] = "ZIP code is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error("Please fix the errors in the form")
      return
    }

    setProcessing(true)

    try {
      const result = await processPayment(paymentData, amount, PAYMENT_METHODS.CREDIT_CARD)

      if (result.success) {
        toast.success("Payment successful!")
        onSuccess(result)
      } else {
        toast.error(result.error || "Payment failed")
      }
    } catch (error) {
      console.error("Payment error:", error)
      toast.error("Payment processing failed. Please try again.")
    } finally {
      setProcessing(false)
    }
  }

  const cardType = getCardType(paymentData.cardNumber)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Complete Your Payment
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Payment Form */}
          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Card Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Card Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="cardholderName">Cardholder Name</Label>
                    <Input
                      id="cardholderName"
                      value={paymentData.cardholderName}
                      onChange={(e) => handleInputChange("cardholderName", e.target.value)}
                      placeholder="John Doe"
                      className={errors.cardholderName ? "border-red-500" : ""}
                    />
                    {errors.cardholderName && <p className="text-sm text-red-500 mt-1">{errors.cardholderName}</p>}
                  </div>

                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative">
                      <Input
                        id="cardNumber"
                        value={paymentData.cardNumber}
                        onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className={errors.cardNumber ? "border-red-500" : ""}
                      />
                      {cardType !== "Unknown" && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                          {cardType}
                        </div>
                      )}
                    </div>
                    {errors.cardNumber && <p className="text-sm text-red-500 mt-1">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiryDate">Expiry Date</Label>
                      <Input
                        id="expiryDate"
                        value={paymentData.expiryDate}
                        onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                        placeholder="MM/YY"
                        maxLength={5}
                        className={errors.expiryDate ? "border-red-500" : ""}
                      />
                      {errors.expiryDate && <p className="text-sm text-red-500 mt-1">{errors.expiryDate}</p>}
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        value={paymentData.cvv}
                        onChange={(e) => handleInputChange("cvv", e.target.value)}
                        placeholder="123"
                        maxLength={4}
                        className={errors.cvv ? "border-red-500" : ""}
                      />
                      {errors.cvv && <p className="text-sm text-red-500 mt-1">{errors.cvv}</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Billing Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Billing Address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="street">Street Address</Label>
                    <Input
                      id="street"
                      value={paymentData.billingAddress.street}
                      onChange={(e) => handleInputChange("billingAddress.street", e.target.value)}
                      placeholder="123 Main St"
                      className={errors["billingAddress.street"] ? "border-red-500" : ""}
                    />
                    {errors["billingAddress.street"] && (
                      <p className="text-sm text-red-500 mt-1">{errors["billingAddress.street"]}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={paymentData.billingAddress.city}
                        onChange={(e) => handleInputChange("billingAddress.city", e.target.value)}
                        placeholder="Houston"
                        className={errors["billingAddress.city"] ? "border-red-500" : ""}
                      />
                      {errors["billingAddress.city"] && (
                        <p className="text-sm text-red-500 mt-1">{errors["billingAddress.city"]}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={paymentData.billingAddress.state}
                        onChange={(e) => handleInputChange("billingAddress.state", e.target.value)}
                        placeholder="TX"
                        maxLength={2}
                        className={errors["billingAddress.state"] ? "border-red-500" : ""}
                      />
                      {errors["billingAddress.state"] && (
                        <p className="text-sm text-red-500 mt-1">{errors["billingAddress.state"]}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      value={paymentData.billingAddress.zipCode}
                      onChange={(e) => handleInputChange("billingAddress.zipCode", e.target.value)}
                      placeholder="77001"
                      className={errors["billingAddress.zipCode"] ? "border-red-500" : ""}
                    />
                    {errors["billingAddress.zipCode"] && (
                      <p className="text-sm text-red-500 mt-1">{errors["billingAddress.zipCode"]}</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Security Notice */}
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                <Lock className="h-4 w-4" />
                <span>Your payment information is encrypted and secure</span>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={processing}
                  className="flex-1 bg-transparent"
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={processing} className="flex-1 bg-cyan-500 hover:bg-cyan-600">
                  {processing ? "Processing..." : `Pay $${amount}`}
                </Button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Service:</span>
                    <span>{bookingDetails.serviceType}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Customer:</span>
                    <span>{bookingDetails.customerName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Email:</span>
                    <span>{bookingDetails.customerEmail}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Date:</span>
                    <span>{bookingDetails.scheduledDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Time:</span>
                    <span>{bookingDetails.scheduledTime}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>${amount}</span>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium">Payment Policy</p>
                      <p>
                        You will be charged immediately upon booking confirmation. Cancel anytime before 24 hours for a
                        full refund.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
