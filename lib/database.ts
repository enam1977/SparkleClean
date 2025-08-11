import { createClient } from "@supabase/supabase-js"
import { v4 as uuidv4 } from "uuid"

// Environment variables for Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Initialize Supabase client
let supabase: ReturnType<typeof createClient> | null = null
if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey)
}

export function isSupabaseConfigured(): boolean {
  return !!(supabaseUrl && supabaseAnonKey)
}

// Global variable to track if the database has been initialized with default settings
let isDbInitialized = false

// --- Type Definitions ---
export interface Cleaner {
  id: string
  created_at: string
  name: string
  email: string
  phone: string
  zip_codes: string // Comma-separated string of zip codes
  manager_id: string | null // ID of the assigned manager
}

export interface Manager {
  id: string
  created_at: string
  name: string
  email: string
  phone: string
  service_area: string // e.g., "houston", "dallas"
  zip_codes: string // Comma-separated string of zip codes managed
  commission_rate: number // Percentage, e.g., 15 for 15%
}

export interface Promotion {
  id: string
  created_at: string
  code: string
  description: string
  discount_type: "percentage" | "fixed"
  discount_value: number
  min_order_amount: number
  max_uses: number
  current_uses: number
  valid_from: string // YYYY-MM-DD
  valid_to: string // YYYY-MM-DD
  service_area: string // "all" or specific area key like "houston"
}

export interface Booking {
  id: string
  created_at: string
  customer_name: string
  customer_email: string
  customer_phone: string
  address: string
  zip_code: string
  property_type: string
  service_type: string
  square_footage: number
  bedrooms: number
  full_bathrooms: number
  half_bathrooms: number
  other_rooms: number
  additional_services: string[] // Array of selected additional service keys
  scheduled_date: string // YYYY-MM-DD
  scheduled_time: string // HH:MM
  notes: string
  status: "pending" | "confirmed" | "assigned" | "completed" | "cancelled"
  assigned_cleaner: string | null // ID of the assigned cleaner
  assigned_manager: string | null // ID of the assigned manager
  total_price: number // Calculated total price of the booking
}

export interface Quote {
  id: string
  created_at: string
  quote_number: string // Unique identifier for the quote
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
  subtotal?: number
  tax_amount?: number
  total_amount?: number
  is_tax_free: boolean
  notes?: string
  status: "draft" | "sent" | "accepted" | "rejected"
  valid_until?: string // YYYY-MM-DD
  // New fields for the detailed quote template
  items?: Array<{ description: string; qty: string; unitPrice: string; lineTotal: string }> // Detailed breakdown of services/items
  authorized_signature?: string // Name of the person authorizing the quote
  scope_of_work?: string // Detailed scope of work
  customer_id?: string // Link to a customer in a CRM (if applicable)
  coupon_code?: string // Applied coupon code (if any)
  discount_amount?: number // Calculated discount amount
}

export interface Invoice {
  id: string
  created_at: string
  invoice_number: string // Unique identifier for the invoice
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
  subtotal?: number
  tax_amount?: number
  total_amount?: number
  is_tax_free: boolean
  notes?: string
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled"
  due_date?: string // YYYY-MM-DD
  service_date?: string // YYYY-MM-DD
  original_quote_id?: string // NEW: Link to the original quote
  final_adjustment_amount?: number // NEW: Final increase/decrease after job done
  lump_sum_discount?: number // NEW: Additional lump sum discount
}

export interface PricingSetting {
  id: string
  setting_key: string // e.g., "base_rate_per_sqft", "bedroom_surcharge", "tax_rate"
  setting_value: number
}

export interface NotificationSettings {
  id: string
  email_enabled: boolean
  sms_enabled: boolean
  owner_email: string // Email for notifications to the business owner
}

// --- Utility Functions ---

export function getCityFromZipCode(zipCode: string): string {
  // This is a placeholder. In a real application, you would use a robust
  // ZIP code to city API or a comprehensive local database.
  const zipPrefix = zipCode.substring(0, 3)
  if (zipPrefix.startsWith("770") || zipPrefix.startsWith("774")) {
    return "Houston"
  }
  if (zipPrefix.startsWith("750") || zipPrefix.startsWith("752") || zipPrefix.startsWith("760")) {
    return "Dallas"
  }
  if (zipPrefix.startsWith("787")) {
    return "Austin"
  }
  if (zipPrefix.startsWith("782")) {
    return "San Antonio"
  }
  return "Unknown City"
}

