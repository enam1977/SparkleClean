import { createClient } from '@supabase/supabase-js'

// Types
export interface Cleaner {
  id: string
  name: string
  email: string
  phone?: string
  zip_codes: string[]
  is_active: boolean
  rating: number
  completed_jobs: number
  manager_id?: string
  created_at: string
  updated_at: string
}

export interface Manager {
  id: string
  name: string
  email: string
  phone?: string
  service_area: string
  zip_codes: string[]
  is_active: boolean
  commission_rate: number
  created_at: string
  updated_at: string
}

export interface Promotion {
  id: string
  code: string
  description: string
  discount_type: "percentage" | "fixed"
  discount_value: number
  min_order_amount: number
  max_uses: number
  current_uses: number
  is_active: boolean
  valid_from?: string
  valid_to?: string
  service_area?: string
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
  status: string
  assigned_cleaner?: string
  assigned_manager?: string
  coupon_code?: string
  discount?: number
  special_instructions?: string
  square_footage?: number
  rooms?: any
  additional_services?: string[]
  cleaning_frequency?: string
  cleaning_package?: string
  created_at: string
  updated_at: string
}

export interface PricingSetting {
  id: string
  setting_type: string
  setting_key: string
  setting_value: number
  created_at?: string
  updated_at?: string
}

export interface NotificationSettings {
  id: string
  owner_email: string
  owner_phone?: string
  email_enabled: boolean
  sms_enabled: boolean
  auto_assign: boolean
  created_at?: string
  updated_at?: string
}

export interface Quote {
  id: string
  quote_number: string
  customer_name: string
  customer_email: string
  customer_phone?: string
  customer_address?: string
  property_type: string
  service_type: string
  square_footage?: number
  bedrooms?: number
  full_bathrooms?: number
  half_bathrooms?: number
  other_rooms?: number
  additional_services?: string[]
  subtotal: number
  tax_amount: number
  total_amount: number
  is_tax_free: boolean
  notes?: string
  status: string
  valid_until?: string
  created_at: string
  updated_at: string
}

export interface Invoice {
  id: string
  invoice_number: string
  customer_name: string
  customer_email: string
  customer_phone?: string
  customer_address?: string
  property_type: string
  service_type: string
  square_footage?: number
  bedrooms?: number
  full_bathrooms?: number
  half_bathrooms?: number
  other_rooms?: number
  additional_services?: string[]
  subtotal: number
  tax_amount: number
  total_amount: number
  is_tax_free: boolean
  notes?: string
  status: string
  due_date?: string
  service_date?: string
  created_at: string
  updated_at: string
}

// Check if Supabase is configured
export function isSupabaseConfigured(): boolean {
  return !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
}

// Create Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
