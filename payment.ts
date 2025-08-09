// Payment processing utilities
export interface PaymentMethod {
  id: string
  type: "card" | "paypal" | "apple_pay" | "google_pay"
  name: string
  icon: string
  description: string
}

export interface PaymentData {
  method: string
  cardNumber?: string
  expiryDate?: string
  cvv?: string
  cardholderName?: string
  paypalEmail?: string
  billingAddress?: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
}

export interface PaymentResult {
  success: boolean
  transactionId?: string
  error?: string
  paymentMethod?: string
  amount?: number
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "stripe_card",
    type: "card",
    name: "Credit/Debit Card",
    icon: "💳",
    description: "Visa, Mastercard, American Express",
  },
  {
    id: "paypal",
    type: "paypal",
    name: "PayPal",
    icon: "🅿️",
    description: "Pay with your PayPal account",
  },
  {
    id: "apple_pay",
    type: "apple_pay",
    name: "Apple Pay",
    icon: "🍎",
    description: "Touch ID or Face ID",
  },
  {
    id: "google_pay",
    type: "google_pay",
    name: "Google Pay",
    icon: "🔵",
    description: "Pay with Google",
  },
]

// Mock payment processing functions
export async function processStripePayment(amount: number, paymentData: PaymentData): Promise<PaymentResult> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Mock validation
  if (!paymentData.cardNumber || paymentData.cardNumber.length < 16) {
    return {
      success: false,
      error: "Invalid card number",
    }
  }

  if (!paymentData.cvv || paymentData.cvv.length < 3) {
    return {
      success: false,
      error: "Invalid CVV",
    }
  }

  // Mock success
  return {
    success: true,
    transactionId: `stripe_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    paymentMethod: "Credit Card",
    amount,
  }
}

export async function processPayPalPayment(amount: number, paymentData: PaymentData): Promise<PaymentResult> {
  await new Promise((resolve) => setTimeout(resolve, 1500))

  if (!paymentData.paypalEmail || !paymentData.paypalEmail.includes("@")) {
    return {
      success: false,
      error: "Invalid PayPal email",
    }
  }

  return {
    success: true,
    transactionId: `paypal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    paymentMethod: "PayPal",
    amount,
  }
}

export async function processApplePayPayment(amount: number): Promise<PaymentResult> {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock Apple Pay success (in real implementation, this would use Apple Pay JS)
  return {
    success: true,
    transactionId: `apple_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    paymentMethod: "Apple Pay",
    amount,
  }
}

export async function processGooglePayPayment(amount: number): Promise<PaymentResult> {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock Google Pay success (in real implementation, this would use Google Pay API)
  return {
    success: true,
    transactionId: `google_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    paymentMethod: "Google Pay",
    amount,
  }
}

export async function processPayment(method: string, amount: number, paymentData: PaymentData): Promise<PaymentResult> {
  switch (method) {
    case "stripe_card":
      return processStripePayment(amount, paymentData)
    case "paypal":
      return processPayPalPayment(amount, paymentData)
    case "apple_pay":
      return processApplePayPayment(amount)
    case "google_pay":
      return processGooglePayPayment(amount)
    default:
      return {
        success: false,
        error: "Unsupported payment method",
      }
  }
}

// Utility functions
export function formatCardNumber(value: string): string {
  const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
  const matches = v.match(/\d{4,16}/g)
  const match = (matches && matches[0]) || ""
  const parts = []

  for (let i = 0, len = match.length; i < len; i += 4) {
    parts.push(match.substring(i, i + 4))
  }

  if (parts.length) {
    return parts.join(" ")
  } else {
    return v
  }
}

export function formatExpiryDate(value: string): string {
  const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
  if (v.length >= 2) {
    return v.substring(0, 2) + "/" + v.substring(2, 4)
  }
  return v
}

export function validateCardNumber(cardNumber: string): boolean {
  const num = cardNumber.replace(/\s/g, "")
  return /^\d{13,19}$/.test(num)
}

export function validateExpiryDate(expiryDate: string): boolean {
  const [month, year] = expiryDate.split("/")
  if (!month || !year) return false

  const monthNum = Number.parseInt(month, 10)
  const yearNum = Number.parseInt("20" + year, 10)
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1

  return (
    monthNum >= 1 && monthNum <= 12 && (yearNum > currentYear || (yearNum === currentYear && monthNum >= currentMonth))
  )
}

export function validateCVV(cvv: string): boolean {
  return /^\d{3,4}$/.test(cvv)
}

export function getCardType(cardNumber: string): string {
  const num = cardNumber.replace(/\s/g, "")

  if (/^4/.test(num)) return "Visa"
  if (/^5[1-5]/.test(num)) return "Mastercard"
  if (/^3[47]/.test(num)) return "American Express"
  if (/^6/.test(num)) return "Discover"

  return "Unknown"
}
