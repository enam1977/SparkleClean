export interface PaymentData {
  cardNumber: string
  expiryDate: string
  cvv: string
  cardholderName: string
  billingAddress: {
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
  amount: number
  paymentMethod: string
  timestamp: string
}

export const PAYMENT_METHODS = {
  CREDIT_CARD: "credit_card",
  DEBIT_CARD: "debit_card",
  PAYPAL: "paypal",
  APPLE_PAY: "apple_pay",
  GOOGLE_PAY: "google_pay",
} as const

export type PaymentMethod = (typeof PAYMENT_METHODS)[keyof typeof PAYMENT_METHODS]

export const processPayment = async (
  paymentData: PaymentData,
  amount: number,
  paymentMethod: PaymentMethod = PAYMENT_METHODS.CREDIT_CARD,
): Promise<PaymentResult> => {
  // Simulate payment processing
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate successful payment (90% success rate)
      const success = Math.random() > 0.1

      if (success) {
        resolve({
          success: true,
          transactionId: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          amount,
          paymentMethod,
          timestamp: new Date().toISOString(),
        })
      } else {
        resolve({
          success: false,
          error: "Payment declined. Please check your card details and try again.",
          amount,
          paymentMethod,
          timestamp: new Date().toISOString(),
        })
      }
    }, 2000) // Simulate 2-second processing time
  })
}

export const formatCardNumber = (value: string): string => {
  // Remove all non-digit characters
  const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")

  // Add spaces every 4 digits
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

export const formatExpiryDate = (value: string): string => {
  // Remove all non-digit characters
  const v = value.replace(/\D/g, "")

  // Add slash after 2 digits
  if (v.length >= 2) {
    return `${v.substring(0, 2)}/${v.substring(2, 4)}`
  }

  return v
}

export const validateCardNumber = (cardNumber: string): boolean => {
  // Remove spaces and check if it's all digits
  const cleaned = cardNumber.replace(/\s/g, "")

  // Check if it's all digits and has valid length
  if (!/^\d{13,19}$/.test(cleaned)) {
    return false
  }

  // Luhn algorithm
  let sum = 0
  let isEven = false

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = Number.parseInt(cleaned.charAt(i), 10)

    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    isEven = !isEven
  }

  return sum % 10 === 0
}

export const validateExpiryDate = (expiryDate: string): boolean => {
  const [month, year] = expiryDate.split("/")

  if (!month || !year || month.length !== 2 || year.length !== 2) {
    return false
  }

  const monthNum = Number.parseInt(month, 10)
  const yearNum = Number.parseInt(`20${year}`, 10)

  if (monthNum < 1 || monthNum > 12) {
    return false
  }

  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1

  if (yearNum < currentYear || (yearNum === currentYear && monthNum < currentMonth)) {
    return false
  }

  return true
}

export const validateCVV = (cvv: string): boolean => {
  return /^\d{3,4}$/.test(cvv)
}

export const getCardType = (cardNumber: string): string => {
  const cleaned = cardNumber.replace(/\s/g, "")

  if (/^4/.test(cleaned)) {
    return "Visa"
  } else if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) {
    return "Mastercard"
  } else if (/^3[47]/.test(cleaned)) {
    return "American Express"
  } else if (/^6/.test(cleaned)) {
    return "Discover"
  }

  return "Unknown"
}