export function generateQuoteNumber(): string {
  // Simple UUID for now, in production consider sequential numbers with prefixes
  return `Q-${uuidv4().substring(0, 8).toUpperCase()}`
}

export function generateInvoiceNumber(): string {
  // Simple UUID for now, in production consider sequential numbers with prefixes
  return `INV-${uuidv4().substring(0, 8).toUpperCase()}`
}

// --- Database Initialization ---

export async function initializeDatabase() {
  if (!supabase) {
    console.error("Supabase client is not initialized. Check environment variables.")
    return
  }
  if (isDbInitialized) {
    // console.log("Database already initialized.");
    return
  }

  try {
    // Create tables if they don't exist
    // This is typically done via Supabase migrations or SQL,
    // but for a simple demo, we can simulate initial data setup.
    // In a real application, you would ensure tables are created externally.

    // Check and insert default pricing settings if they don't exist
    const defaultPricingSettings = [
      { setting_key: "base_rate_per_sqft", setting_value: 0.1 },
      { setting_key: "bedroom_surcharge", setting_value: 25.0 },
      { setting_key: "bathroom_surcharge", setting_value: 20.0 },
      { setting_key: "other_room_surcharge", setting_value: 15.0 },
      { setting_key: "windows_per_window_rate", setting_value: 7.0 },
      { setting_key: "spiders_flat_rate", setting_value: 30.0 },
      { setting_key: "blinds_per_blind_rate", setting_value: 5.0 },
      { setting_key: "fridge_flat_rate", setting_value: 40.0 },
      { setting_key: "oven_flat_rate", setting_value: 35.0 },
      { setting_key: "carpet_per_sqft_rate", setting_value: 0.5 },
      { setting_key: "floor_per_sqft_rate", setting_value: 0.2 },
      { setting_key: "tax_rate", setting_value: 0.0825 }, // Example Texas sales tax
      { setting_key: "minimum_service_fee", setting_value: 100.0 },
    ]

    for (const setting of defaultPricingSettings) {
      const { data, error } = await supabase
        .from("pricing_settings")
        .select("id")
        .eq("setting_key", setting.setting_key)
        .limit(1)
      if (error) throw error
      if (data && data.length === 0) {
        await supabase.from("pricing_settings").insert([setting])
      }
    }

    // Check and insert default notification settings if they don't exist
    const { data: notificationData, error: notificationError } = await supabase
      .from("notification_settings")
      .select("id")
      .limit(1)
    if (notificationError) throw notificationError
    if (notificationData && notificationData.length === 0) {
      await supabase.from("notification_settings").insert([
        {
          email_enabled: true,
          sms_enabled: false,
          owner_email: "admin@sparkleclean.com", // Default owner email
        },
      ])
    }

    isDbInitialized = true
    // console.log("Database initialization complete.")
  } catch (error: any) {
    console.error("Error initializing database:", error.message)
    throw error // Re-throw to be caught by the calling component
  }
}

// --- Data Migration from Local Storage (for first-time Supabase users) ---

export async function migrateFromLocalStorage() {
  if (!supabase) {
    console.error("Supabase client is not initialized.")
    return
  }

  const migrateCollection = async (key: string, supabaseTableName: string) => {
    const localData = localStorage.getItem(key)
    if (localData) {
      try {
        const parsedData = JSON.parse(localData)
        if (Array.isArray(parsedData) && parsedData.length > 0) {
          // Check if data already exists in Supabase to prevent duplicates
          const { count } = await supabase.from(supabaseTableName).select("*", { count: "exact" })

          if (count === 0) {
            // Only insert if table is empty
            const { error } = await supabase.from(supabaseTableName).insert(parsedData)
            if (error) throw error
            console.log(`Migrated ${parsedData.length} items from ${key} to ${supabaseTableName}`)
            localStorage.removeItem(key) // Clear local storage after successful migration
          } else {
            console.log(`Skipping migration for ${supabaseTableName}: data already exists.`)
          }
        }
      } catch (e) {
        console.error(`Error migrating ${key}:`, e)
      }
    }
  }

  await migrateCollection("cleaners", "cleaners")
  await migrateCollection("managers", "managers")
  await migrateCollection("promotions", "promotions")
  await migrateCollection("bookings", "bookings")
  await migrateCollection("quotes", "quotes")
  await migrateCollection("invoices", "invoices") // Migrate invoices too
  // Note: settings are handled by initializeDatabase to ensure defaults exist
}

