import { supabase } from "./supabase"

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

// Initialize database tables
export async function initializeDatabase(): Promise<{ success: boolean; error?: string }> {
  console.log("Initializing database...")

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error:
        "Supabase environment variables not configured. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your Vercel environment variables.",
    }
  }

  if (!supabase) {
    return {
      success: false,
      error: "Supabase client not initialized. Please check your environment variables.",
    }
  }

  try {
    // Test database connection by trying to select from each table
    const tables = [
      "cleaners",
      "managers",
      "promotions",
      "bookings",
      "pricing_settings",
      "notification_settings",
      "quotes",
      "invoices",
    ]

    for (const table of tables) {
      console.log(`Testing table: ${table}`)
      const { error } = await supabase.from(table).select("id").limit(1)
      if (error) {
        console.error(`Error with table ${table}:`, error)
        if (error.code === "42P01") {
          return {
            success: false,
            error: `Table "${table}" does not exist. Please run the SQL scripts in your Supabase dashboard to create the database tables.`,
          }
        }
        throw error
      }
    }

    console.log("Database initialization successful")
    return { success: true }
  } catch (error: any) {
    console.error("Database initialization failed:", error)
    return {
      success: false,
      error: `Database connection failed: ${error.message || "Unknown error"}. Please check your Supabase configuration.`,
    }
  }
}

