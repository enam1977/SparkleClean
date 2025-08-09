"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { CreditCard, Shield, Lock, AlertCircle, Loader2, MapPin } from "lucide-react"
import { toast } from "sonner"
import {
  PAYMENT_METHODS,
  processPayment,
  formatCardNumber,
  formatExpiryDate,
  validateCardNumber,
  validateExpiryDate,
  validateCVV,
  getCardType,
  type PaymentData,
  type PaymentResult,
} from "@/lib/payment"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onPaymentSuccess: (result: PaymentResult) => void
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
  }
}

export default function PaymentModal({ isOpen, onClose, onPaymentSuccess, bookingData }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState("stripe_card")
  const [processing, setProcessing] = useState(false)
  const [paymentData, setPaymentData] = useState<PaymentData>({
    method: "stripe_card",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    paypalEmail: "",
    billingAddress: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "US",
    },
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [savePaymentMethod, setSavePaymentMethod] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  // Auto-fill customer data
  useEffect(() => {
    setPaymentData((prev) => ({
      ...prev,
      cardholderName: bookingData.customerName,
      paypalEmail: bookingData.customerEmail,
    }))
  }, [bookingData])

  const handleInputChange = (field: keyof PaymentData, value: string) => {
    setPaymentData((prev) => ({ ...prev, [field]: value }))

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleBillingAddressChange = (field: string, value: string) => {
    setPaymentData((prev) => ({
      ...prev,
      billingAddress: {
        ...prev.billingAddress!,
        [field]: value,
      },
    }))
  }

  const handleCardNumberChange = (value: string) => {
    const formatted = formatCardNumber(value)
    handleInputChange("cardNumber", formatted)
  }

  const handleExpiryDateChange = (value: string) => {
    const formatted = formatExpiryDate(value)
    handleInputChange("expiryDate", formatted)
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!agreedToTerms) {
      newErrors.terms = "You must agree to the terms and conditions"
    }

    if (selectedMethod === "stripe_card") {
      if (!paymentData.cardholderName?.trim()) {
        newErrors.cardholderName = "Cardholder name is required"
      }

      if (!validateCardNumber(paymentData.cardNumber || "")) {
        newErrors.cardNumber = "Invalid card number"
      }

      if (!validateExpiryDate(paymentData.expiryDate || "")) {
        newErrors.expiryDate = "Invalid expiry date"
      }

      if (!validateCVV(paymentData.cvv || "")) {
        newErrors.cvv = "Invalid CVV"
      }

      // Billing address validation
      if (!paymentData.billingAddress?.street?.trim()) {
        newErrors.street = "Street address is required"
      }
      if (!paymentData.billingAddress?.city?.trim()) {
        newErrors.city = "City is required"
      }
      if (!paymentData.billingAddress?.state?.trim()) {
        newErrors.state = "State is required"
      }
      if (!paymentData.billingAddress?.zipCode?.trim()) {
        newErrors.zipCode = "ZIP code is required"
      }
    }

    if (selectedMethod === "paypal") {
      if (!paymentData.paypalEmail?.trim() || !paymentData.paypalEmail.includes("@")) {
        newErrors.paypalEmail = "Valid PayPal email is required"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePayment = async () => {
    if (!validateForm()) {
      toast.error("Please fix the errors below")
      return
    }

    setProcessing(true)

    try {
      const result = await processPayment(selectedMethod, bookingData.totalPrice, {
        ...paymentData,
        method: selectedMethod,
      })

      if (result.success) {
        toast.success("Payment processed successfully!")
        onPaymentSuccess(result)
      } else {
        toast.error(result.error || "Payment failed")
        setErrors({ payment: result.error || "Payment failed" })
      }
    } catch (error) {
      console.error("Payment error:", error)
      toast.error("Payment processing failed")
      setErrors({ payment: "Payment processing failed" })
    } finally {
      setProcessing(false)
    }
  }

  const renderCardForm = () => (
    <div className="space-y-4">
      <div>
        <Label htmlFor="cardholderName">Cardholder Name</Label>
        <Input
          id="cardholderName"
          value={paymentData.cardholderName || ""}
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
            value={paymentData.cardNumber || ""}
            onChange={(e) => handleCardNumberChange(e.target.value)}
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            className={errors.cardNumber ? "border-red-500" : ""}
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <Badge variant="outline" className="text-xs">
              {getCardType(paymentData.cardNumber || "")}
            </Badge>
          </div>
        </div>
        {errors.cardNumber && <p className="text-sm text-red-500 mt-1">{errors.cardNumber}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="expiryDate">Expiry Date</Label>
          <Input
            id="expiryDate"
            value={paymentData.expiryDate || ""}
            onChange={(e) => handleExpiryDateChange(e.target.value)}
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
            value={paymentData.cvv || ""}
            onChange={(e) => handleInputChange("cvv", e.target.value.replace(/\D/g, ""))}
            placeholder="123"
            maxLength={4}
            className={errors.cvv ? "border-red-500" : ""}
          />
          {errors.cvv && <p className="text-sm text-red-500 mt-1">{errors.cvv}</p>}
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h4 className="font-medium flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          Billing Address
        </h4>

        <div>
          <Label htmlFor="street">Street Address</Label>
          <Input
            id="street"
            value={paymentData.billingAddress?.street || ""}
            onChange={(e) => handleBillingAddressChange("street", e.target.value)}
            placeholder="123 Main Street"
            className={errors.street ? "border-red-500" : ""}
          />
          {errors.street && <p className="text-sm text-red-500 mt-1">{errors.street}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              value={paymentData.billingAddress?.city || ""}
              onChange={(e) => handleBillingAddressChange("city", e.target.value)}
              placeholder="Houston"
              className={errors.city ? "border-red-500" : ""}
            />
            {errors.city && <p className="text-sm text-red-500 mt-1">{errors.city}</p>}
          </div>
          <div>
            <Label htmlFor="state">State</Label>
            <Input
              id="state"
              value={paymentData.billingAddress?.state || ""}
              onChange={(e) => handleBillingAddressChange("state", e.target.value)}
              placeholder="TX"
              maxLength={2}
              className={errors.state ? "border-red-500" : ""}
            />
            {errors.state && <p className="text-sm text-red-500 mt-1">{errors.state}</p>}
          </div>
        </div>

        <div>
          <Label htmlFor="billingZip">ZIP Code</Label>
          <Input
            id="billingZip"
            value={paymentData.billingAddress?.zipCode || ""}
            onChange={(e) => handleBillingAddressChange("zipCode", e.target.value)}
            placeholder="77001"
            className={errors.zipCode ? "border-red-500" : ""}
          />
          {errors.zipCode && <p className="text-sm text-red-500 mt-1">{errors.zipCode}</p>}
        </div>
      </div>
    </div>
  )

  const renderPayPalForm = () => (
    <div className="space-y-4">
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🅿️</div>
        <h3 className="text-lg font-semibold mb-2">Pay with PayPal</h3>
        <p className="text-gray-600 mb-4">You'll be redirected to PayPal to complete your payment securely.</p>
      </div>

      <div>
        <Label htmlFor="paypalEmail">PayPal Email (Optional)</Label>
        <Input
          id="paypalEmail"
          type="email"
          value={paymentData.paypalEmail || ""}
          onChange={(e) => handleInputChange("paypalEmail", e.target.value)}
          placeholder="your-email@example.com"
          className={errors.paypalEmail ? "border-red-500" : ""}
        />
        {errors.paypalEmail && <p className="text-sm text-red-500 mt-1">{errors.paypalEmail}</p>}
        <p className="text-xs text-gray-500 mt-1">Pre-fill your PayPal login (optional)</p>
      </div>
    </div>
  )

  const renderDigitalWalletForm = (method: string) => {
    const methodData = PAYMENT_METHODS.find((m) => m.id === method)

    return (
      <div className="space-y-4">
        <div className="text-center py-8">
          <div className="text-6xl mb-4">{methodData?.icon}</div>
          <h3 className="text-lg font-semibold mb-2">Pay with {methodData?.name}</h3>
          <p className="text-gray-600 mb-4">{methodData?.description}</p>
          <Alert>
            <Shield className="h-4 w-4" />
            <AlertDescription>
              Your payment information is processed securely and never stored on our servers.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Complete Your Payment
          </DialogTitle>
          <DialogDescription>Secure payment for your cleaning service booking</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Booking Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Booking Summary</CardTitle>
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
              {bookingData.couponCode && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount ({bookingData.couponCode}):</span>
                  <span className="font-medium">-${bookingData.discount}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total:</span>
                <span className="text-green-600">${bookingData.totalPrice}</span>
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment Method</CardTitle>
              <CardDescription>Choose your preferred payment method</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={selectedMethod} onValueChange={setSelectedMethod}>
                <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
                  {PAYMENT_METHODS.map((method) => (
                    <TabsTrigger key={method.id} value={method.id} className="text-xs">
                      <span className="mr-1">{method.icon}</span>
                      <span className="hidden sm:inline">{method.name}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>

                <div className="mt-6">
                  <TabsContent value="stripe_card">{renderCardForm()}</TabsContent>

                  <TabsContent value="paypal">{renderPayPalForm()}</TabsContent>

                  <TabsContent value="apple_pay">{renderDigitalWalletForm("apple_pay")}</TabsContent>

                  <TabsContent value="google_pay">{renderDigitalWalletForm("google_pay")}</TabsContent>
                </div>
              </Tabs>
            </CardContent>
          </Card>

          {/* Payment Options */}
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox id="savePayment" checked={savePaymentMethod} onCheckedChange={setSavePaymentMethod} />
                  <Label htmlFor="savePayment" className="text-sm">
                    Save payment method for future bookings
                  </Label>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={agreedToTerms}
                    onCheckedChange={setAgreedToTerms}
                    className={errors.terms ? "border-red-500" : ""}
                  />
                  <div className="space-y-1">
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the{" "}
                      <a href="/terms" className="text-blue-600 hover:underline">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="/privacy" className="text-blue-600 hover:underline">
                        Privacy Policy
                      </a>
                    </Label>
                    {errors.terms && <p className="text-sm text-red-500">{errors.terms}</p>}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Notice */}
          <Alert>
            <Lock className="h-4 w-4" />
            <AlertDescription>
              <strong>Secure Payment:</strong> Your payment information is encrypted and processed securely. We never
              store your payment details on our servers.
            </AlertDescription>
          </Alert>

          {/* Error Display */}
          {errors.payment && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{errors.payment}</AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onClose} disabled={processing} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              disabled={processing || !agreedToTerms}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              {processing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Pay ${bookingData.totalPrice}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