// --- CRUD Functions for Cleaners ---
export async function getCleaners(): Promise<Cleaner[]> {
  if (!supabase) return []
  const { data, error } = await supabase.from("cleaners").select("*").order("created_at", { ascending: false })
  if (error) {
    console.error("Error fetching cleaners:", error)
    return []
  }
  return data as Cleaner[]
}

export async function createCleaner(cleaner: Omit<Cleaner, "id" | "created_at">): Promise<Cleaner> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("cleaners").insert(cleaner).select().single()
  if (error) {
    console.error("Error creating cleaner:", error)
    throw error
  }
  return data as Cleaner
}

export async function updateCleaner(
  id: string,
  updates: Partial<Omit<Cleaner, "id" | "created_at">>,
): Promise<Cleaner> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("cleaners").update(updates).eq("id", id).select().single()
  if (error) {
    console.error("Error updating cleaner:", error)
    throw error
  }
  return data as Cleaner
}

export async function deleteCleaner(id: string): Promise<void> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { error } = await supabase.from("cleaners").delete().eq("id", id)
  if (error) {
    console.error("Error deleting cleaner:", error)
    throw error
  }
}

// --- CRUD Functions for Managers ---
export async function getManagers(): Promise<Manager[]> {
  if (!supabase) return []
  const { data, error } = await supabase.from("managers").select("*").order("created_at", { ascending: false })
  if (error) {
    console.error("Error fetching managers:", error)
    return []
  }
  return data as Manager[]
}

export async function createManager(manager: Omit<Manager, "id" | "created_at">): Promise<Manager> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("managers").insert(manager).select().single()
  if (error) {
    console.error("Error creating manager:", error)
    throw error
  }
  return data as Manager
}

export async function updateManager(
  id: string,
  updates: Partial<Omit<Manager, "id" | "created_at">>,
): Promise<Manager> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("managers").update(updates).eq("id", id).select().single()
  if (error) {
    console.error("Error updating manager:", error)
    throw error
  }
  return data as Manager
}

export async function deleteManager(id: string): Promise<void> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { error } = await supabase.from("managers").delete().eq("id", id)
  if (error) {
    console.error("Error deleting manager:", error)
    throw error
  }
}

// --- CRUD Functions for Promotions ---
export async function getPromotions(): Promise<Promotion[]> {
  if (!supabase) return []
  const { data, error } = await supabase.from("promotions").select("*").order("created_at", { ascending: false })
  if (error) {
    console.error("Error fetching promotions:", error)
    return []
  }
  return data as Promotion[]
}

export async function createPromotion(
  promotion: Omit<Promotion, "id" | "created_at" | "current_uses">,
): Promise<Promotion> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase
    .from("promotions")
    .insert({ ...promotion, current_uses: 0 })
    .select()
    .single()
  if (error) {
    console.error("Error creating promotion:", error)
    throw error
  }
  return data as Promotion
}

export async function updatePromotion(
  id: string,
  updates: Partial<Omit<Promotion, "id" | "created_at">>,
): Promise<Promotion> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("promotions").update(updates).eq("id", id).select().single()
  if (error) {
    console.error("Error updating promotion:", error)
    throw error
  }
  return data as Promotion
}

export async function deletePromotion(id: string): Promise<void> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { error } = await supabase.from("promotions").delete().eq("id", id)
  if (error) {
    console.error("Error deleting promotion:", error)
    throw error
  }
}

// --- CRUD Functions for Bookings ---
export async function getBookings(): Promise<Booking[]> {
  if (!supabase) return []
  const { data, error } = await supabase.from("bookings").select("*").order("created_at", { ascending: false })
  if (error) {
    console.error("Error fetching bookings:", error)
    return []
  }
  return data as Booking[]
}