// Default data
const DEFAULT_MANAGERS: Manager[] = [
  {
    id: "default-mgr-1",
    name: "Jennifer Smith",
    email: "jennifer.smith@cleaningservice.com",
    phone: "+1234567800",
    service_area: "houston",
    zip_codes: ["77001", "77002", "77003", "77004", "77005", "77006", "77007", "77008"],
    is_active: true,
    commission_rate: 15,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const DEFAULT_CLEANERS: Cleaner[] = [
  {
    id: "default-1",
    name: "Sarah Johnson",
    email: "sarah@cleaningservice.com",
    phone: "+1234567890",
    zip_codes: ["77001", "77002", "77003", "77004"],
    is_active: true,
    rating: 4.9,
    completed_jobs: 156,
    manager_id: "default-mgr-1",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const DEFAULT_PROMOTIONS: Promotion[] = [
  {
    id: "default-1",
    code: "WELCOME20",
    description: "20% off your first cleaning service",
    discount_type: "percentage",
    discount_value: 20,
    min_order_amount: 100,
    max_uses: 100,
    current_uses: 0,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const DEFAULT_PRICING_SETTINGS: PricingSetting[] = [
  { id: "1", setting_type: "residential_base", setting_key: "single_family", setting_value: 118 },
  { id: "2", setting_type: "residential_base", setting_key: "townhouse", setting_value: 102 },
  { id: "3", setting_type: "residential_base", setting_key: "apartment", setting_value: 94 },
  { id: "4", setting_type: "residential_base", setting_key: "condo", setting_value: 98 },
  { id: "5", setting_type: "residential_base", setting_key: "sqft_factor", setting_value: 0.4 },
  { id: "6", setting_type: "room_pricing", setting_key: "living_room", setting_value: 12 },
  { id: "7", setting_type: "room_pricing", setting_key: "kitchen", setting_value: 18 },
  { id: "8", setting_type: "room_pricing", setting_key: "dining_room", setting_value: 8 },
  { id: "9", setting_type: "room_pricing", setting_key: "bedroom", setting_value: 8 },
  { id: "10", setting_type: "room_pricing", setting_key: "full_bathroom", setting_value: 14 },
  { id: "11", setting_type: "room_pricing", setting_key: "half_bathroom", setting_value: 8 },
  { id: "12", setting_type: "additional_services", setting_key: "oven", setting_value: 26 },
  { id: "13", setting_type: "additional_services", setting_key: "fridge", setting_value: 20 },
  { id: "14", setting_type: "additional_services", setting_key: "windows", setting_value: 30 },
  { id: "15", setting_type: "additional_services", setting_key: "carpet", setting_value: 39 },
  { id: "16", setting_type: "city_multiplier", setting_key: "houston", setting_value: 1.0 },
  { id: "17", setting_type: "city_multiplier", setting_key: "dallas", setting_value: 1.1 },
  { id: "18", setting_type: "city_multiplier", setting_key: "austin", setting_value: 1.15 },
  { id: "19", setting_type: "city_multiplier", setting_key: "san_antonio", setting_value: 0.95 },
]

const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  id: "default",
  owner_email: "owner@cleaningservice.com",
  owner_phone: "+1234567890",
  email_enabled: true,
  sms_enabled: true,
  auto_assign: false,
}

// Manager functions
export async function getManagers(): Promise<Manager[]> {
  if (!isSupabaseConfigured() || !supabase) {
    console.log("Using default managers (database not configured)")
    return DEFAULT_MANAGERS
  }

  try {
    const { data, error } = await supabase.from("managers").select("*").order("created_at", { ascending: false })

    if (error) {
      console.warn("Failed to fetch managers from database, using defaults:", error.message)
      return DEFAULT_MANAGERS
    }

    return data || DEFAULT_MANAGERS
  } catch (error) {
    console.error("Error fetching managers:", error)
    return DEFAULT_MANAGERS
  }
}

export async function createManager(manager: Omit<Manager, "id" | "created_at" | "updated_at">): Promise<Manager> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase.from("managers").insert([manager]).select().single()

  if (error) throw error
  return data
}

export async function updateManager(id: string, updates: Partial<Manager>): Promise<Manager> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("managers")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteManager(id: string): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.from("managers").delete().eq("id", id)

  if (error) throw error
}

// Cleaner functions
export async function getCleaners(): Promise<Cleaner[]> {
  if (!isSupabaseConfigured() || !supabase) {
    console.log("Using default cleaners (database not configured)")
    return DEFAULT_CLEANERS
  }

  try {
    const { data, error } = await supabase.from("cleaners").select("*").order("created_at", { ascending: false })

    if (error) {
      console.warn("Failed to fetch cleaners from database, using defaults:", error.message)
      return DEFAULT_CLEANERS
    }

    return data || DEFAULT_CLEANERS
  } catch (error) {
    console.error("Error fetching cleaners:", error)
    return DEFAULT_CLEANERS
  }
}

export async function createCleaner(cleaner: Omit<Cleaner, "id" | "created_at" | "updated_at">): Promise<Cleaner> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase.from("cleaners").insert([cleaner]).select().single()

  if (error) throw error
  return data
}

export async function updateCleaner(id: string, updates: Partial<Cleaner>): Promise<Cleaner> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("cleaners")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteCleaner(id: string): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.from("cleaners").delete().eq("id", id)

  if (error) throw error
}

// Promotion functions
export async function getPromotions(): Promise<Promotion[]> {
  if (!isSupabaseConfigured() || !supabase) {
    console.log("Using default promotions (database not configured)")
    return DEFAULT_PROMOTIONS
  }

  try {
    const { data, error } = await supabase.from("promotions").select("*").order("created_at", { ascending: false })

    if (error) {
      console.warn("Failed to fetch promotions from database, using defaults:", error.message)
      return DEFAULT_PROMOTIONS
    }

    return data || DEFAULT_PROMOTIONS
  } catch (error) {
    console.error("Error fetching promotions:", error)
    return DEFAULT_PROMOTIONS
  }
}

export async function createPromotion(
  promotion: Omit<Promotion, "id" | "created_at" | "updated_at" | "current_uses">,
): Promise<Promotion> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("promotions")
    .insert([{ ...promotion, current_uses: 0 }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updatePromotion(id: string, updates: Partial<Promotion>): Promise<Promotion> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("promotions")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deletePromotion(id: string): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.from("promotions").delete().eq("id", id)

  if (error) throw error
}

export async function getPromotionByCode(code: string): Promise<Promotion | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return DEFAULT_PROMOTIONS.find((p) => p.code.toLowerCase() === code.toLowerCase() && p.is_active) || null
  }

  try {
    const { data, error } = await supabase
      .from("promotions")
      .select("*")
      .eq("code", code.toUpperCase())
      .eq("is_active", true)
      .single()

    if (error && error.code !== "PGRST116") {
      console.error("Error fetching promotion by code:", error)
      return null
    }

    return data || null
  } catch (error) {
    console.error("Error fetching promotion by code:", error)
    return null
  }
}

