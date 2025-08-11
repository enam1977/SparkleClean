import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

export interface PricingSetting {
  id: string
  setting_type: string
  setting_key: string
  setting_value: number
  description?: string
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  service_type: string
  property_type: string
  zip_code: string
  scheduled_date: string
  scheduled_time: string
  total_price: number
  status: "pending" | "confirmed" | "in_progress" | "completed" | "cancelled"
  coupon_code?: string
  discount?: number
  special_instructions?: string
  square_footage?: number
  rooms?: {
    bedrooms?: number
    fullBathrooms?: number
    halfBathrooms?: number
    livingRooms?: number
    kitchens?: number
    diningRooms?: number
  }
  additional_services?: string[]
  cleaning_frequency?: string
  cleaning_package?: string
  created_at: string
  updated_at: string
}

export interface Quote {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  service_type: string
  property_type: string
  zip_code: string
  square_footage?: number
  rooms?: {
    bedrooms?: number
    fullBathrooms?: number
    halfBathrooms?: number
    livingRooms?: number
    kitchens?: number
    diningRooms?: number
  }
  additional_services?: string[]
  cleaning_frequency?: string
  cleaning_package?: string
  estimated_price: number
  special_instructions?: string
  status: "pending" | "sent" | "accepted" | "declined"
  created_at: string
  updated_at: string
}

export interface Invoice {
  id: string
  quote_id?: string
  booking_id?: string
  customer_name: string
  customer_email: string
  customer_phone: string
  service_type: string
  total_amount: number
  discount?: number
  coupon_code?: string
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled"
  due_date: string
  itemized_details?: Array<{
    description: string
    quantity: number
    rate: number
    amount: number
  }>
  created_at: string
  updated_at: string
}