export async function createBooking(booking: Omit<Booking, "id" | "created_at">): Promise<Booking> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("bookings").insert(booking).select().single()
  if (error) {
    console.error("Error creating booking:", error)
    throw error
  }
  return data as Booking
}

export async function updateBooking(
  id: string,
  updates: Partial<Omit<Booking, "id" | "created_at">>,
): Promise<Booking> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("bookings").update(updates).eq("id", id).select().single()
  if (error) {
    console.error("Error updating booking:", error)
    throw error
  }
  return data as Booking
}

export async function deleteBooking(id: string): Promise<void> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { error } = await supabase.from("bookings").delete().eq("id", id)
  if (error) {
    console.error("Error deleting booking:", error)
    throw error
  }
}

// --- CRUD Functions for Quotes ---
// Modified getQuotes to potentially take a search term.
export async function getQuotes(searchTerm?: string): Promise<Quote[]> {
  if (!supabase) return []
  let query = supabase.from("quotes").select("*").order("created_at", { ascending: false })

  if (searchTerm) {
    const searchLower = searchTerm.toLowerCase()
    query = query.or(
      `customer_name.ilike.%${searchLower}%,customer_address.ilike.%${searchLower}%,quote_number.ilike.%${searchLower}%`,
    )
  }

  const { data, error } = await query
  if (error) {
    console.error("Error fetching quotes:", error)
    return []
  }
  return data as Quote[]
}

export async function createQuote(quote: Omit<Quote, "id" | "created_at">): Promise<Quote> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("quotes").insert(quote).select().single()
  if (error) {
    console.error("Error creating quote:", error)
    throw error
  }
  return data as Quote
}

export async function updateQuote(id: string, updates: Partial<Omit<Quote, "id" | "created_at">>): Promise<Quote> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("quotes").update(updates).eq("id", id).select().single()
  if (error) {
    console.error("Error updating quote:", error)
    throw error
  }
  return data as Quote
}

export async function deleteQuote(id: string): Promise<void> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { error } = await supabase.from("quotes").delete().eq("id", id)
  if (error) {
    console.error("Error deleting quote:", error)
    throw error
  }
}

// --- CRUD Functions for Invoices ---
export async function getInvoices(): Promise<Invoice[]> {
  if (!supabase) return []
  const { data, error } = await supabase.from("invoices").select("*").order("created_at", { ascending: false })
  if (error) {
    console.error("Error fetching invoices:", error)
    return []
  }
  return data as Invoice[]
}

export async function createInvoice(invoice: Omit<Invoice, "id" | "created_at">): Promise<Invoice> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("invoices").insert(invoice).select().single()
  if (error) {
    console.error("Error creating invoice:", error)
    throw error
  }
  return data as Invoice
}

export async function updateInvoice(
  id: string,
  updates: Partial<Omit<Invoice, "id" | "created_at">>,
): Promise<Invoice> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase.from("invoices").update(updates).eq("id", id).select().single()
  if (error) {
    console.error("Error updating invoice:", error)
    throw error
  }
  return data as Invoice
}

export async function deleteInvoice(id: string): Promise<void> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { error } = await supabase.from("invoices").delete().eq("id", id)
  if (error) {
    console.error("Error deleting invoice:", error)
    throw error
  }
}

// --- CRUD Functions for Pricing Settings ---
export async function getPricingSettings(): Promise<PricingSetting[]> {
  if (!supabase) return []
  const { data, error } = await supabase.from("pricing_settings").select("*")
  if (error) {
    console.error("Error fetching pricing settings:", error)
    return []
  }
  return data as PricingSetting[]
}

export async function updatePricingSetting(id: string, value: number): Promise<PricingSetting> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  const { data, error } = await supabase
    .from("pricing_settings")
    .update({ setting_value: value })
    .eq("id", id)
    .select()
    .single()
  if (error) {
    console.error("Error updating pricing setting:", error)
    throw error
  }
  return data as PricingSetting
}