// Booking functions
export async function getBookings(): Promise<Booking[]> {
  if (!isSupabaseConfigured() || !supabase) {
    console.log("Using empty bookings array (database not configured)")
    return []
  }

  try {
    const { data, error } = await supabase.from("bookings").select("*").order("created_at", { ascending: false })

    if (error) {
      console.warn("Failed to fetch bookings from database:", error.message)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error fetching bookings:", error)
    return []
  }
}

export async function createBooking(booking: Omit<Booking, "id" | "created_at" | "updated_at">): Promise<Booking> {
  if (!isSupabaseConfigured() || !supabase) {
    const mockBooking: Booking = {
      ...booking,
      id: `mock-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    console.log("Mock booking created (database not configured):", mockBooking)
    return mockBooking
  }

  const { data, error } = await supabase.from("bookings").insert([booking]).select().single()

  if (error) throw error
  return data
}

export async function updateBooking(id: string, updates: Partial<Booking>): Promise<Booking> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("bookings")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getBookingById(id: string): Promise<Booking | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null
  }

  try {
    const { data, error } = await supabase.from("bookings").select("*").eq("id", id).single()

    if (error && error.code !== "PGRST116") {
      console.error("Error fetching booking by ID:", error)
      return null
    }

    return data || null
  } catch (error) {
    console.error("Error fetching booking by ID:", error)
    return null
  }
}

// Pricing functions
export async function getPricingSettings(): Promise<PricingSetting[]> {
  if (!isSupabaseConfigured() || !supabase) {
    console.log("Using default pricing settings (database not configured)")
    return DEFAULT_PRICING_SETTINGS
  }

  try {
    const { data, error } = await supabase
      .from("pricing_settings")
      .select("*")
      .order("setting_type", { ascending: true })

    if (error) {
      console.warn("Failed to fetch pricing settings from database, using defaults:", error.message)
      return DEFAULT_PRICING_SETTINGS
    }

    return data && data.length > 0 ? data : DEFAULT_PRICING_SETTINGS
  } catch (error) {
    console.error("Error fetching pricing settings:", error)
    return DEFAULT_PRICING_SETTINGS
  }
}

export async function updatePricingSetting(settingType: string, settingKey: string, value: number): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.from("pricing_settings").upsert(
    [
      {
        setting_type: settingType,
        setting_key: settingKey,
        setting_value: value,
        updated_at: new Date().toISOString(),
      },
    ],
    {
      onConflict: "setting_type,setting_key",
    },
  )

  if (error) throw error
}

// Notification settings functions
export async function getNotificationSettings(): Promise<NotificationSettings> {
  if (!isSupabaseConfigured() || !supabase) {
    console.log("Using default notification settings (database not configured)")
    return DEFAULT_NOTIFICATION_SETTINGS
  }

  try {
    const { data, error } = await supabase.from("notification_settings").select("*").limit(1).single()

    if (error && error.code !== "PGRST116") {
      console.warn("Failed to fetch notification settings from database, using defaults:", error.message)
      return DEFAULT_NOTIFICATION_SETTINGS
    }

    return data || DEFAULT_NOTIFICATION_SETTINGS
  } catch (error) {
    console.error("Error fetching notification settings:", error)
    return DEFAULT_NOTIFICATION_SETTINGS
  }
}

export async function updateNotificationSettings(
  updates: Partial<NotificationSettings>,
): Promise<NotificationSettings> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data: existing } = await supabase.from("notification_settings").select("*").limit(1).single()

  if (existing) {
    const { data, error } = await supabase
      .from("notification_settings")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", existing.id)
      .select()
      .single()

    if (error) throw error
    return data
  } else {
    const { data, error } = await supabase
      .from("notification_settings")
      .insert([
        {
          owner_email: "owner@cleaningservice.com",
          owner_phone: "+1234567890",
          email_enabled: true,
          sms_enabled: true,
          auto_assign: false,
          ...updates,
        },
      ])
      .select()
      .single()

    if (error) throw error
    return data
  }
}

// Quote functions
export async function getQuotes(): Promise<Quote[]> {
  if (!isSupabaseConfigured() || !supabase) {
    console.log("Using empty quotes array (database not configured)")
    return []
  }

  try {
    const { data, error } = await supabase.from("quotes").select("*").order("created_at", { ascending: false })

    if (error) {
      console.warn("Failed to fetch quotes from database:", error.message)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error fetching quotes:", error)
    return []
  }
}

export async function createQuote(quote: Omit<Quote, "id" | "created_at" | "updated_at">): Promise<Quote> {
  if (!isSupabaseConfigured() || !supabase) {
    const mockQuote: Quote = {
      ...quote,
      id: `quote-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    console.log("Mock quote created (database not configured):", mockQuote)
    return mockQuote
  }

  const { data, error } = await supabase.from("quotes").insert([quote]).select().single()

  if (error) throw error
  return data
}

export async function updateQuote(id: string, updates: Partial<Quote>): Promise<Quote> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("quotes")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteQuote(id: string): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.from("quotes").delete().eq("id", id)

  if (error) throw error
}

// Invoice functions
export async function getInvoices(): Promise<Invoice[]> {
  if (!isSupabaseConfigured() || !supabase) {
    console.log("Using empty invoices array (database not configured)")
    return []
  }

  try {
    const { data, error } = await supabase.from("invoices").select("*").order("created_at", { ascending: false })

    if (error) {
      console.warn("Failed to fetch invoices from database:", error.message)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error fetching invoices:", error)
    return []
  }
}

export async function createInvoice(invoice: Omit<Invoice, "id" | "created_at" | "updated_at">): Promise<Invoice> {
  if (!isSupabaseConfigured() || !supabase) {
    const mockInvoice: Invoice = {
      ...invoice,
      id: `invoice-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    console.log("Mock invoice created (database not configured):", mockInvoice)
    return mockInvoice
  }

  const { data, error } = await supabase.from("invoices").insert([invoice]).select().single()

  if (error) throw error
  return data
}

export async function updateInvoice(id: string, updates: Partial<Invoice>): Promise<Invoice> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { data, error } = await supabase
    .from("invoices")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteInvoice(id: string): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured")
  }

  const { error } = await supabase.from("invoices").delete().eq("id", id)

  if (error) throw error
}

// Helper functions
export function generateQuoteNumber(): string {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  const time = String(date.getTime()).slice(-4)
  return `QT-${year}${month}${day}-${time}`
}

export function generateInvoiceNumber(): string {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  const time = String(date.getTime()).slice(-4)
  return `INV-${year}${month}${day}-${time}`
}

export function calculateServicePrice(params: {
  propertyType: string
  squareFootage: number
  bedrooms: number
  fullBathrooms: number
  halfBathrooms: number
  otherRooms: number
  additionalServices: string[]
  pricingSettings: PricingSetting[]
  isTaxFree?: boolean
}): { subtotal: number; taxAmount: number; total: number } {
  const {
    propertyType,
    squareFootage,
    bedrooms,
    fullBathrooms,
    halfBathrooms,
    otherRooms,
    additionalServices,
    pricingSettings,
    isTaxFree = false,
  } = params

  const getPricingValue = (settingType: string, settingKey: string): number => {
    const setting = pricingSettings.find((s) => s.setting_type === settingType && s.setting_key === settingKey)
    return setting?.setting_value || 0
  }

  let basePrice = 0
  switch (propertyType) {
    case "single":
      basePrice = getPricingValue("residential_base", "single_family") || 118
      break
    case "townhouse":
      basePrice = getPricingValue("residential_base", "townhouse") || 102
      break
    case "apartment":
      basePrice = getPricingValue("residential_base", "apartment") || 94
      break
    case "condo":
      basePrice = getPricingValue("residential_base", "condo") || 98
      break
    case "office":
    case "retail":
    case "warehouse":
    case "mosque":
    case "school":
    case "church":
      basePrice = 150
      break
    default:
      basePrice = 118
  }

  const sqftFactor = (squareFootage / 1000) * (getPricingValue("residential_base", "sqft_factor") || 0.4)
  basePrice = basePrice * (1 + sqftFactor)

  let roomsPrice = 12 + 18 + 8

  if (["office", "retail", "warehouse", "mosque", "school", "church"].includes(propertyType)) {
    roomsPrice = 0
  } else {
    roomsPrice += bedrooms * (getPricingValue("room_pricing", "bedroom") || 8)
    roomsPrice += fullBathrooms * (getPricingValue("room_pricing", "full_bathroom") || 14)
    roomsPrice += halfBathrooms * (getPricingValue("room_pricing", "half_bathroom") || 8)
    roomsPrice += otherRooms * 6
  }

  const servicesPricing = {
    windows: getPricingValue("additional_services", "windows") || 30,
    spiders: 12,
    blinds: 24,
    fridge: getPricingValue("additional_services", "fridge") || 20,
    oven: getPricingValue("additional_services", "oven") || 26,
    carpet: getPricingValue("additional_services", "carpet") || 39,
    floor: 32,
  }

  const additionalServicesPrice = additionalServices.reduce((total, service) => {
    return total + (servicesPricing[service as keyof typeof servicesPricing] || 0)
  }, 0)

  const subtotal = Math.round(basePrice + roomsPrice + additionalServicesPrice)

  const taxRate = isTaxFree ? 0 : 0.0825
  const taxAmount = Math.round(subtotal * taxRate)
  const total = subtotal + taxAmount

  return { subtotal, taxAmount, total }
}

export function getCityFromZipCode(zipCode: string): string {
  if (/^77[0-8]\d{2}$/.test(zipCode)) return "Houston"
  if (/^7[5-6]\d{3}$/.test(zipCode)) return "Dallas"
  if (/^787\d{2}$/.test(zipCode)) return "Austin"
  if (/^782\d{2}$/.test(zipCode)) return "San Antonio"
  return "Unknown"
}

export function getServiceAreaFromCity(city: string): string {
  switch (city.toLowerCase()) {
    case "houston":
      return "houston"
    case "dallas":
      return "dallas"
    case "austin":
      return "austin"
    case "san antonio":
      return "san_antonio"
    default:
      return "unknown"
  }
}

export async function getCleanersByManager(managerId: string): Promise<Cleaner[]> {
  const allCleaners = await getCleaners()
  return allCleaners.filter((cleaner) => cleaner.manager_id === managerId)
}

export async function getManagerStats(managerId: string): Promise<{
  totalCleaners: number
  activeCleaners: number
  totalJobs: number
  averageRating: number
  totalRevenue: number
}> {
  const cleaners = await getCleanersByManager(managerId)
  const bookings = await getBookings()

  const managerBookings = bookings.filter((booking) => booking.assigned_manager === managerId)

  const totalCleaners = cleaners.length
  const activeCleaners = cleaners.filter((c) => c.is_active).length
  const totalJobs = cleaners.reduce((sum, cleaner) => sum + cleaner.completed_jobs, 0)
  const averageRating =
    cleaners.length > 0 ? cleaners.reduce((sum, cleaner) => sum + cleaner.rating, 0) / cleaners.length : 0
  const totalRevenue = managerBookings
    .filter((b) => b.status === "completed")
    .reduce((sum, booking) => sum + booking.total_price, 0)

  return {
    totalCleaners,
    activeCleaners,
    totalJobs,
    averageRating: Math.round(averageRating * 10) / 10,
    totalRevenue,
  }
}

export async function validateCoupon(
  code: string,
  orderAmount: number,
): Promise<{
  valid: boolean
  promotion?: Promotion
  discount?: number
  error?: string
}> {
  try {
    const promotion = await getPromotionByCode(code)

    if (!promotion) {
      return { valid: false, error: "Coupon code not found" }
    }

    if (!promotion.is_active) {
      return { valid: false, error: "Coupon code is not active" }
    }

    if (promotion.current_uses >= promotion.max_uses) {
      return { valid: false, error: "Coupon code has reached its usage limit" }
    }

    if (orderAmount < promotion.min_order_amount) {
      return { valid: false, error: `Minimum order amount is $${promotion.min_order_amount}` }
    }

    const now = new Date()
    if (promotion.valid_from && new Date(promotion.valid_from) > now) {
      return { valid: false, error: "Coupon code is not yet valid" }
    }
    if (promotion.valid_to && new Date(promotion.valid_to) < now) {
      return { valid: false, error: "Coupon code has expired" }
    }

    let discount = 0
    if (promotion.discount_type === "percentage") {
      discount = Math.round((orderAmount * promotion.discount_value) / 100)
    } else {
      discount = promotion.discount_value
    }

    return { valid: true, promotion, discount }
  } catch (error) {
    console.error("Error validating coupon:", error)
    return { valid: false, error: "Failed to validate coupon" }
  }
}

export async function isFirstTimeClient(email: string, phone: string): Promise<boolean> {
  if (!isSupabaseConfigured() || !supabase) {
    // For demo purposes without database, always return true
    return true
  }

  try {
    const { data, error } = await supabase
      .from("bookings")
      .select("id")
      .or(`customer_email.eq.${email},customer_phone.eq.${phone}`)
      .limit(1)

    if (error) {
      console.error("Error checking first-time client:", error)
      return true // Default to allowing the discount if there's an error
    }

    // If no bookings found, this is a first-time client
    return !data || data.length === 0
  } catch (error) {
    console.error("Error checking first-time client:", error)
    return true // Default to allowing the discount if there's an error
  }
}

export async function validateFirstTimeClientCoupon(
  code: string,
  email: string,
  phone: string,
  orderAmount: number,
): Promise<{
  valid: boolean
  discount?: number
  error?: string
}> {
  // Check if the code is the first-time client code
  if (code.toUpperCase() !== "25FIRST") {
    // If not the first-time code, use regular coupon validation
    const regularCoupon = await validateCoupon(code, orderAmount)
    return {
      valid: regularCoupon.valid,
      discount: regularCoupon.discount,
      error: regularCoupon.error,
    }
  }

  // For 25FIRST code, check if this is a first-time client
  const isFirstTime = await isFirstTimeClient(email, phone)

  if (!isFirstTime) {
    return {
      valid: false,
      error: "This coupon is only valid for first-time clients",
    }
  }

  // Minimum order amount for first-time discount
  if (orderAmount < 50) {
    return {
      valid: false,
      error: "Minimum order amount is $50 for this discount",
    }
  }

  return {
    valid: true,
    discount: 25,
  }
}

export async function useCoupon(code: string): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    console.log("Mock: Using coupon", code)
    return
  }

  try {
    const { error: rpcError } = await supabase.rpc("increment_coupon_usage", {
      coupon_code: code.toUpperCase(),
    })

    if (rpcError) {
      const { error } = await supabase
        .from("promotions")
        .update({
          current_uses: supabase.raw("current_uses + 1"),
          updated_at: new Date().toISOString(),
        })
        .eq("code", code.toUpperCase())
        .eq("is_active", true)

      if (error) throw error
    }
  } catch (error) {
    console.error("Error using coupon:", error)
  }
}

export async function migrateFromLocalStorage(): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error("Database not configured for migration")
  }

  if (typeof window === "undefined") {
    throw new Error("Migration can only be run in the browser")
  }

  try {
    let migratedCount = 0

    const savedCleaners = localStorage.getItem("cleaners")
    if (savedCleaners) {
      const cleaners = JSON.parse(savedCleaners)
      for (const cleaner of cleaners) {
        try {
          await createCleaner({
            name: cleaner.name,
            email: cleaner.email,
            phone: cleaner.phone,
            zip_codes: cleaner.zipCodes || [],
            is_active: cleaner.isActive !== false,
            rating: cleaner.rating || 5.0,
            completed_jobs: cleaner.completedJobs || 0,
            manager_id: cleaner.managerId,
          })
          migratedCount++
        } catch (error) {
          console.warn("Failed to migrate cleaner:", cleaner.name, error)
        }
      }
    }

    const savedPromotions = localStorage.getItem("promotions")
    if (savedPromotions) {
      const promotions = JSON.parse(savedPromotions)
      for (const promo of promotions) {
        try {
          await createPromotion({
            code: promo.code,
            description: promo.description,
            discount_type: promo.discountType || "percentage",
            discount_value: promo.discountValue || 0,
            min_order_amount: promo.minOrderAmount || 0,
            max_uses: promo.maxUses || 100,
            is_active: promo.isActive !== false,
            valid_from: promo.validFrom,
            valid_to: promo.validTo,
            service_area: promo.serviceArea,
          })
          migratedCount++
        } catch (error) {
          console.warn("Failed to migrate promotion:", promo.code, error)
        }
      }
    }

    const savedBookings = localStorage.getItem("bookings")
    if (savedBookings) {
      const bookings = JSON.parse(savedBookings)
      for (const booking of bookings) {
        try {
          await createBooking({
            customer_name: booking.customerName || booking.name,
            customer_email: booking.customerEmail || booking.email,
            customer_phone: booking.customerPhone || booking.phone,
            service_type: booking.serviceType || "Standard Cleaning",
            property_type: booking.propertyType || "Single Family",
            zip_code: booking.zipCode || "00000",
            scheduled_date: booking.scheduledDate || booking.date,
            scheduled_time: booking.scheduledTime || booking.time,
            total_price: booking.totalPrice || booking.price || 0,
            status: booking.status || "pending",
            assigned_cleaner: booking.assignedCleaner,
            assigned_manager: booking.assignedManager,
            coupon_code: booking.couponCode,
            discount: booking.discount || 0,
            special_instructions: booking.specialInstructions,
            square_footage: booking.squareFootage,
            rooms: booking.rooms,
            additional_services: booking.additionalServices,
            cleaning_frequency: booking.cleaningFrequency,
            cleaning_package: booking.cleaningPackage,
          })
          migratedCount++
        } catch (error) {
          console.warn("Failed to migrate booking:", booking.id, error)
        }
      }
    }

    console.log(`Migration completed successfully. Migrated ${migratedCount} items.`)
  } catch (error) {
    console.error("Migration failed:", error)
    throw error
  }
}

export async function sendBookingNotification(booking: Booking): Promise<void> {
  const settings = await getNotificationSettings()
  const managers = await getManagers()
  const cleaners = await getCleaners()

  const assignedManager = managers.find((m) => m.id === booking.assigned_manager)

  const availableCleaners = cleaners.filter(
    (cleaner) => cleaner.is_active && cleaner.zip_codes.includes(booking.zip_code),
  )

  console.log("📧 OWNER EMAIL NOTIFICATION:", {
    to: settings.owner_email,
    subject: `🆕 NEW BOOKING: ${booking.customer_name} - $${booking.total_price}`,
    body: `
      ═══════════════════════════════════════
      🎉 NEW BOOKING RECEIVED!
      ═══════════════════════════════════════
      
      📋 BOOKING DETAILS:
      • Customer: ${booking.customer_name}
      • Email: ${booking.customer_email}
      • Phone: ${booking.customer_phone}
      • Service: ${booking.service_type}
      • Property: ${booking.property_type}
      • Date: ${booking.scheduled_date}
      • Time: ${booking.scheduled_time}
      • Total: $${booking.total_price}
      • ZIP Code: ${booking.zip_code}
      ${booking.coupon_code ? `• Coupon Used: ${booking.coupon_code} (-$${booking.discount})` : ""}
      
      👨‍💼 MANAGER ASSIGNMENT:
      ${assignedManager ? `✅ Assigned to: ${assignedManager.name} (${assignedManager.email})` : "❌ No manager found for this area"}
      
      👥 AVAILABLE CLEANERS (${availableCleaners.length}):
      ${availableCleaners.map((cleaner) => `• ${cleaner.name} (${cleaner.email}) - Rating: ${cleaner.rating}/5`).join("\n")}
      
      📝 SPECIAL INSTRUCTIONS:
      ${booking.special_instructions || "None"}
      
      🔗 ADMIN PANEL: ${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/admin
    `,
  })

  if (settings.sms_enabled && settings.owner_phone) {
    console.log("📱 OWNER SMS NOTIFICATION:", {
      to: settings.owner_phone,
      message: `🆕 NEW BOOKING: ${booking.customer_name} - ${booking.scheduled_date} at ${booking.scheduled_time} - $${booking.total_price} ${assignedManager ? `(Manager: ${assignedManager.name})` : "(No manager assigned)"}`,
    })
  }

  console.log("📧 CUSTOMER CONFIRMATION EMAIL:", {
    to: booking.customer_email,
    subject: `✅ Booking Confirmed - SparkleClean Service on ${booking.scheduled_date}`,
    body: `
      ═══════════════════════════════════════
      ✅ YOUR BOOKING IS CONFIRMED!
      ═══════════════════════════════════════
      
      Dear ${booking.customer_name},
      
      Thank you for choosing SparkleClean! Your booking has been confirmed.
      
      📋 YOUR BOOKING DETAILS:
      • Service: ${booking.service_type}
      • Property: ${booking.property_type}
      • Date: ${booking.scheduled_date}
      • Time: ${booking.scheduled_time}
      • Total: $${booking.total_price}
      ${booking.coupon_code ? `• Discount Applied: ${booking.coupon_code} (-$${booking.discount})` : ""}
      
      📞 WHAT HAPPENS NEXT:
      1. We'll assign a professional cleaner to your job
      2. Your assigned cleaner will contact you 24 hours before the service
      3. Our team will arrive on time and ready to clean
      
      📱 CONTACT US:
      • Phone: ${settings.owner_phone}
      • Email: ${settings.owner_email}
      
      Thank you for trusting SparkleClean with your cleaning needs!
      
      Best regards,
      The SparkleClean Team
    `,
  })
}