// --- CRUD Functions for Notification Settings ---
export async function getNotificationSettings(): Promise<NotificationSettings | null> {
  if (!supabase) return null
  const { data, error } = await supabase.from("notification_settings").select("*").single()
  if (error) {
    console.error("Error fetching notification settings:", error)
    return null
  }
  return data as NotificationSettings
}

export async function updateNotificationSettings(
  updates: Partial<NotificationSettings>,
): Promise<NotificationSettings> {
  if (!supabase) throw new Error("Supabase client not initialized.")
  // Assuming there's only one row for notification settings, use a fixed ID or always update the first one
  const { data, error } = await supabase
    .from("notification_settings")
    .update(updates)
    .eq("id", (await getNotificationSettings())?.id)
    .select()
    .single()
  if (error) {
    console.error("Error updating notification settings:", error)
    throw error
  }
  return data as NotificationSettings
}

// --- Pricing Calculation Logic ---

interface CalculatePriceArgs {
  propertyType: string
  squareFootage: number
  bedrooms: number
  fullBathrooms: number
  halfBathrooms: number
  otherRooms: number
  additionalServices: string[]
  pricingSettings: PricingSetting[]
  isTaxFree: boolean
  couponCode?: string
  manualDiscountType?: "percentage" | "fixed" | "none"
  manualDiscountValue?: number
}

export async function calculateServicePrice({
  propertyType,
  squareFootage,
  bedrooms,
  fullBathrooms,
  halfBathrooms,
  otherRooms,
  additionalServices,
  pricingSettings,
  isTaxFree,
  couponCode,
  manualDiscountType,
  manualDiscountValue,
}: CalculatePriceArgs): Promise<{
  subtotal: number
  taxAmount: number
  total: number
  discountAmount: number
  discountCode?: string
}> {
  let subtotal = 0
  let discountAmount = 0
  let appliedDiscountCode: string | undefined = undefined

  const getSetting = (key: string) => pricingSettings.find((s) => s.setting_key === key)?.setting_value || 0

  // Base rate by square footage
  subtotal += squareFootage * getSetting("base_rate_per_sqft")

  // Room surcharges
  subtotal += bedrooms * getSetting("bedroom_surcharge")
  subtotal += fullBathrooms * getSetting("bathroom_surcharge")
  subtotal += halfBathrooms * (getSetting("bathroom_surcharge") / 2) // Half bath is half full bath surcharge
  subtotal += otherRooms * getSetting("other_room_surcharge")

  // Additional services
  additionalServices.forEach((service) => {
    switch (service) {
      case "windows":
        // Assuming number of windows needs to be provided or estimated.
        // For simplicity, let's assume a fixed number or average for calculation here.
        // In a real app, this would be dynamic input. Let's use a placeholder.
        subtotal += 10 * getSetting("windows_per_window_rate") // Assuming 10 windows
        break
      case "spiders":
        subtotal += getSetting("spiders_flat_rate")
        break
      case "blinds":
        // Assuming 5 blinds as a placeholder
        subtotal += 5 * getSetting("blinds_per_blind_rate")
        break
      case "fridge":
        subtotal += getSetting("fridge_flat_rate")
        break
      case "oven":
        subtotal += getSetting("oven_flat_rate")
        break
      case "carpet":
        // Assuming 200 sqft of carpet as placeholder
        subtotal += 200 * getSetting("carpet_per_sqft_rate")
        break
      case "floor":
        // Assuming 500 sqft of floor as placeholder
        subtotal += 500 * getSetting("floor_per_sqft_rate")
        break
      default:
        break
    }
  })

  // Apply minimum service fee
  subtotal = Math.max(subtotal, getSetting("minimum_service_fee"))

  // Apply discounts
  if (manualDiscountType === "percentage" && manualDiscountValue !== undefined) {
    discountAmount = subtotal * (manualDiscountValue / 100)
    appliedDiscountCode = "MANUAL"
  } else if (manualDiscountType === "fixed" && manualDiscountValue !== undefined) {
    discountAmount = manualDiscountValue
    appliedDiscountCode = "MANUAL"
  } else if (couponCode) {
    const couponPromo = await validateCoupon(couponCode, subtotal)
    if (couponPromo && couponPromo.isValid) {
      if (couponPromo.discount_type === "percentage") {
        discountAmount = subtotal * (couponPromo.discount_value / 100)
      } else {
        discountAmount = couponPromo.discount_value
      }
      appliedDiscountCode = couponCode
    } else {
      console.log("Invalid or expired coupon:", couponCode)
    }
  }

  // Ensure discount doesn't exceed subtotal
  discountAmount = Math.min(discountAmount, subtotal)
  subtotal -= discountAmount

  // Calculate tax
  const taxRate = getSetting("tax_rate")
  const taxAmount = isTaxFree ? 0 : subtotal * taxRate

  const total = subtotal + taxAmount

  return { subtotal, taxAmount, total, discountAmount, discountCode: appliedDiscountCode }
}

// --- Coupon Validation (Used by calculateServicePrice) ---
export async function validateCoupon(
  code: string,
  currentSubtotal: number,
): Promise<{ isValid: boolean; discount_type?: "percentage" | "fixed"; discount_value?: number } | null> {
  if (!supabase) return null

  const { data, error } = await supabase.from("promotions").select("*").eq("code", code).single()

  if (error || !data) {
    console.error("Error fetching coupon or coupon not found:", error?.message)
    return null
  }

  const promotion = data as Promotion
  const now = new Date()
  const validFromDate = new Date(promotion.valid_from)
  const validToDate = new Date(promotion.valid_to)

  const isValid =
    now >= validFromDate &&
    now <= validToDate &&
    (promotion.current_uses || 0) < promotion.max_uses &&
    currentSubtotal >= promotion.min_order_amount

  return {
    isValid,
    discount_type: promotion.discount_type,
    discount_value: promotion.discount_value,
  }
}

// --- Notification and Coupon Validation Functions ---
export async function sendBookingNotification(booking: Booking): Promise<void> {
  try {
    // In a real application, this would send actual notifications
    // For now, we'll just log the notification
    console.log("Booking notification sent for:", {
      bookingId: booking.id,
      customerName: booking.customer_name,
      customerEmail: booking.customer_email,
      serviceDate: booking.service_date,
      totalAmount: booking.total_amount,
    })

    // You could integrate with email services like SendGrid, Mailgun, etc.
    // Example: await sendEmail(booking.customer_email, 'Booking Confirmation', emailTemplate);

    // You could also send SMS notifications
    // Example: await sendSMS(booking.customer_phone, 'Your cleaning service is confirmed!');
  } catch (error) {
    console.error("Error sending booking notification:", error)
    throw error
  }
}

export async function isFirstTimeClient(email: string, phone: string): Promise<boolean> {
  if (!supabase) return true // Default to first-time if no database connection

  try {
    // Check if email or phone exists in previous bookings
    const { data, error } = await supabase
      .from("bookings")
      .select("id")
      .or(`customer_email.eq.${email},customer_phone.eq.${phone}`)
      .limit(1)

    if (error) {
      console.error("Error checking first-time client status:", error)
      return true // Default to first-time on error
    }

    // If no previous bookings found, they are a first-time client
    return !data || data.length === 0
  } catch (error) {
    console.error("Error in isFirstTimeClient:", error)
    return true // Default to first-time on error
  }
}

export async function validateFirstTimeClientCoupon(
  couponCode: string,
  email: string,
  phone: string,
  orderAmount: number,
): Promise<{ valid: boolean; discount: number; message: string }> {
  // Check if it's the specific first-time client coupon
  if (couponCode.toUpperCase() !== "25FIRST") {
    return {
      valid: false,
      discount: 0,
      message: "Invalid coupon code",
    }
  }

  // Check minimum order amount ($50)
  if (orderAmount < 50) {
    return {
      valid: false,
      discount: 0,
      message: "Minimum order amount of $50 required for this coupon",
    }
  }

  // Check if customer is first-time client
  const isFirstTime = await isFirstTimeClient(email, phone)
  if (!isFirstTime) {
    return {
      valid: false,
      discount: 0,
      message: "This coupon is only valid for first-time clients",
    }
  }

  return {
    valid: true,
    discount: 25,
    message: "First-time client discount applied!",
  }
}
