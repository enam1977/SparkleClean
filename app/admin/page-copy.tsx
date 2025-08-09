'use client'

import React from 'react'
import { Quote } from '@/lib/database'
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import { Trash2, Plus, Users, Settings, Calendar, Download, Upload, AlertTriangle, CheckCircle, RefreshCw, MapPin, UserCheck, Star, Edit, FileText, Receipt, Send, Printer, Minus, Eye, Search } from 'lucide-react' // Added Search icon
import {
  getCleaners,
  createCleaner,
  updateCleaner,
  deleteCleaner,
  getManagers,
  createManager,
  updateManager,
  deleteManager,
  getPromotions,
  createPromotion,
  updatePromotion,
  deletePromotion,
  getBookings,
  getPricingSettings,
  updatePricingSetting,
  getNotificationSettings,
  updateNotificationSettings,
  migrateFromLocalStorage,
  initializeDatabase,
  isSupabaseConfigured,
  getCityFromZipCode,
  getQuotes, // Will be used for searching
  createQuote,
  updateQuote,
  deleteQuote,
  getInvoices,
  createInvoice,
  updateInvoice,
  deleteInvoice,
  generateQuoteNumber,
  generateInvoiceNumber,
  calculateServicePrice,
  type Cleaner,
  type Manager,
  type Promotion,
  type Booking,
  type PricingSetting,
  type NotificationSettings,
  type Invoice,
  updateBooking,
  validateCoupon, // Import validateCoupon
} from "@/lib/database"

// Import the new QuoteView component - kept for potential future use or other views, not directly for print
import QuoteViewComp from "@/components/QuoteView";


// Get admin password from environment variable or use default
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "SparkleAdmin2024!"

// Service area configuration
const SERVICE_AREAS: { [key: string]: { name: string; zipPattern: string; description: string; active: boolean } } = {
  houston: {
    name: "Greater Houston",
    zipPattern: "77[0-8]XX",
    description: "Houston, TX and surrounding areas",
    active: true,
  },
  dallas: {
    name: "Dallas-Fort Worth",
    zipPattern: "7[5-6]XXX",
    description: "Dallas, Fort Worth, and DFW Metroplex",
    active: true,
  },
  austin: {
    name: "Austin",
    zipPattern: "787XX",
    description: "Austin, TX and surrounding areas",
    active: true,
  },
  san_antonio: {
    name: "San Antonio",
    zipPattern: "782XX",
    description: "San Antonio, TX and surrounding areas",
    active: true,
  },
}

// Property types with tax-free options
const PROPERTY_TYPES: Array<{ value: string; label: string; taxFree: boolean }> = [
  { value: "single", label: "Single Family", taxFree: false },
  { value: "townhouse", label: "Townhouse", taxFree: false },
  { value: "apartment", label: "Apartment", taxFree: false },
  { value: "condo", label: "Condominium", taxFree: false },
  { value: "office", label: "Office", taxFree: false },
  { value: "retail", label: "Retail Store", taxFree: false },
  { value: "warehouse", label: "Warehouse", taxFree: false },
  { value: "mosque", label: "Mosque", taxFree: true },
  { value: "school", label: "School", taxFree: true },
  { value: "church", label: "Church", taxFree: true },
]

const ADDITIONAL_SERVICES: Array<{ value: string; label: string }> = [
  { value: "windows", label: "Window Cleaning" },
  { value: "spiders", label: "Spider Nest Removal" },
  { value: "blinds", label: "Blinds & Curtains" },
  { value: "fridge", label: "Inside Refrigerator" },
  { value: "oven", label: "Inside Oven" },
  { value: "carpet", label: "Carpet/Rug Cleaning" },
  { value: "floor", label: "Floor Cleaning" },
]

// Define a type for the item in the quote's items array
interface QuoteItem {
  description: string;
  qty: string;
  unitPrice: string;
  lineTotal: string;
}

// Define the type for the newQuote state
interface NewQuoteState {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  propertyType: string;
  serviceType: string;
  squareFootage: number;
  bedrooms: number;
  fullBathrooms: number;
  halfBathrooms: number;
  otherRooms: number;
  additionalServices: string[];
  notes: string;
  validUntil: string;
  items: QuoteItem[];
  subtotal: number;
  tax: number;
  grandTotal: number;
  authorizedSignature: string;
  scopeOfWork: string;
  customerId: string;
  discountCode: string; // New field for discount code
  discountAmount: number; // New field for discount amount
  manualDiscountType: "percentage" | "fixed" | "none"; // New field
  manualDiscountValue: number; // New field
}

// Define the type for the newInvoice state
interface NewInvoiceState {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  propertyType: string;
  serviceType: string;
  squareFootage: number;
  bedrooms: number;
  fullBathrooms: number;
  halfBathrooms: number;
  otherRooms: number;
  additionalServices: string[];
  notes: string;
  dueDate: string;
  serviceDate: string;
  // New fields for invoice adjustments
  originalQuoteId?: string; // To link to the quote
  finalAdjustmentAmount: number; // Lump sum to add/subtract
  lumpSumDiscount: number; // Fixed amount discount
  // Calculated fields for display within the form
  currentSubtotal: number;
  currentTax: number;
  currentGrandTotal: number;
}


export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [password, setPassword] = useState<string>("")
  const [activeTab, setActiveTab] = useState<string>("dashboard")
  const [loading, setLoading] = useState<boolean>(false)
  const [databaseStatus, setDatabaseStatus] = useState<{
    configured: boolean
    connected: boolean
    error?: string
  }>({
    configured: false,
    connected: false,
  })

  // State for all data
  const [cleaners, setCleaners] = useState<Cleaner[]>([])
  const [managers, setManagers] = useState<Manager[]>([])
  const [promotions, setPromotions] = useState<Promotion[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [pricingSettings, setPricingSettings] = useState<PricingSetting[]>([])
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings | null>(null)

  // Add these new state variables
  const [bookingStatusFilter, setBookingStatusFilter] = useState<string>("all")
  const [locationFilter, setLocationFilter] = useState<string>("all")
  const [managerFilter, setManagerFilter] = useState<string>("all")

  const [showRescheduleModal, setShowRescheduleModal] = useState<boolean>(false)
  const [rescheduleBookingId, setRescheduleBookingId] = useState<string | null>(null)
  const [rescheduleData, setRescheduleData] = useState<{
    scheduledDate: string;
    scheduledTime: string;
  }>({
    scheduledDate: "",
    scheduledTime: "",
  })

  // State for viewing a specific quote
  const [showQuoteViewModal, setShowQuoteViewModal] = useState<boolean>(false);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  // States for Invoice Quote Integration
  const [quoteSearchTerm, setQuoteSearchTerm] = useState<string>('');
  const [quoteSearchResults, setQuoteSearchResults] = useState<Quote[]>([]);
  const [selectedQuoteForInvoice, setSelectedQuoteForInvoice] = useState<Quote | null>(null);


  // Form states
  const [newCleaner, setNewCleaner] = useState<{
    name: string;
    email: string;
    phone: string;
    zip_codes: string; // Changed from zipCodes
    manager_id: string; // Changed from managerId
  }>({
    name: "",
    email: "",
    phone: "",
    zip_codes: "", // Changed from zipCodes
    manager_id: "none", // Changed from managerId
  })

  const [newManager, setNewManager] = useState<{
    name: string;
    email: string;
    phone: string;
    service_area: string; // Changed from serviceArea
    zip_codes: string; // Changed from zipCodes
    commission_rate: number; // Changed from commissionRate
  }>({
    name: "",
    email: "",
    phone: "",
    service_area: "", // Changed from serviceArea
    zip_codes: "", // Changed from zipCodes
    commission_rate: 15, // Changed from commissionRate
  })

  const [newPromotion, setNewPromotion] = useState<{
    code: string;
    description: string;
    discountType: "percentage" | "fixed";
    discountValue: number;
    minOrderAmount: number;
    maxUses: number;
    validFrom: string;
    validTo: string;
    serviceArea: string;
  }>({
    code: "",
    description: "",
    discountType: "percentage",
    discountValue: 0,
    minOrderAmount: 0,
    maxUses: 100,
    validFrom: "",
    validTo: "",
    serviceArea: "all",
  })

  // Quote and Invoice form states
  const [newQuote, setNewQuote] = useState<NewQuoteState>({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerAddress: "",
    propertyType: "",
    serviceType: "Standard Cleaning",
    squareFootage: 1200,
    bedrooms: 1,
    fullBathrooms: 1,
    halfBathrooms: 0,
    otherRooms: 0,
    additionalServices: [] as string[],
    notes: "",
    validUntil: "",
    // Add fields for items if you want to use the detailed item list from the template
    items: [
      { description: '1 dedicated cleaner during business hour for 5 hours', qty: '1', unitPrice: '100.00', lineTotal: '500.00' },
      { description: '2 cleaners every night for 3-4 hours', qty: '2', unitPrice: '120.00', lineTotal: '960.00' },
      { description: 'Highly rated chemical supply', qty: '1', unitPrice: '150.00', lineTotal: '150.00' },
      { description: 'Commercial grade cleaning machines', qty: '1', unitPrice: '176.00', lineTotal: '176.00' },
    ],
    subtotal: 1786.00, // Initialize with calculated value or 0
    tax: 0.00,
    grandTotal: 1786.00, // Initialize with calculated value or 0
    authorizedSignature: '',
    scopeOfWork: '', // New field
    customerId: '', // New field
    discountCode: '', // Initialize discount code
    discountAmount: 0, // Initialize discount amount
    manualDiscountType: "none", // Initialize
    manualDiscountValue: 0, // Initialize
  })

  const [newInvoice, setNewInvoice] = useState<NewInvoiceState>({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerAddress: "",
    propertyType: "",
    serviceType: "Standard Cleaning",
    squareFootage: 1200,
    bedrooms: 1,
    fullBathrooms: 1,
    halfBathrooms: 0,
    otherRooms: 0,
    additionalServices: [] as string[],
    notes: "",
    dueDate: "",
    serviceDate: "",
    // New fields for invoice adjustments
    originalQuoteId: undefined, // Will be set if populated from a quote
    finalAdjustmentAmount: 0, // Default to 0
    lumpSumDiscount: 0, // Default to 0
    currentSubtotal: 0,
    currentTax: 0,
    currentGrandTotal: 0,
  })

  // Add this computed property for filtered bookings
  const filteredBookings = bookings.filter((booking) => {
    // Status filter
    if (bookingStatusFilter !== "all" && booking.status !== bookingStatusFilter) {
      return false
    }

    // Location filter
    if (locationFilter !== "all") {
      const bookingCity = getCityFromZipCode(booking.zip_code).toLowerCase()
      const filterCity = locationFilter.replace("_", " ")
      if (!bookingCity.includes(filterCity)) {
        return false
      }
    }

    // Manager filter
    if (managerFilter !== "all") {
      if (managerFilter === "unassigned" && booking.assigned_manager) {
        return false
      }
      if (managerFilter !== "unassigned" && booking.assigned_manager !== managerFilter) {
        return false
      }
    }

    return true
  })

  // Add these new handler functions
  const handleUpdateBookingStatus = async (bookingId: string, status: string) => {
    if (!databaseStatus.connected) {
      toast.error("Database not available")
      return
    }

    try {
      await updateBooking(bookingId, { status })
      setBookings(bookings.map((b) => (b.id === bookingId ? { ...b, status } : b)))
      toast.success(`Booking status updated to ${status}`)
    } catch (error: any) {
      console.error("Failed to update booking status:", error)
      toast.error("Failed to update booking status")
    }
  }

  const handleAssignCleaner = async (bookingId: string, cleanerId: string) => {
    if (!databaseStatus.connected) {
      toast.error("Database not available")
      return
    }

    try {
      const updates: { assigned_cleaner: string | null; status?: string } = { assigned_cleaner: cleanerId || null }
      if (cleanerId) {
        updates.status = "assigned"
      }

      await updateBooking(bookingId, updates)
      setBookings(bookings.map((b) => (b.id === bookingId ? { ...b, ...updates } : b)))
      toast.success(cleanerId ? "Cleaner assigned successfully" : "Cleaner unassigned")
    } catch (error: any) {
      console.error("Failed to assign cleaner:", error)
      toast.error("Failed to assign cleaner")
    }
  }

  const handleCancelBooking = async (bookingId: string) => {
    if (!databaseStatus.connected) {
      toast.error("Database not available")
      return
    }

    // Using a custom modal/dialog for confirmation instead of window.confirm
    const confirmed = await new Promise<boolean>((resolve) => {
      // You'll need to implement a custom modal component for this
      // For now, let's simulate with a simple toast action
      toast("Are you sure you want to cancel this booking?", {
        action: {
          label: "Yes, cancel",
          onClick: () => { resolve(true) }, // Explicit resolve
        },
        cancel: {
          label: "No, keep",
          onClick: () => { resolve(false) }, // Explicit resolve
        },
        duration: Infinity, // Keep toast open until user clicks
      });
    });

    if (!confirmed) {
      return;
    }

    try {
      await updateBooking(bookingId, { status: "cancelled" })
      setBookings(bookings.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b)))
      toast.success("Booking cancelled successfully")
    }  catch (error: any) {
      console.error("Failed to cancel booking:", error)
      toast.error("Failed to cancel booking")
    }
  }

  const handleRescheduleBooking = async (bookingId: string, newDate: string, newTime: string) => {
    if (!databaseStatus.connected) {
      toast.error("Database not available")
      return
    }

    try {
      await updateBooking(bookingId, {
        scheduled_date: newDate,
        scheduled_time: newTime,
        status: "confirmed", // Keep as confirmed after reschedule
      })
      setBookings(
        bookings.map((b) =>
          b.id === bookingId ? { ...b, scheduled_date: newDate, scheduled_time: newTime, status: "confirmed" } : b,
        ),
      )
      toast.success("Booking rescheduled successfully")
      setShowRescheduleModal(false)
      setRescheduleBookingId(null)
      setRescheduleData({ scheduledDate: "", scheduledTime: "" })
    } catch (error: any) {
      console.error("Failed to reschedule booking:", error)
      toast.error("Failed to reschedule booking")
    }
  }

  const openRescheduleModal = (booking: Booking) => {
    setRescheduleBookingId(booking.id)
    setRescheduleData({
      scheduledDate: booking.scheduled_date,
      scheduledTime: booking.scheduled_time,
    })
    setShowRescheduleModal(true)
  }

  const handleContactCustomer = (booking: Booking) => {
    const message = `Hi ${booking.customer_name}, this is regarding your cleaning service scheduled for ${booking.scheduled_date} at ${booking.scheduled_time}. `
    const phoneUrl = `tel:${booking.customer_phone}`
    const emailUrl = `mailto:${booking.customer_email}?subject=Your SparkleClean Service - ${booking.scheduled_date}&body=${encodeURIComponent(message)}`

    // Using a custom modal/dialog for confirmation instead of window.confirm
    toast("How would you like to contact the customer?", {
      action: {
        label: "Call Phone",
        onClick: () => window.open(phoneUrl),
      },
      cancel: {
        label: "Send Email",
        onClick: () => window.open(emailUrl),
      },
      duration: 5000,
    });
  }

  const handleAssignManager = async (bookingId: string, managerId: string) => {
    if (!databaseStatus.connected) {
      toast.error("Database not available")
      return
    }

    try {
      const updates: { assigned_manager: string | null; status?: string } = { assigned_manager: managerId || null }
      if (managerId) {
        updates.status = "confirmed"
      }

      await updateBooking(bookingId, updates)
      setBookings(bookings.map((b) => (b.id === bookingId ? { ...b, ...updates } : b)))

      const manager = managers.find((m) => m.id === managerId)
      toast.success(managerId ? `Manager ${manager?.name} assigned successfully` : "Manager unassigned")
    } catch (error: any) {
      console.error("Failed to assign manager:", error)
      toast.error("Failed to assign manager")
    }
  }

  // Quote handlers
  const handleCreateQuote = async () => {
    if (!newQuote.customerName || !newQuote.customerEmail || !newQuote.propertyType) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      const propertyTypeData = PROPERTY_TYPES.find(p => p.value === newQuote.propertyType)
      const isTaxFree = propertyTypeData?.taxFree || false

      // Calculate pricing based on the newQuote form data
      const pricing = await calculateServicePrice({ // Await the async function
        propertyType: newQuote.propertyType,
        squareFootage: newQuote.squareFootage,
        bedrooms: newQuote.bedrooms,
        fullBathrooms: newQuote.fullBathrooms,
        halfBathrooms: newQuote.halfBathrooms,
        otherRooms: newQuote.otherRooms,
        additionalServices: newQuote.additionalServices,
        pricingSettings,
        isTaxFree,
        couponCode: newQuote.discountCode, // Pass the coupon code
        manualDiscountType: newQuote.manualDiscountType, // NEW
        manualDiscountValue: newQuote.manualDiscountValue, // NEW
      })

      const quote = await createQuote({
        quote_number: generateQuoteNumber(),
        customer_name: newQuote.customerName,
        customer_email: newQuote.customerEmail,
        customer_phone: newQuote.customerPhone,
        customer_address: newQuote.customerAddress,
        property_type: newQuote.propertyType,
        service_type: newQuote.serviceType,
        square_footage: newQuote.squareFootage,
        bedrooms: newQuote.bedrooms,
        full_bathrooms: newQuote.fullBathrooms,
        half_bathrooms: newQuote.halfBathrooms,
        other_rooms: newQuote.otherRooms,
        additional_services: newQuote.additionalServices,
        subtotal: pricing.subtotal,
        tax_amount: pricing.taxAmount,
        total_amount: pricing.total,
        is_tax_free: isTaxFree,
        notes: newQuote.notes,
        status: 'draft',
        valid_until: newQuote.validUntil,
        // Include the detailed items and signature from the newQuote state
        items: newQuote.items.filter(item => item.description), // Only save items with descriptions
        authorized_signature: newQuote.authorizedSignature,
        scope_of_work: newQuote.scopeOfWork,
        customer_id: newQuote.customerId, // Use customer_id as per database schema
        coupon_code: pricing.discountCode, // Save discount code (can be 'MANUAL' or actual code)
        discount_amount: pricing.discountAmount, // Save calculated discount amount
      })

      setQuotes([quote, ...quotes])
      setNewQuote({
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        customerAddress: "",
        propertyType: "",
        serviceType: "Standard Cleaning",
        squareFootage: 1200,
        bedrooms: 1,
        fullBathrooms: 1,
        halfBathrooms: 0,
        otherRooms: 0,
        additionalServices: [],
        notes: "",
        validUntil: "",
        items: [], // Reset items
        subtotal: 0,
        tax: 0,
        grandTotal: 0,
        authorizedSignature: '',
        scopeOfWork: '',
        customerId: '',
        discountCode: '', // Reset discount code
        discountAmount: 0, // Reset discount amount
        manualDiscountType: "none", // Reset
        manualDiscountValue: 0, // Reset
      })
      toast.success("Quote created successfully")
    } catch (error: any) {
      console.error("Failed to create quote:", error)
      toast.error("Failed to create quote")
    }
  }

  // Handle item changes for the new quote form
  const handleNewQuoteItemChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updatedItems = [...newQuote.items];
    updatedItems[index] = { ...updatedItems[index], [name]: value };
    setNewQuote((prev) => ({ ...prev, items: updatedItems }));
  };

  const addNewQuoteItemRow = () => {
    setNewQuote((prev) => ({
      ...prev,
      items: [...prev.items, { description: '', qty: '', unitPrice: '', lineTotal: '' }],
    }));
  };

  const removeNewQuoteItemRow = (index: number) => {
    setNewQuote((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  // Recalculate price whenever relevant quote fields change
  useEffect(() => {
    const recalculatePrice = async () => {
      if (!pricingSettings.length) return; // Ensure pricing settings are loaded

      const propertyTypeData = PROPERTY_TYPES.find(p => p.value === newQuote.propertyType);
      const isTaxFree = propertyTypeData?.taxFree || false;

      const calculatedPricing = await calculateServicePrice({
        propertyType: newQuote.propertyType,
        squareFootage: newQuote.squareFootage,
        bedrooms: newQuote.bedrooms,
        fullBathrooms: newQuote.fullBathrooms,
        halfBathrooms: newQuote.halfBathrooms,
        otherRooms: newQuote.otherRooms,
        additionalServices: newQuote.additionalServices,
        pricingSettings,
        isTaxFree,
        couponCode: newQuote.discountCode, // Still pass coupon code for promo lookup
        manualDiscountType: newQuote.manualDiscountType, // NEW
        manualDiscountValue: newQuote.manualDiscountValue, // NEW
      });

      setNewQuote(prev => ({
        ...prev,
        subtotal: calculatedPricing.subtotal,
        tax: calculatedPricing.taxAmount,
        grandTotal: calculatedPricing.total,
        discountAmount: calculatedPricing.discountAmount,
        // Clear coupon code if a manual discount was successfully applied, otherwise keep it.
        // If manual discount was 0, it won't be 'MANUAL', so couponCode will be kept.
        discountCode: calculatedPricing.discountCode === "MANUAL" && calculatedPricing.discountAmount > 0 ? "" : calculatedPricing.discountCode,
      }));
    };

    recalculatePrice();
  }, [
    newQuote.propertyType,
    newQuote.squareFootage,
    newQuote.bedrooms,
    newQuote.fullBathrooms,
    newQuote.halfBathrooms,
    newQuote.otherRooms,
    newQuote.additionalServices,
    newQuote.discountCode, // Recalculate if discount code changes
    newQuote.manualDiscountType, // NEW trigger
    newQuote.manualDiscountValue, // NEW trigger
    pricingSettings, // Recalculate if pricing settings load/change
  ]);


  // Recalculate invoice totals whenever relevant fields change
  useEffect(() => {
    const calculateInvoiceTotals = () => {
      let baseSubtotal = selectedQuoteForInvoice?.subtotal || 0;
      let baseTax = selectedQuoteForInvoice?.tax_amount || 0;
      let baseGrandTotal = selectedQuoteForInvoice?.total_amount || 0;

      // If no quote selected, try to calculate a base from newInvoice fields
      if (!selectedQuoteForInvoice && pricingSettings.length > 0) {
        // This is a simplified calculation, ideally you'd call calculateServicePrice here
        // or have a more robust way to get a baseline for unquoted invoices.
        // For now, let's just make sure we have some defaults if no quote.
        // This part needs to be refined if unquoted invoices have a proper calculation.
        // For the purpose of this task, we assume unquoted invoices will have their base values manually entered or defaulted.
        // If you want full calculation for non-quote-based invoices, you'd integrate calculateServicePrice here.
        // For now, newInvoice.currentSubtotal/Tax/GrandTotal are used as the *base* for adjustments.
      }


      let calculatedSubtotal = baseSubtotal;
      let calculatedTax = baseTax;
      let calculatedGrandTotal = baseGrandTotal;

      // Apply final adjustment amount
      calculatedGrandTotal += newInvoice.finalAdjustmentAmount;

      // Apply lump sum discount
      calculatedGrandTotal = Math.max(0, calculatedGrandTotal - newInvoice.lumpSumDiscount); // Ensure total doesn't go negative

      // For simplicity, prorate subtotal and tax based on the new grand total and original tax ratio
      // This is a common way to handle lump sum adjustments if you don't want to re-itemize everything.
      if (baseGrandTotal > 0 && (newInvoice.finalAdjustmentAmount !== 0 || newInvoice.lumpSumDiscount !== 0)) {
        const taxRate = baseTax / baseSubtotal; // Calculate effective tax rate from original quote
        const newSubtotal = calculatedGrandTotal / (1 + taxRate);
        calculatedSubtotal = newSubtotal;
        calculatedTax = calculatedGrandTotal - newSubtotal;
      } else if (newInvoice.finalAdjustmentAmount !== 0 || newInvoice.lumpSumDiscount !== 0) {
        // If baseGrandTotal is 0 (e.g., new invoice with no quote data), handle tax calculation directly
        const taxRate = pricingSettings.find(s => s.setting_key === "tax_rate")?.setting_value || 0;
        const isTaxFree = PROPERTY_TYPES.find(p => p.value === newInvoice.propertyType)?.taxFree || false;
        if (isTaxFree) {
            calculatedTax = 0;
            calculatedSubtotal = calculatedGrandTotal;
        } else {
            calculatedSubtotal = calculatedGrandTotal / (1 + taxRate);
            calculatedTax = calculatedGrandTotal - calculatedSubtotal;
        }
      }

      setNewInvoice(prev => ({
        ...prev,
        currentSubtotal: calculatedSubtotal,
        currentTax: calculatedTax,
        currentGrandTotal: calculatedGrandTotal,
      }));
    };

    calculateInvoiceTotals();
  }, [
    newInvoice.finalAdjustmentAmount,
    newInvoice.lumpSumDiscount,
    selectedQuoteForInvoice, // Recalculate if quote changes
    newInvoice.propertyType, // Needed for tax-free check if no quote
    pricingSettings // Needed for base tax rate if no quote
  ]);


  const handleCreateInvoice = async () => {
    if (!newInvoice.customerName || !newInvoice.customerEmail || !newInvoice.propertyType) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      const propertyTypeData = PROPERTY_TYPES.find(p => p.value === newInvoice.propertyType)
      const isTaxFree = propertyTypeData?.taxFree || false

      // Use the calculated values from the form's current state (which incorporates adjustments)
      const finalSubtotal = newInvoice.currentSubtotal;
      const finalTaxAmount = newInvoice.currentTax;
      const finalTotalAmount = newInvoice.currentGrandTotal;

      const invoice = await createInvoice({
        invoice_number: generateInvoiceNumber(),
        customer_name: newInvoice.customerName,
        customer_email: newInvoice.customerEmail,
        customer_phone: newInvoice.customerPhone,
        customer_address: newInvoice.customerAddress,
        property_type: newInvoice.propertyType,
        service_type: newInvoice.serviceType,
        square_footage: newInvoice.squareFootage,
        bedrooms: newInvoice.bedrooms,
        full_bathrooms: newInvoice.fullBathrooms,
        half_bathrooms: newInvoice.halfBathrooms,
        otherRooms: newInvoice.otherRooms,
        additional_services: newInvoice.additionalServices,
        subtotal: finalSubtotal, // Use the adjusted subtotal
        tax_amount: finalTaxAmount, // Use the adjusted tax
        total_amount: finalTotalAmount, // Use the adjusted grand total
        is_tax_free: isTaxFree, // This comes from property type
        notes: newInvoice.notes,
        status: 'draft',
        due_date: newInvoice.dueDate,
        service_date: newInvoice.serviceDate,
        original_quote_id: newInvoice.originalQuoteId, // Save the linked quote ID
        final_adjustment_amount: newInvoice.finalAdjustmentAmount, // Save final adjustment
        lump_sum_discount: newInvoice.lumpSumDiscount, // Save lump sum discount
      })

      setInvoices([invoice, ...invoices])
      setNewInvoice({
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        customerAddress: "",
        propertyType: "",
        serviceType: "Standard Cleaning",
        squareFootage: 1200,
        bedrooms: 1,
        fullBathrooms: 1,
        halfBathrooms: 0,
        otherRooms: 0,
        additionalServices: [],
        notes: "",
        dueDate: "",
        serviceDate: "",
        originalQuoteId: undefined,
        finalAdjustmentAmount: 0,
        lumpSumDiscount: 0,
        currentSubtotal: 0,
        currentTax: 0,
        currentGrandTotal: 0,
      })
      setSelectedQuoteForInvoice(null); // Clear selected quote
      toast.success("Invoice created successfully")
    } catch (error: any) {
      console.error("Failed to create invoice:", error)
      toast.error("Failed to create invoice")
    }
  }

  const handleQuoteSearch = async () => {
    if (!databaseStatus.connected) {
      toast.error("Database not available")
      return
    }
    if (!quoteSearchTerm.trim()) {
      setQuoteSearchResults([]);
      toast.warning("Please enter a search term for quotes.");
      return;
    }

    setLoading(true);
    try {
      // Assuming getQuotes can take a search parameter (e.g., a filter object)
      // We'll need to update getQuotes in lib/database.ts to support this.
      // For now, let's filter the existing 'quotes' state as a placeholder.
      // In a real app, you'd fetch filtered data from the backend.
      const searchLower = quoteSearchTerm.toLowerCase();
      const filtered = quotes.filter(q =>
        q.customer_name.toLowerCase().includes(searchLower) ||
        q.customer_address?.toLowerCase().includes(searchLower) ||
        q.quote_number?.toLowerCase().includes(searchLower)
      );
      setQuoteSearchResults(filtered);
      if (filtered.length === 0) {
        toast.info("No quotes found matching your search.");
      } else {
        toast.success(`Found ${filtered.length} quote(s).`);
      }
    } catch (error: any) {
      console.error("Failed to search quotes:", error);
      toast.error("Failed to search quotes.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectQuoteForInvoice = async (quote: Quote) => {
    // Check if an invoice already exists for this quote
    const existingInvoice = invoices.find(inv => inv.original_quote_id === quote.id);
    if (existingInvoice) {
      toast.error(`This quote (No. ${quote.quote_number}) has already been invoiced. Please delete Invoice No. ${existingInvoice.invoice_number} first if you wish to re-invoice.`);
      return;
    }

    setSelectedQuoteForInvoice(quote);
    setQuoteSearchTerm(''); // Clear search term
    setQuoteSearchResults([]); // Clear search results

    // Populate the newInvoice state with quote data
    setNewInvoice(prev => ({
      ...prev,
      customerName: quote.customer_name || "",
      customerEmail: quote.customer_email || "",
      customerPhone: quote.customer_phone || "",
      customerAddress: quote.customer_address || "",
      propertyType: quote.property_type || "",
      serviceType: quote.service_type || "Standard Cleaning",
      squareFootage: quote.square_footage || 0,
      bedrooms: quote.bedrooms || 0,
      fullBathrooms: quote.full_bathrooms || 0,
      halfBathrooms: quote.half_bathrooms || 0,
      otherRooms: quote.other_rooms || 0,
      additionalServices: quote.additional_services || [],
      notes: quote.notes || "",
      originalQuoteId: quote.id, // Store the quote ID
      // Initialize current totals from quote's total amount
      currentSubtotal: quote.subtotal || 0,
      currentTax: quote.tax_amount || 0,
      currentGrandTotal: quote.total_amount || 0,
      finalAdjustmentAmount: 0, // Reset adjustments when selecting a new quote
      lumpSumDiscount: 0, // Reset discounts when selecting a new quote
    }));
    toast.success(`Invoice populated from Quote #${quote.quote_number}`);
  };


  const handleSendQuoteEmail = (quote: Quote) => {
    const subject = `Quote ${quote.quote_number} - SparkleClean Services`
    const body = `Dear ${quote.customer_name},

Thank you for your interest in SparkleClean services. Please find your quote details below:

Quote Number: ${quote.quote_number}
Service Type: ${quote.service_type}
Property Type: ${PROPERTY_TYPES.find(p => p.value === quote.property_type)?.label}
${quote.square_footage ? `Square Footage: ${quote.square_footage} sqft` : ''}

Service Details:
${quote.bedrooms ? `- Bedrooms: ${quote.bedrooms}` : ''}
${quote.full_bathrooms ? `- Full Bathrooms: ${quote.full_bathrooms}` : ''}
${quote.half_bathrooms ? `- Half Bathrooms: ${quote.half_bathrooms}` : ''}
${quote.other_rooms ? `- Other Rooms: ${quote.other_rooms}` : ''}
${quote.additional_services && quote.additional_services.length > 0 ? `- Additional Services: ${quote.additional_services.join(', ')}` : ''}
${quote.items && quote.items.length > 0 ? `
Itemized Services:
${quote.items.map(item => `- ${item.description} (Qty: ${item.qty}, Unit Price: $${item.unitPrice}, Line Total: $${item.lineTotal})`).join('\n')}
` : ''}

Pricing:
Subtotal: $${quote.subtotal?.toFixed(2)}
${quote.is_tax_free ? 'Tax: $0.00 (Tax Exempt)' : `Tax: $${quote.tax_amount?.toFixed(2)}`}
${quote.discount_amount ? `Discount: -$${quote.discount_amount?.toFixed(2)}${quote.coupon_code && quote.coupon_code !== 'MANUAL' ? ` (${quote.coupon_code})` : ''}` : ''}
Total: $${quote.total_amount?.toFixed(2)}

${quote.notes ? `Notes: ${quote.notes}` : ''}

This quote is valid until: ${quote.valid_until}

To accept this quote or if you have any questions, please contact us.

Best regards,
SparkleClean Team`

    const emailUrl = `mailto:${quote.customer_email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.open(emailUrl)

    // Update quote status to sent
    updateQuote(quote.id, { status: 'sent' }).then(() => {
      setQuotes(quotes.map(q => q.id === quote.id ? { ...q, status: 'sent' } : q))
      toast.success("Quote email opened and status updated to sent")
    })
  }

  const handlePrintQuote = (quote: Quote) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const propertyTypeLabel = PROPERTY_TYPES.find(p => p.value === quote.property_type)?.label || quote.property_type;

    const formattedCreatedAt = new Date(quote.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
    const formattedValidUntil = quote.valid_until ? new Date(quote.valid_until).toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }) : 'N/A';

    const itemizedRows = quote.items && quote.items.length > 0
        ? quote.items.map(item => `
            <tr>
              <td>${item.description}</td>
              <td style="text-align: center;">${item.qty}</td>
              <td style="text-align: right;">$${parseFloat(item.unitPrice).toFixed(2)}</td>
              <td style="text-align: right;">$${parseFloat(item.lineTotal).toFixed(2)}</td>
            </tr>
          `).join('')
        : `<tr><td colspan="4" style="text-align: center; padding: 10px; color: #777;">No itemized details provided.</td></tr>`; // Changed message and color for clarity

    const quoteHtmlContent = `
      <div style="width: 210mm; min-height: 297mm; margin: 0 auto; padding: 20mm; box-sizing: border-box; font-family: 'Inter', sans-serif; color: #333; background: #fff;">
        <style>
          @page { size: A4; margin: 0; }
          body { margin: 0; padding: 0; }
          .container { width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
          .header-section { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
          .company-details { flex: 1; }
          .company-logo-wrapper { display: flex; align-items: center; margin-bottom: 10px; gap: 10px; } /* Added gap */
          .company-logo { width: 40px; height: 40px; background: #0891b2; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 18px; font-weight: bold; } /* Changed border-radius to 50% */
          .company-name { font-size: 20px; font-weight: bold; color: black; margin-bottom: 0px; } /* Changed color to black */
          .company-tagline { font-size: 10px; color: #555; margin-top: 0px; }
          .company-address { font-size: 9px; line-height: 1.3; color: #555; margin-top: 5px;}
          .quote-title-wrapper { text-align: right; margin-top: -10px;}
          .quote-title { font-size: 32px; font-weight: bold; color: #0891b2; text-transform: uppercase; margin-bottom: 5px; }
          .quote-meta { background-color: #e0f2f7; padding: 10px 15px; border-radius: 5px; display: inline-block; text-align: left; }
          .quote-meta div { font-size: 10px; color: #333; margin-bottom: 3px; }
          .quote-meta strong { color: #0891b2; font-weight: bold; }

          .customer-work-details { display: flex; width: 100%; margin-top: 20px; border-bottom: 1px solid #ddd; padding-bottom: 15px; margin-bottom: 15px; }
          .customer-info { flex: 0.6; padding-right: 20px; }
          .work-details { flex: 0.4; border-left: 1px solid #eee; padding-left: 20px; }
          .detail-box-title { font-size: 13px; font-weight: bold; color: #0891b2; margin-bottom: 8px; }
          .detail-row { display: flex; margin-bottom: 3px; }
          .detail-label { font-weight: bold; width: 80px; font-size: 10px; color: #555; flex-shrink: 0; }
          .detail-value { flex: 1; font-size: 10px; word-wrap: break-word; }
          .work-details-text { font-size: 10px; line-height: 1.4; color: #444; background-color: #f8f8f8; padding: 8px; border-radius: 4px; min-height: 60px; border: 1px solid #eee; }

          .itemized-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          .itemized-table th, .itemized-table td { border: 1px solid #eee; padding: 6px 8px; text-align: left; font-size: 10px; }
          .itemized-table th { background-color: #0891b2; color: white; font-weight: bold; }
          .itemized-table tr:nth-child(even) { background-color: #f9f9f9; }

          .summary-section { margin-top: 20px; display: flex; justify-content: flex-end; }
          .summary-table { width: 35%; border-collapse: collapse; }
          .summary-table td { padding: 6px 8px; border: 1px solid #eee; font-size: 11px; }
          .summary-table .label { text-align: left; }
          .summary-table .value { text-align: right; font-weight: bold; }
          .summary-table .total-row { background-color: #0891b2; color: white; font-weight: bold; font-size: 12px; }
          .tax-exempt-text { font-size: 9px; color: #666; display: block; text-align: right; margin-top: 2px; }

          .notes-signature-section { display: flex; justify-content: space-between; margin-top: 30px; }
          .notes-block { flex: 0.6; padding-right: 20px; }
          .signature-block { flex: 0.4; border-left: 1px solid #eee; padding-left: 20px; }
          .block-title { font-size: 13px; font-weight: bold; color: #0891b2; margin-bottom: 8px; }
          .notes-content { font-size: 10px; line-height: 1.4; color: #444; background-color: #f8f8f8; padding: 8px; border-radius: 4px; min-height: 50px; border: 1px solid #eee; }
          .signature-line { border-bottom: 1px solid #333; padding-bottom: 3px; margin-top: 30px; font-size: 10px; font-weight: bold; }
          .signature-label { font-size: 9px; color: #555; margin-top: 3px; }

          .footer-section { text-align: center; margin-top: 40px; font-size: 9px; color: #777; }
          .footer-highlight { color: #0891b2; font-weight: bold; }

          /* Print specific styles */
          @media print {
            html, body {
              width: 210mm;
              height: 297mm;
              margin: 0;
              padding: 0;
              overflow: hidden;
            }
            .container {
              border: none;
              padding: 15mm; /* Adjust padding for print */
            }
          }
        </style>
        <div class="container">
          <div>
            <div class="header-section">
              <div class="company-details">
                <div class="company-logo-wrapper">
                    <div class="company-logo">S</div>
                    <span class="company-name">SparkleClean</span>
                </div>
                <div class="company-tagline">Professional Cleaning Services</div>
                <div class="company-address">
                  10038 Pleasant Pine Ln, Frisco TX 75035<br/>
                  (816) 920-3204 | (347) 722-4020<br/>
                  info@sparklecleantx.com<br/>
                  www.sparklecleantx.com
                </div>
              </div>
              <div class="quote-title-wrapper">
                <div class="quote-title">Cleaning QUOTATION</div>
                <div class="quote-meta">
                  <div><strong>Quote No.:</strong> ${quote.quote_number}</div>
                  <div><strong>Date:</strong> ${formattedCreatedAt}</div>
                  <div><strong>Valid Until:</strong> ${formattedValidUntil}</div>
                </div>
              </div>
            </div>

            <div class="customer-work-details">
              <div class="detail-box-title">Customer Information</div>
              <div class="detail-row"><div class="detail-label">Customer Name:</div><div class="detail-value">${quote.customer_name}</div></div>
              <div class="detail-row"><div class="detail-label">Customer ID:</div><div class="detail-value">${quote.customer_id || 'N/A'}</div></div>
              <div class="detail-row"><div class="detail-label">Email:</div><div class="detail-value">${quote.customer_email}</div></div>
              <div class="detail-row"><div class="detail-label">Phone:</div><div class="detail-value">${quote.customer_phone || 'N/A'}</div></div>
              <div class="detail-row"><div class="detail-label">Address:</div><div class="detail-value">${quote.customer_address || 'N/A'}</div></div>
              <div class="detail-row"><div class="detail-label">Property Type:</div><div class="detail-value">${propertyTypeLabel}</div></div>
            </div>
            <div class="work-details">
              <div class="detail-box-title">Work Details</div>
              <div class="work-details-text">
                ${quote.scope_of_work || `
                  ${quote.square_footage ? `${quote.square_footage.toLocaleString()} sqft area facility. ` : ''}
                  ${quote.bedrooms ? `${quote.bedrooms} bedrooms. ` : ''}
                  ${quote.full_bathrooms ? `${quote.full_bathrooms} full bathrooms. ` : ''}
                  ${quote.half_bathrooms ? `${quote.half_bathrooms} half bathrooms. ` : ''}
                  ${quote.other_rooms ? `${quote.other_rooms} other rooms. ` : ''}
                  ${quote.additional_services && quote.additional_services.length > 0 ? `Additional services: ${quote.additional_services.map(s => ADDITIONAL_SERVICES.find(ad => ad.value === s)?.label || s).join(', ')}.` : ''}
                  Standard cleaning services provided for ${propertyTypeLabel}.
                `}
              </div>
            </div>


            <table class="itemized-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th style="width: 15%; text-align: center;">Qty</th>
                  <th style="width: 20%; text-align: right;">Unit Price</th>
                  <th style="width: 20%; text-align: right;">Line Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemizedRows}
              </tbody>
            </table>

            <div class="summary-section"> {/* Moved this section here */}
              <table class="summary-table">
                <tr>
                  <td class="label">Subtotal</td>
                  <td class="value">$${quote.subtotal?.toFixed(2)}</td>
                </tr>
                ${quote.discount_amount ? `
                <tr>
                  <td class="label">Discount ${quote.coupon_code && quote.coupon_code !== 'MANUAL' ? `(${quote.coupon_code})` : ''}</td>
                  <td class="value">-$${quote.discount_amount?.toFixed(2)}</td>
                </tr>
                ` : ''}
                <tr>
                  <td class="label">Tax</td>
                  <td class="value">
                    $${quote.is_tax_free ? (0).toFixed(2) : quote.tax_amount?.toFixed(2)}
                    ${quote.is_tax_free ? '<span class="tax-exempt-text">(Tax Exempt)</span>' : ''}
                  </td>
                </tr>
                <tr class="total-row">
                  <td class="label">Grand Total</td>
                  <td class="value">$${quote.total_amount?.toFixed(2)}</td>
                </tr>
              </table>
            </div>

            <div class="notes-signature-section">
              <div class="notes-block">
                <div class="block-title">Notes</div>
                <div class="notes-content">
                  ${quote.notes || 'No additional notes provided for this quote.'}
                </div>
              </div>
              <div class="signature-block">
                <div class="block-title">Authorized Signature</div>
                <div class="signature-line">${quote.authorized_signature || ''}</div>
                <div class="signature-label">Signature of Authorized Representative</div>
              </div>
            </div>
          </div>
          <div class="footer-section">
            Thank You!
          </div>
        </div>
      </div>
    `;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Quote ${quote.quote_number}</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
      </head>
      <body>
        ${quoteHtmlContent}
      </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
    toast.success("Quote prepared for printing");
  };

  const handlePrintInvoice = (invoice: Invoice) => {
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    const propertyTypeLabel = PROPERTY_TYPES.find(p => p.value === invoice.property_type)?.label || invoice.property_type

    // Generate the HTML content for the print window using the Invoice's data
    const invoiceHtmlContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 20px; max-width: 800px; margin: 0 auto;">
        <style>
          @page { size: A4; margin: 0; }
          body { margin: 0; padding: 0; overflow: hidden; font-size: 10px;} /* Smaller base font for A4 fit */
          .container-invoice { width: 210mm; min-height: 297mm; margin: 0 auto; padding: 15mm; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; }
          .header-invoice { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #0891b2; } /* Reduced padding/margin */
          .company-info-invoice { flex: 1; }
          .company-logo-wrapper-invoice { display: flex; align-items: center; margin-bottom: 10px; gap: 10px;} /* Added wrapper for invoice logo/name */
          .company-logo-invoice { width: 35px; height: 35px; background: #0891b2; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 16px; font-weight: bold; } /* Smaller logo, round */
          .company-name-invoice { font-size: 24px; font-weight: bold; color: black; margin-bottom: 5px; } /* Smaller font, black, bold */
          .company-tagline-invoice { font-size: 10px; color: #64748b; margin-bottom: 10px; font-style: italic; } /* Smaller font */
          .company-contact-invoice { font-size: 10px; color: #475569; line-height: 1.5; } /* Smaller font, tighter line-height */
          .company-contact-invoice div { margin-bottom: 2px; } /* Tighter spacing */
          .invoice-info-box { text-align: right; flex-shrink: 0; background: #f8fafc; padding: 15px; border-radius: 6px; border-left: 3px solid #0891b2; } /* Smaller padding */
          .invoice-number-invoice { font-size: 20px; font-weight: bold; color: #0891b2; margin-bottom: 5px; } /* Smaller font */
          .invoice-date-invoice { font-size: 12px; color: #64748b; margin-bottom: 8px; } /* Smaller font */
          .invoice-status-invoice { display: inline-block; padding: 4px 10px; background: #dbeafe; color: #1e40af; border-radius: 15px; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; } /* Smaller badge */
          .section-invoice { margin: 20px 0; background: #fff; } /* Reduced margin */
          .section-title-invoice { font-size: 16px; font-weight: bold; color: #1e293b; margin-bottom: 10px; padding-bottom: 5px; border-bottom: 1px solid #e2e8f0; display: flex; align-items: center; } /* Smaller font, thinner border */
          .section-icon-invoice { margin-right: 8px; font-size: 18px; } /* Smaller icon */
          .customer-details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; background: #f8fafc; padding: 15px; border-radius: 6px; border: 1px solid #e2e8f0; } /* Reduced padding/gap */
          .detail-item { margin-bottom: 8px; } /* Tighter spacing */
          .detail-label { font-weight: 600; color: #475569; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px; } /* Smaller font */
          .detail-value { color: #1e293b; font-size: 13px; } /* Smaller font */
          .service-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-top: 10px; } /* Smaller min-width, reduced gap */
          .service-item { background: #f8fafc; padding: 10px; border-radius: 4px; border: 1px solid #e2e8f0; } /* Reduced padding/border-radius */
          .additional-services-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; } /* Reduced gap */
          .service-tag { background: #0891b2; color: white; padding: 3px 8px; border-radius: 12px; font-size: 10px; font-weight: 500; } /* Smaller tag */
          .pricing-section-invoice { background: linear-gradient(135deg, #f8fafc, #e2e8f0); padding: 20px; border-radius: 10px; border: 1px solid #0891b2; margin: 20px 0; } /* Reduced padding/margin/border-radius */
          .pricing-table-invoice { width: 100%; border-collapse: collapse; background: white; border-radius: 6px; overflow: hidden; box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.05); } /* Smaller shadow/border-radius */
          .pricing-table-invoice td { padding: 10px; border-bottom: 1px solid #e2e8f0; font-size: 13px; } /* Reduced padding/font size */
          .pricing-table-invoice tr:last-child td { border-bottom: none; }
          .pricing-table-invoice tr:nth-child(even) { background: #f8fafc; }
          .total-row-invoice { background: #0891b2 !important; color: white !important; font-weight: bold; font-size: 16px; } /* Smaller font */
          .total-row-invoice td { border-bottom: none !important; padding: 15px 10px; } /* Reduced padding */
          .tax-exempt-invoice { color: #059669; font-weight: bold; background: #d1fae5; padding: 1px 6px; border-radius: 3px; font-size: 9px; } /* Smaller badge */
          .notes-section-invoice { background: #fffbeb; border: 1px solid #fbbf24; border-radius: 6px; padding: 15px; margin: 15px 0; } /* Reduced padding/margin/border-radius */
          .footer-invoice { margin-top: 30px; text-align: center; padding-top: 15px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 11px; } /* Reduced margin/padding/font size */
          .footer-highlight-invoice { color: #0891b2; font-weight: 600; }

          @media print {
            html, body {
              width: 210mm;
              height: 297mm;
              margin: 0;
              padding: 0;
              overflow: hidden;
            }
            .container-invoice {
              padding: 10mm; /* Minimal padding for A4 fit */
            }
            .header-invoice, .section-invoice, .pricing-section-invoice, .notes-section-invoice, .footer-invoice {
              page-break-inside: avoid; /* Prevent breaking sections across pages */
            }
            body { font-size: 9px; } /* Even smaller base font for print */
            .company-name-invoice { font-size: 22px; }
            .invoice-number-invoice { font-size: 18px; }
            .section-title-invoice { font-size: 14px; }
            .detail-value { font-size: 12px; }
            .service-tag { font-size: 9px; }
            .pricing-table-invoice td { font-size: 12px; }
            .total-row-invoice { font-size: 15px; }
            .footer-invoice { font-size: 10px; }
          }
        </style>
        <div class="container-invoice">
          <div>
            <div class="header-invoice">
              <div class="company-info-invoice">
                <div class="company-logo-wrapper-invoice">
                  <div class="company-logo-invoice">S</div>
                  <span class="company-name-invoice">SparkleClean</span>
                </div>
                <div class="company-tagline-invoice">Professional Cleaning Excellence</div>
                <div class="company-contact-invoice">
                  <div><strong>📧 Email:</strong> info@sparklecleantx.com</div>
                  <div><strong>📞 Phone:</strong> (281) 925-9873</div>
                  <div><strong>🌐 Website:</strong> www.sparkleclean.com</div>
                  <div><strong>📍 Service Areas:</strong> Houston, Dallas, Austin, San Antonio</div>
                </div>
              </div>

              <div class="invoice-info-box">
                <div class="invoice-number-invoice">Invoice :${invoice.invoice_number}</div>
                <div class="invoice-date-invoice">Date: ${new Date(invoice.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                <div class="invoice-status-invoice">${invoice.status}</div>
              </div>
            </div>

            <div class="section-invoice">
              <div class="section-title-invoice">
                <span class="section-icon-invoice">👤</span>
                Customer Information
              </div>
              <div class="customer-details-grid">
                <div>
                  <div class="detail-item">
                    <div class="detail-label">Customer Name</div>
                    <div class="detail-value">${invoice.customer_name}</div>
                  </div>
                  <div class="detail-item">
                    <div class="detail-label">Email Address</div>
                    <div class="detail-value">${invoice.customer_email}</div>
                  </div>
                </div>
                <div>
                  <div class="detail-item">
                    <div class="detail-label">Phone Number</div>
                    <div class="detail-value">${invoice.customer_phone || 'Not provided'}</div>
                  </div>
                  <div class="detail-item">
                    <div class="detail-label">Service Address</div>
                    <div class="detail-value">${invoice.customer_address || 'Not provided'}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="section-invoice">
              <div class="section-title-invoice">
                <span class="section-icon-invoice">🏠</span>
                Service Details
              </div>
              <div class="service-grid">
                <div class="service-item">
                  <div class="detail-label">Service Type</div>
                  <div class="detail-value">${invoice.service_type}</div>
                </div>
                <div class="service-item">
                  <div class="detail-label">Property Type</div>
                  <div class="detail-value">${propertyTypeLabel}</div>
                </div>
                ${invoice.square_footage ? `
                <div class="service-item">
                  <div class="detail-label">Square Footage</div>
                  <div class="detail-value">${invoice.square_footage.toLocaleString()} sqft</div>
                </div>
                ` : ''}
                ${invoice.bedrooms ? `
                <div class="service-item">
                  <div class="detail-label">Bedrooms</div>
                  <div class="detail-value">${invoice.bedrooms}</div>
                </div>
                ` : ''}
                ${invoice.full_bathrooms ? `
                <div class="service-item">
                  <div class="detail-label">Full Bathrooms</div>
                  <div class="detail-value">${invoice.full_bathrooms}</div>
                </div>
                ` : ''}
                ${invoice.half_bathrooms ? `
                <div class="service-item">
                  <div class="detail-label">Half Bathrooms</div>
                  <div class="detail-value">${invoice.half_bathrooms}</div>
                </div>
                ` : ''}
                ${invoice.other_rooms ? `
                <div class="service-item">
                  <div class="detail-label">Other Rooms</div>
                  <div class="detail-value">${invoice.other_rooms}</div>
                </div>
                ` : ''}
                <div class="service-item">
                  <div class="detail-label">Service Date</div>
                  <div class="detail-value">${invoice.service_date ? new Date(invoice.service_date).toLocaleDateString() : 'N/A'}</div>
                </div>
                <div class="service-item">
                  <div class="detail-label">Due Date</div>
                  <div class="detail-value">${invoice.due_date ? new Date(invoice.due_date).toLocaleDateString() : 'N/A'}</div>
                </div>
              </div>
              ${invoice.additional_services && invoice.additional_services.length > 0 ? `
              <div style="margin-top: 15px;">
                <div class="detail-label">Additional Services</div>
                <div class="additional-services-tags">
                  ${invoice.additional_services.map(service => `<span class="service-tag">${ADDITIONAL_SERVICES.find(s => s.value === service)?.label || service}</span>`).join('')}
                </div>
              </div>
              ` : ''}
            </div>

            <div class="pricing-section-invoice">
              <div class="section-title-invoice" style="border-bottom: none; margin-bottom: 0;">
                <span class="section-icon-invoice">💰</span>
                Pricing Summary
              </div>
              <table class="pricing-table-invoice">
                <tbody>
                  <tr>
                    <td>Subtotal</td>
                    <td style="text-align: right;">$${invoice.subtotal?.toFixed(2)}</td>
                  </tr>
                  ${invoice.final_adjustment_amount && invoice.final_adjustment_amount !== 0 ? `
                  <tr>
                    <td>Adjustment</td>
                    <td style="text-align: right;">${invoice.final_adjustment_amount > 0 ? '+' : ''}$${invoice.final_adjustment_amount?.toFixed(2)}</td>
                  </tr>
                  ` : ''}
                  ${invoice.lump_sum_discount && invoice.lump_sum_discount !== 0 ? `
                  <tr>
                    <td>Lump Sum Discount</td>
                    <td style="text-align: right;">-$${invoice.lump_sum_discount?.toFixed(2)}</td>
                  </tr>
                  ` : ''}
                  <tr>
                    <td>Tax Amount</td>
                    <td style="text-align: right;">
                      $${invoice.tax_amount?.toFixed(2)}
                      ${invoice.is_tax_free ? '<span class="tax-exempt-invoice">Tax Exempt</span>' : ''}
                    </td>
                  </tr>
                  <tr class="total-row-invoice">
                    <td>Grand Total</td>
                    <td style="text-align: right;">$${invoice.total_amount?.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            ${invoice.notes ? `
            <div class="notes-section-invoice">
              <div class="section-title-invoice" style="border-bottom: none; margin-bottom: 5px;">
                <span class="section-icon-invoice">📝</span>
                Notes
              </div>
              <p style="font-size: 11px; line-height: 1.4;">${invoice.notes}</p>
            </div>
            ` : ''}
          </div>

          <div class="footer-invoice">
            Thank you for choosing <span class="footer-highlight-invoice">SparkleClean</span>. We look forward to serving you!
          </div>
        </div>
      </div>
    `;
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice ${invoice.invoice_number}</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
      </head>
      <body>
        ${invoiceHtmlContent}
      </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
    toast.success("Invoice prepared for printing");
  };

  const fetchAllData = async () => {
    setLoading(true)
    try {
      const [
        cleanersData,
        managersData,
        promotionsData,
        bookingsData,
        quotesData,
        invoicesData,
        pricingSettingsData,
        notificationSettingsData,
      ] = await Promise.all([
        getCleaners(),
        getManagers(),
        getPromotions(),
        getBookings(),
        getQuotes(),
        getInvoices(),
        getPricingSettings(),
        getNotificationSettings(),
      ])

      setCleaners(cleanersData)
      setManagers(managersData)
      setPromotions(promotionsData)
      setBookings(bookingsData)
      setQuotes(quotesData)
      setInvoices(invoicesData)
      setPricingSettings(pricingSettingsData)
      setNotificationSettings(notificationSettingsData)
      toast.success("All data refreshed!")
    } catch (error: any) {
      console.error("Failed to fetch all data:", error)
      toast.error("Failed to fetch all data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const checkDbConfig = async () => {
      const configured = await isSupabaseConfigured()
      setDatabaseStatus((prev) => ({ ...prev, configured }))
      if (configured) {
        try {
          await initializeDatabase()
          setDatabaseStatus((prev) => ({ ...prev, connected: true }))
          fetchAllData()
        } catch (error: any) {
          setDatabaseStatus((prev) => ({
            ...prev,
            connected: false,
            error: error.message,
          }))
          toast.error(`Database connection error: ${error.message}`)
        }
      } else {
        toast.warning("Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.")
      }
    }
    checkDbConfig()
  }, [])

  const handleLogin = (e: React.FormEvent) => { // Added event parameter and type
    e.preventDefault(); // Prevent default form submission
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      toast.success("Logged in successfully!")
    } else {
      toast.error("Incorrect password.")
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <form onSubmit={handleLogin} className="w-full max-w-md"> {/* Wrapped in form and added onSubmit */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Admin Login</CardTitle>
              <CardDescription>Enter password to access the admin panel.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full"> {/* Removed onClick here as form onSubmit handles it */}
                Login
              </Button>
            </CardContent>
          </Card>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 dark:bg-gray-950 p-4 sm:p-8">
      <Card className="w-full max-w-6xl shadow-xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-3xl font-bold">SparkleClean Admin Dashboard</CardTitle>
          <div className="flex items-center space-x-2">
            <Badge variant={databaseStatus.connected ? "default" : "destructive"}>
              Database: {databaseStatus.connected ? "Connected" : "Disconnected"}
            </Badge>
            <Button variant="outline" size="sm" onClick={fetchAllData} disabled={loading}>
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span className="sr-only">Refresh Data</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {databaseStatus.error && (
            <Alert variant="destructive" className="mb-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{databaseStatus.error}</AlertDescription>
            </Alert>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mt-4">
            <TabsList className="grid w-full grid-cols-8"> {/* Adjusted grid-cols to fit new tab */}
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="cleaners">Cleaners</TabsTrigger>
              <TabsTrigger value="managers">Managers</TabsTrigger>
              <TabsTrigger value="promotions">Promotions</TabsTrigger>
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="quotes">Quotes</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="p-4">
              <Card>
                <CardHeader>
                  <CardTitle>Overview</CardTitle>
                  <CardDescription>Summary of key metrics.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="p-4">
                      <h3 className="text-lg font-semibold">Total Bookings</h3>
                      <p className="text-2xl font-bold">{bookings.length}</p>
                    </Card>
                    <Card className="p-4">
                      <h3 className="text-lg font-semibold">Active Cleaners</h3>
                      <p className="text-2xl font-bold">{cleaners.length}</p>
                    </Card>
                    <Card className="p-4">
                      <h3 className="text-lg font-semibold">Pending Quotes</h3>
                      <p className="text-2xl font-bold">{quotes.filter(q => q.status === 'draft').length}</p>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Cleaners Tab */}
            <TabsContent value="cleaners" className="p-4">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Cleaners</CardTitle>
                  <CardDescription>Add, edit, or remove cleaning staff.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {/* Add Cleaner Form */}
                    <Card className="p-4 bg-gray-50 dark:bg-gray-800">
                      <CardTitle className="text-xl mb-4">Add New Cleaner</CardTitle>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="cleaner-name">Name</Label>
                          <Input
                            id="cleaner-name"
                            value={newCleaner.name}
                            onChange={(e) => setNewCleaner({ ...newCleaner, name: e.target.value })}
                            placeholder="Cleaner Name"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="cleaner-email">Email</Label>
                          <Input
                            id="cleaner-email"
                            type="email"
                            value={newCleaner.email}
                            onChange={(e) => setNewCleaner({ ...newCleaner, email: e.target.value })}
                            placeholder="cleaner@example.com"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="cleaner-phone">Phone</Label>
                          <Input
                            id="cleaner-phone"
                            type="tel"
                            value={newCleaner.phone}
                            onChange={(e) => setNewCleaner({ ...newCleaner, phone: e.target.value })}
                            placeholder="(123) 456-7890"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="cleaner-zip_codes">Service Zip Codes (comma-separated)</Label>
                          <Input
                            id="cleaner-zip_codes"
                            value={newCleaner.zip_codes}
                            onChange={(e) => setNewCleaner({ ...newCleaner, zip_codes: e.target.value })}
                            placeholder="77001, 77002"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="cleaner-manager_id">Assigned Manager</Label>
                          <Select
                            value={newCleaner.manager_id}
                            onValueChange={(value) => setNewCleaner({ ...newCleaner, manager_id: value })}
                          >
                            <SelectTrigger id="cleaner-manager_id">
                              <SelectValue placeholder="Select Manager" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">Unassigned</SelectItem>
                              {managers.map((manager) => (
                                <SelectItem key={manager.id} value={manager.id}>
                                  {manager.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-end">
                          <Button
                            onClick={async () => {
                              if (!databaseStatus.connected) {
                                toast.error("Database not available")
                                return
                              }
                              // Parse zip_codes into an array
                              const parsedZipCodes = newCleaner.zip_codes
                                .split(',')
                                .map(zip => zip.trim())
                                .filter(zip => zip.length > 0);

                              console.log("Attempting to add cleaner with data:", { ...newCleaner, zip_codes: parsedZipCodes }); // Log for debugging
                              try {
                                const cleaner = await createCleaner({ ...newCleaner, zip_codes: parsedZipCodes })
                                setCleaners([...cleaners, cleaner])
                                setNewCleaner({
                                  name: "",
                                  email: "",
                                  phone: "",
                                  zip_codes: "", // Changed to snake_case
                                  manager_id: "none", // Changed to snake_case
                                })
                                toast.success("Cleaner added successfully!")
                              } catch (error: any) {
                                console.error("Error adding cleaner:", error) // Log specific error
                                toast.error("Failed to add cleaner")
                              }
                            }}
                          >
                            <Plus className="h-4 w-4 mr-2" /> Add Cleaner
                          </Button>
                        </div>
                      </div>
                    </Card>

                    <Separator className="my-4" />

                    {/* Cleaners List */}
                    <h3 className="text-xl font-semibold mb-3">Current Cleaners</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {cleaners.map((cleaner) => (
                        <Card key={cleaner.id} className="p-4">
                          <CardTitle className="text-lg flex justify-between items-center">
                            {cleaner.name}
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={async () => {
                                if (!databaseStatus.connected) {
                                  toast.error("Database not available")
                                  return
                                }
                                // Using a custom modal/dialog for confirmation instead of window.confirm
                                const confirmed = await new Promise<boolean>((resolve) => {
                                  toast(`Are you sure you want to delete ${cleaner.name}? This action cannot be undone.`, {
                                    action: {
                                      label: "Yes, delete",
                                      onClick: () => { resolve(true) }, // Explicit resolve
                                    },
                                    cancel: {
                                      label: "No, keep",
                                      onClick: () => { resolve(false) }, // Explicit resolve
                                    },
                                    duration: Infinity, // Keep toast open until user clicks
                                  });
                                });

                                if (!confirmed) {
                                  return;
                                }

                                try {
                                  await deleteCleaner(cleaner.id)
                                  setCleaners(cleaners.filter((c) => c.id !== cleaner.id))
                                  toast.success("Cleaner deleted successfully!")
                                } catch (error: any) {
                                  console.error("Failed to delete cleaner:", error)
                                  toast.error("Failed to delete cleaner")
                                }
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </CardTitle>
                          <CardDescription className="mt-1">{cleaner.email}</CardDescription>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Phone: {cleaner.phone}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Zip Codes: {Array.isArray(cleaner.zip_codes) ? cleaner.zip_codes.join(", ") : cleaner.zip_codes || "N/A"}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Manager: {managers.find((m) => m.id === cleaner.manager_id)?.name || "Unassigned"}
                          </p>
                          {/* Add an edit button/modal here for updating cleaner details */}
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Managers Tab */}
            <TabsContent value="managers" className="p-4">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Managers</CardTitle>
                  <CardDescription>Add, edit, or remove managers.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {/* Add Manager Form */}
                    <Card className="p-4 bg-gray-50 dark:bg-gray-800">
                      <CardTitle className="text-xl mb-4">Add New Manager</CardTitle>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="manager-name">Name</Label>
                          <Input
                            id="manager-name"
                            value={newManager.name}
                            onChange={(e) => setNewManager({ ...newManager, name: e.target.value })}
                            placeholder="Manager Name"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="manager-email">Email</Label>
                          <Input
                            id="manager-email"
                            type="email"
                            value={newManager.email}
                            onChange={(e) => setNewManager({ ...newManager, email: e.target.value })}
                            placeholder="manager@example.com"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="manager-phone">Phone</Label>
                          <Input
                            id="manager-phone"
                            type="tel"
                            value={newManager.phone}
                            onChange={(e) => setNewManager({ ...newManager, phone: e.target.value })}
                            placeholder="(123) 456-7890"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="manager-service-area">Service Area</Label>
                          <Select
                            value={newManager.service_area}
                            onValueChange={(value) => setNewManager({ ...newManager, service_area: value })}
                          >
                            <SelectTrigger id="manager-service-area">
                              <SelectValue placeholder="Select Service Area" />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(SERVICE_AREAS).map(([key, area]) => (
                                <SelectItem key={key} value={key}>
                                  {area.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="manager-zip_codes">Managed Zip Codes (comma-separated)</Label>
                          <Input
                            id="manager-zip_codes"
                            value={newManager.zip_codes}
                            onChange={(e) => setNewManager({ ...newManager, zip_codes: e.target.value })}
                            placeholder="77001, 77002"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="manager-commission_rate">Commission Rate (%)</Label>
                          <Input
                            id="manager-commission_rate"
                            type="number"
                            value={newManager.commission_rate}
                            onChange={(e) => setNewManager({ ...newManager, commission_rate: parseFloat(e.target.value) })}
                            min="0"
                            max="100"
                          />
                        </div>
                        <div className="flex items-end">
                          <Button
                            onClick={async () => {
                              if (!databaseStatus.connected) {
                                toast.error("Database not available")
                                return
                              }
                              // Parse zip_codes into an array
                              const parsedZipCodes = newManager.zip_codes
                                .split(',')
                                .map(zip => zip.trim())
                                .filter(zip => zip.length > 0);

                              console.log("Attempting to add manager with data:", { ...newManager, zip_codes: parsedZipCodes }); // Log for debugging
                              try {
                                const manager = await createManager({ ...newManager, zip_codes: parsedZipCodes })
                                setManagers([...managers, manager])
                                setNewManager({
                                  name: "",
                                  email: "",
                                  phone: "",
                                  service_area: "", // Changed to snake_case
                                  zip_codes: "", // Changed to snake_case
                                  commission_rate: 15, // Changed to snake_case
                                })
                                toast.success("Manager added successfully!")
                              } catch (error: any) {
                                console.error("Error adding manager:", error) // Log specific error
                                toast.error("Failed to add manager")
                              }
                            }}
                          >
                            <Plus className="h-4 w-4 mr-2" /> Add Manager
                          </Button>
                        </div>
                      </div>
                    </Card>

                    <Separator className="my-4" />

                    {/* Managers List */}
                    <h3 className="text-xl font-semibold mb-3">Current Managers</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {managers.map((manager) => (
                        <Card key={manager.id} className="p-4">
                          <CardTitle className="text-lg flex justify-between items-center">
                            {manager.name}
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={async () => {
                                if (!databaseStatus.connected) {
                                  toast.error("Database not available")
                                  return
                                }
                                // Using a custom modal/dialog for confirmation instead of window.confirm
                                const confirmed = await new Promise<boolean>((resolve) => {
                                  toast(`Are you sure you want to delete ${manager.name}? This action cannot be undone.`, {
                                    action: {
                                      label: "Yes, delete",
                                      onClick: () => { resolve(true) }, // Explicit resolve
                                    },
                                    cancel: {
                                      label: "No, keep",
                                      onClick: () => { resolve(false) }, // Explicit resolve
                                    },
                                    duration: Infinity, // Keep toast open until user clicks
                                  });
                                });

                                if (!confirmed) {
                                  return;
                                }

                                try {
                                  await deleteManager(manager.id)
                                  setManagers(managers.filter((m) => m.id !== manager.id))
                                  toast.success("Manager deleted successfully!")
                                } catch (error: any) {
                                  console.error("Failed to delete manager:", error)
                                  toast.error("Failed to delete manager")
                                }
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </CardTitle>
                          <CardDescription className="mt-1">{manager.email}</CardDescription>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Phone: {manager.phone}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Service Area: {SERVICE_AREAS[manager.service_area as keyof typeof SERVICE_AREAS]?.name || "N/A"}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Commission: {manager.commission_rate}%
                          </p>
                          {/* Add an edit button/modal here for updating manager details */}
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Promotions Tab */}
            <TabsContent value="promotions" className="p-4">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Promotions</CardTitle>
                  <CardDescription>Create and manage discount codes.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {/* Add Promotion Form */}
                    <Card className="p-4 bg-gray-50 dark:bg-gray-800">
                      <CardTitle className="text-xl mb-4">Add New Promotion</CardTitle>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="promo-code">Code</Label>
                          <Input
                            id="promo-code"
                            value={newPromotion.code}
                            onChange={(e) => setNewPromotion({ ...newPromotion, code: e.target.value })}
                            placeholder="SUMMER20"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="promo-description">Description</Label>
                          <Input
                            id="promo-description"
                            value={newPromotion.description}
                            onChange={(e) => setNewPromotion({ ...newPromotion, description: e.target.value })}
                            placeholder="20% off all summer bookings"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="promo-discount-type">Discount Type</Label>
                          <Select
                            value={newPromotion.discountType}
                            onValueChange={(value) => setNewPromotion({ ...newPromotion, discountType: value as "percentage" | "fixed" })}
                          >
                            <SelectTrigger id="promo-discount-type">
                              <SelectValue placeholder="Select Type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="percentage">Percentage</SelectItem>
                              <SelectItem value="fixed">Fixed Amount</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="promo-discount-value">Discount Value</Label>
                          <Input
                            id="promo-discount-value"
                            type="number"
                            value={newPromotion.discountValue}
                            onChange={(e) => setNewPromotion({ ...newPromotion, discountValue: parseFloat(e.target.value) })}
                            min="0"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="promo-min-order">Min Order Amount</Label>
                          <Input
                            id="promo-min-order"
                            type="number"
                            value={newPromotion.minOrderAmount}
                            onChange={(e) => setNewPromotion({ ...newPromotion, minOrderAmount: parseFloat(e.target.value) })}
                            min="0"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="promo-max-uses">Max Uses</Label>
                          <Input
                            id="promo-max-uses"
                            type="number"
                            value={newPromotion.maxUses}
                            onChange={(e) => setNewPromotion({ ...newPromotion, maxUses: parseInt(e.target.value) })}
                            min="1"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="promo-valid-from">Valid From</Label>
                          <Input
                            id="promo-valid-from"
                            type="date"
                            value={newPromotion.validFrom}
                            onChange={(e) => setNewPromotion({ ...newPromotion, validFrom: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="promo-valid-to">Valid To</Label>
                          <Input
                            id="promo-valid-to"
                            type="date"
                            value={newPromotion.validTo}
                            onChange={(e) => setNewPromotion({ ...newPromotion, validTo: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="promo-service-area">Service Area</Label>
                          <Select
                            value={newPromotion.serviceArea}
                            onValueChange={(value) => setNewPromotion({ ...newPromotion, serviceArea: value })}
                          >
                            <SelectTrigger id="promo-service-area">
                              <SelectValue placeholder="Select Service Area" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Areas</SelectItem>
                              {Object.entries(SERVICE_AREAS).map(([key, area]) => (
                                <SelectItem key={key} value={key}>
                                  {area.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-end">
                          <Button
                            onClick={async () => {
                              if (!databaseStatus.connected) {
                                toast.error("Database not available")
                                return
                              }
                              console.log("Attempting to add promotion with data:", newPromotion); // Log for debugging
                              try {
                                const promotion = await createPromotion(newPromotion)
                                setPromotions([...promotions, promotion])
                                setNewPromotion({
                                  code: "",
                                  description: "",
                                  discountType: "percentage",
                                  discountValue: 0,
                                  minOrderAmount: 0,
                                  maxUses: 100,
                                  validFrom: "",
                                  validTo: "",
                                  serviceArea: "all",
                                })
                                toast.success("Promotion added successfully!")
                              } catch (error: any) {
                                console.error("Error adding promotion:", error) // Log specific error
                                toast.error("Failed to add promotion")
                              }
                            }}
                          >
                            <Plus className="h-4 w-4 mr-2" /> Add Promotion
                          </Button>
                        </div>
                      </div>
                    </Card>

                    <Separator className="my-4" />

                    {/* Promotions List */}
                    <h3 className="text-xl font-semibold mb-3">Current Promotions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {promotions.map((promo) => (
                        <Card key={promo.id} className="p-4">
                          <CardTitle className="text-lg flex justify-between items-center">
                            {promo.code}
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={async () => {
                                if (!databaseStatus.connected) {
                                  toast.error("Database not available")
                                  return
                                }
                                // Using a custom modal/dialog for confirmation instead of window.confirm
                                const confirmed = await new Promise<boolean>((resolve) => {
                                  toast(`Are you sure you want to delete ${promo.code}? This action cannot be undone.`, {
                                    action: {
                                      label: "Yes, delete",
                                      onClick: () => { resolve(true) }, // Explicit resolve
                                    },
                                    cancel: {
                                      label: "No, keep",
                                      onClick: () => { resolve(false) }, // Explicit resolve
                                    },
                                    duration: Infinity, // Keep toast open until user clicks
                                  });
                                });

                                if (!confirmed) {
                                  return;
                                }

                                try {
                                  await deletePromotion(promo.id)
                                  setPromotions(promotions.filter((p) => p.id !== promo.id))
                                  toast.success("Promotion deleted successfully!")
                                } catch (error: any) {
                                  console.error("Failed to delete promotion:", error)
                                  toast.error("Failed to delete promotion")
                                }
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </CardTitle>
                          <CardDescription className="mt-1">{promo.description}</CardDescription>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                            Discount: {promo.discount_value}
                            {promo.discount_type === "percentage" ? "%" : "$"}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Valid: {promo.valid_from} to {promo.valid_to}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Uses Left: {promo.max_uses - (promo.current_uses || 0)}
                          </p>
                          {/* Add an edit button/modal here for updating promotion details */}
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Bookings Tab */}
            <TabsContent value="bookings" className="p-4">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Bookings</CardTitle>
                  <CardDescription>View, assign, and update cleaning appointments.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="grid gap-2 flex-1 min-w-[150px]">
                      <Label htmlFor="status-filter">Filter by Status</Label>
                      <Select value={bookingStatusFilter} onValueChange={setBookingStatusFilter}>
                        <SelectTrigger id="status-filter">
                          <SelectValue placeholder="All Statuses" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Statuses</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="confirmed">Confirmed</SelectItem>
                          <SelectItem value="assigned">Assigned</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2 flex-1 min-w-[150px]">
                      <Label htmlFor="location-filter">Filter by Location</Label>
                      <Select value={locationFilter} onValueChange={setLocationFilter}>
                        <SelectTrigger id="location-filter">
                          <SelectValue placeholder="All Locations" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Locations</SelectItem>
                          {Object.entries(SERVICE_AREAS).map(([key, area]) => (
                            <SelectItem key={key} value={key}>
                              {area.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2 flex-1 min-w-[150px]">
                      <Label htmlFor="manager-filter">Filter by Manager</Label>
                      <Select value={managerFilter} onValueChange={setManagerFilter}>
                        <SelectTrigger id="manager-filter">
                          <SelectValue placeholder="All Managers" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Managers</SelectItem>
                          <SelectItem value="unassigned">Unassigned</SelectItem>
                          {managers.map((manager) => (
                                <SelectItem key={manager.id} value={manager.id}>
                                  {manager.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid gap-4">
                        {filteredBookings.length === 0 ? (
                          <p className="text-center text-gray-500">No bookings found for the selected filters.</p>
                        ) : (
                          filteredBookings.map((booking) => (
                            <Card key={booking.id} className="p-4">
                              <CardTitle className="text-lg flex justify-between items-center">
                                {booking.customer_name} - {booking.service_type}
                                <Badge variant={
                                  booking.status === 'completed' ? 'success' :
                                  booking.status === 'cancelled' ? 'destructive' :
                                  booking.status === 'confirmed' || booking.status === 'assigned' ? 'default' : 'secondary'
                                }>
                                  {booking.status}
                                </Badge>
                              </CardTitle>
                              <CardDescription className="mt-1">
                                {booking.scheduled_date} at {booking.scheduled_time}
                              </CardDescription>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                                {booking.property_type}, {booking.square_footage} sqft
                              </p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                Address: {booking.address}, {booking.zip_code}
                              </p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                Assigned Cleaner:{" "}
                                {cleaners.find((c) => c.id === booking.assigned_cleaner)?.name || "Unassigned"}
                              </p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                Assigned Manager:{" "}
                                {managers.find((m) => m.id === booking.assigned_manager)?.name || "Unassigned"}
                              </p>

                              <div className="flex flex-wrap gap-2 mt-4">
                                <Button size="sm" onClick={() => handleContactCustomer(booking)}>
                                  <Users className="h-4 w-4 mr-2" /> Contact Customer
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => openRescheduleModal(booking)}>
                                  <Calendar className="h-4 w-4 mr-2" /> Reschedule
                                </Button>
                                <Select
                                  value={booking.assigned_cleaner || "none"}
                                  onValueChange={(value) => handleAssignCleaner(booking.id, value === "none" ? "" : value)}
                                >
                                  <SelectTrigger className="w-[180px] h-9">
                                    <SelectValue placeholder="Assign Cleaner" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="none">Unassign Cleaner</SelectItem>
                                    {cleaners.map((cleaner) => (
                                      <SelectItem key={cleaner.id} value={cleaner.id}>
                                        {cleaner.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <Select
                                  value={booking.assigned_manager || "none"}
                                  onValueChange={(value) => handleAssignManager(booking.id, value === "none" ? "" : value)}
                                >
                                  <SelectTrigger className="w-[180px] h-9">
                                    <SelectValue placeholder="Assign Manager" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="none">Unassign Manager</SelectItem>
                                    {managers.map((manager) => (
                                      <SelectItem key={manager.id} value={manager.id}>
                                        {manager.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <Button size="sm" variant="secondary" onClick={() => handleUpdateBookingStatus(booking.id, 'completed')}>
                                    <CheckCircle className="h-4 w-4 mr-2" /> Mark as Completed
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => handleCancelBooking(booking.id)}>
                                  <Trash2 className="h-4 w-4 mr-2" /> Cancel Booking
                                </Button>
                              </div>
                            </Card>
                          ))
                        )}
                      </div>

                      {/* Reschedule Modal (simplified, you'd use a proper modal component) */}
                      {showRescheduleModal && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                          <Card className="w-full max-w-md p-6">
                            <CardTitle className="mb-4">Reschedule Booking</CardTitle>
                            <div className="grid gap-4">
                              <Label htmlFor="reschedule-date">New Date</Label>
                              <Input
                                id="reschedule-date"
                                type="date"
                                value={rescheduleData.scheduledDate}
                                onChange={(e) =>
                                  setRescheduleData({ ...rescheduleData, scheduledDate: e.target.value })
                                }
                              />
                              <Label htmlFor="reschedule-time">New Time</Label>
                              <Input
                                id="reschedule-time"
                                type="time"
                                value={rescheduleData.scheduledTime}
                                onChange={(e) =>
                                  setRescheduleData({ ...rescheduleData, scheduledTime: e.target.value })
                                }
                              />
                              <div className="flex justify-end gap-2">
                                <Button variant="outline" onClick={() => setShowRescheduleModal(false)}>
                                  Cancel
                                </Button>
                                <Button
                                  onClick={() =>
                                    rescheduleBookingId &&
                                    handleRescheduleBooking(
                                      rescheduleBookingId,
                                      rescheduleData.scheduledDate,
                                      rescheduleData.scheduledTime,
                                    )
                                  }
                                >
                                  Confirm Reschedule
                                </Button>
                              </div>
                            </div>
                          </Card>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Quotes Tab */}
                <TabsContent value="quotes" className="p-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Manage Quotes</CardTitle>
                      <CardDescription>Create, view, and manage customer quotes.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6">
                        {/* Create New Quote Section */}
                        <Card className="p-6 bg-gray-50 dark:bg-gray-800">
                          <CardTitle className="text-xl mb-4">Create New Quote</CardTitle>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-customer-name">Customer Name</Label>
                              <Input
                                id="new-quote-customer-name"
                                value={newQuote.customerName}
                                onChange={(e) => setNewQuote({ ...newQuote, customerName: e.target.value })}
                                placeholder="Customer Name"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-customer-email">Customer Email</Label>
                              <Input
                                id="new-quote-customer-email"
                                type="email"
                                value={newQuote.customerEmail}
                                onChange={(e) => setNewQuote({ ...newQuote, customerEmail: e.target.value })}
                                placeholder="customer@example.com"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-customer-phone">Customer Phone</Label>
                              <Input
                                id="new-quote-customer-phone"
                                type="tel"
                                value={newQuote.customerPhone}
                                onChange={(e) => setNewQuote({ ...newQuote, customerPhone: e.target.value })}
                                placeholder="(123) 456-7890"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-customer-address">Customer Address</Label>
                              <Textarea
                                id="new-quote-customer-address"
                                value={newQuote.customerAddress}
                                onChange={(e) => setNewQuote({ ...newQuote, customerAddress: e.target.value })}
                                placeholder="123 Main St, City, State, Zip"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-property-type">Property Type</Label>
                              <Select
                                value={newQuote.propertyType}
                                onValueChange={(value) => setNewQuote({ ...newQuote, propertyType: value })}
                              >
                                <SelectTrigger id="new-quote-property-type">
                                  <SelectValue placeholder="Select Property Type" />
                                </SelectTrigger>
                                <SelectContent>
                                  {PROPERTY_TYPES.map((type) => (
                                    <SelectItem key={type.value} value={type.value}>
                                      {type.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-service-type">Service Type</Label>
                              <Input
                                id="new-quote-service-type"
                                value={newQuote.serviceType}
                                onChange={(e) => setNewQuote({ ...newQuote, serviceType: e.target.value })}
                                placeholder="Standard Cleaning"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-square-footage">Square Footage</Label>
                              <Input
                                id="new-quote-square-footage"
                                type="number"
                                value={newQuote.squareFootage}
                                onChange={(e) => setNewQuote({ ...newQuote, squareFootage: parseInt(e.target.value) })}
                                min="0"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-bedrooms">Bedrooms</Label>
                              <Input
                                id="new-quote-bedrooms"
                                type="number"
                                value={newQuote.bedrooms}
                                onChange={(e) => setNewQuote({ ...newQuote, bedrooms: parseInt(e.target.value) })}
                                min="0"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-full-bathrooms">Full Bathrooms</Label>
                              <Input
                                id="new-quote-full-bathrooms"
                                type="number"
                                value={newQuote.fullBathrooms}
                                onChange={(e) => setNewQuote({ ...newQuote, fullBathrooms: parseInt(e.target.value) })}
                                min="0"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-half-bathrooms">Half Bathrooms</Label>
                              <Input
                                id="new-quote-half-bathrooms"
                                type="number"
                                value={newQuote.halfBathrooms}
                                onChange={(e) => setNewQuote({ ...newQuote, halfBathrooms: parseInt(e.target.value) })}
                                min="0"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-other-rooms">Other Rooms</Label>
                              <Input
                                id="new-quote-other-rooms"
                                type="number"
                                value={newQuote.otherRooms}
                                onChange={(e) => setNewQuote({ ...newQuote, otherRooms: parseInt(e.target.value) })}
                                min="0"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-valid-until">Valid Until</Label>
                              <Input
                                id="new-quote-valid-until"
                                type="date"
                                value={newQuote.validUntil}
                                onChange={(e) => setNewQuote({ ...newQuote, validUntil: e.target.value })}
                              />
                            </div>
                            <div className="grid gap-2 md:col-span-2">
                              <Label>Additional Services</Label>
                              <div className="flex flex-wrap gap-2">
                                {ADDITIONAL_SERVICES.map((service) => (
                                  <Button
                                    key={service.value}
                                    variant={newQuote.additionalServices.includes(service.value) ? "default" : "outline"}
                                    onClick={() =>
                                      setNewQuote((prev) => ({
                                        ...prev,
                                        additionalServices: prev.additionalServices.includes(service.value)
                                          ? prev.additionalServices.filter((s) => s !== service.value)
                                          : [...prev.additionalServices, service.value],
                                      }))
                                    }
                                  >
                                    {service.label}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            <div className="grid gap-2 md:col-span-2">
                              <Label htmlFor="new-quote-scope-of-work">Scope of Work</Label>
                              <Textarea
                                id="new-quote-scope-of-work"
                                value={newQuote.scopeOfWork}
                                onChange={(e) => setNewQuote({ ...newQuote, scopeOfWork: e.target.value })}
                                placeholder="Detailed description of work to be performed..."
                              />
                            </div>

                            {/* Itemized List for New Quote */}
                            <div className="md:col-span-2">
                              <h4 className="text-lg font-semibold mb-2">Itemized Details</h4>
                              <div className="overflow-x-auto">
                                <table className="min-w-full bg-white border border-gray-300 rounded-lg">
                                  <thead>
                                    <tr className="bg-gray-100">
                                      <th className="py-2 px-4 text-left">Description</th>
                                      <th className="py-2 px-4 text-left w-20">Qty</th>
                                      <th className="py-2 px-4 text-left w-28">Unit Price</th>
                                      <th className="py-2 px-4 text-left w-28">Line Total</th>
                                      <th className="py-2 px-4 text-left w-16"></th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {newQuote.items.map((item, index) => (
                                      <tr key={index}>
                                        <td className="py-2 px-4 border-b border-gray-200">
                                          <Input
                                            type="text"
                                            name="description"
                                            value={item.description}
                                            onChange={(e) => handleNewQuoteItemChange(index, e)}
                                            placeholder="Item Description"
                                          />
                                        </td>
                                        <td className="py-2 px-4 border-b border-gray-200">
                                          <Input
                                            type="number"
                                            name="qty"
                                            value={item.qty}
                                            onChange={(e) => handleNewQuoteItemChange(index, e)}
                                            min="0"
                                          />
                                        </td>
                                        <td className="py-2 px-4 border-b border-gray-200">
                                          <Input
                                            type="number"
                                            name="unitPrice"
                                            value={item.unitPrice}
                                            onChange={(e) => handleNewQuoteItemChange(index, e)}
                                            step="0.01"
                                            min="0"
                                          />
                                        </td>
                                        <td className="py-2 px-4 border-b border-gray-200">
                                          <Input
                                            type="number"
                                            name="lineTotal"
                                            value={item.lineTotal}
                                            onChange={(e) => handleNewQuoteItemChange(index, e)}
                                            step="0.01"
                                            min="0"
                                          />
                                        </td>
                                        <td className="py-2 px-4 border-b border-gray-200">
                                          <Button variant="ghost" size="sm" onClick={() => removeNewQuoteItemRow(index)}>
                                            <Minus className="h-4 w-4 text-red-500" />
                                          </Button>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                              <Button type="button" onClick={addNewQuoteItemRow} className="mt-2">
                                <Plus className="h-4 w-4 mr-2" /> Add Item Row
                              </Button>
                            </div>

                            {/* Coupon Code Input */}
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-discount-code">Coupon Code (for existing promotions)</Label>
                              <Input
                                id="new-quote-discount-code"
                                value={newQuote.discountCode}
                                onChange={(e) => setNewQuote({ ...newQuote, discountCode: e.target.value, manualDiscountType: "none", manualDiscountValue: 0 })} // Clear manual if coupon entered
                                placeholder="Enter existing coupon code"
                              />
                            </div>

                            {/* Manual Discount Type */}
                            <div className="grid gap-2">
                              <Label htmlFor="new-quote-manual-discount-type">Manual Discount Type</Label>
                              <Select
                                value={newQuote.manualDiscountType}
                                onValueChange={(value: "percentage" | "fixed" | "none") => setNewQuote({ ...newQuote, manualDiscountType: value, discountCode: value !== "none" ? "" : newQuote.discountCode, manualDiscountValue: value === "none" ? 0 : newQuote.manualDiscountValue })} // Clear coupon code if manual type selected
                              >
                                <SelectTrigger id="new-quote-manual-discount-type">
                                  <SelectValue placeholder="Select Discount Type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="none">None</SelectItem>
                                  <SelectItem value="percentage">Percentage (%)</SelectItem>
                                  <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            {/* Manual Discount Value - Conditionally rendered */}
                            {newQuote.manualDiscountType !== "none" && (
                              <div className="grid gap-2">
                                <Label htmlFor="new-quote-manual-discount-value">Manual Discount Value</Label>
                                <Input
                                  id="new-quote-manual-discount-value"
                                  type="number"
                                  value={newQuote.manualDiscountValue}
                                  onChange={(e) => setNewQuote({ ...newQuote, manualDiscountValue: parseFloat(e.target.value) || 0 })}
                                  min="0"
                                  step="0.01"
                                  placeholder={newQuote.manualDiscountType === "percentage" ? "e.g., 10 for 10%" : "e.g., 50 for $50"}
                                />
                              </div>
                            )}

                            {/* Price Breakdown */}
                            <div className="md:col-span-2 grid grid-cols-2 gap-4 mt-4 text-lg font-semibold">
                              <div className="text-right">Subtotal:</div>
                              <div>${newQuote.subtotal.toFixed(2)}</div>

                              {newQuote.discountAmount > 0 && (
                                <>
                                  <div className="text-right text-green-600">Discount:</div>
                                  <div className="text-green-600">-${newQuote.discountAmount.toFixed(2)}</div>
                                </>
                              )}

                              <div className="text-right">Tax:</div>
                              <div>${newQuote.tax.toFixed(2)}</div>

                              <div className="text-right text-2xl font-bold">Grand Total:</div>
                              <div className="text-2xl font-bold">${newQuote.grandTotal.toFixed(2)}</div>
                            </div>


                            <div className="grid gap-2 md:col-span-2">
                              <Label htmlFor="new-quote-notes">Notes</Label>
                              <Textarea
                                id="new-quote-notes"
                                value={newQuote.notes}
                                onChange={(e) => setNewQuote({ ...newQuote, notes: e.target.value })}
                                placeholder="Any specific notes for the quote..."
                              />
                            </div>
                            <div className="grid gap-2 md:col-span-2">
                              <Label htmlFor="new-quote-authorized-signature">Authorized Signature</Label>
                              <Input
                                id="new-quote-authorized-signature"
                                value={newQuote.authorizedSignature}
                                onChange={(e) => setNewQuote({ ...newQuote, authorizedSignature: e.target.value })}
                                placeholder="Authorized Signatory Name"
                              />
                            </div>
                            <div className="md:col-span-2 flex justify-end">
                              <Button onClick={handleCreateQuote}>
                                <FileText className="h-4 w-4 mr-2" /> Generate & Save Quote
                              </Button>
                            </div>
                          </div>
                        </Card>

                        <Separator className="my-6" />

                        {/* Existing Quotes List */}
                        <h3 className="text-2xl font-semibold mb-4">Existing Quotes</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {quotes.length === 0 ? (
                            <p className="md:col-span-3 text-center text-gray-500">No quotes found.</p>
                          ) : (
                            quotes.map((quote) => (
                              <Card key={quote.id} className="p-4 flex flex-col justify-between">
                                <div>
                                  <CardTitle className="text-lg flex justify-between items-center">
                                    Quote #{quote.quote_number}
                                    <Badge variant={
                                      quote.status === 'sent' ? 'default' :
                                      quote.status === 'accepted' ? 'success' :
                                      quote.status === 'rejected' ? 'destructive' :
                                      'secondary'
                                    }>
                                      {quote.status}
                                    </Badge>
                                  </CardTitle>
                                  <CardDescription className="mt-1">
                                    {quote.customer_name} - {new Date(quote.created_at).toLocaleDateString()}
                                  </CardDescription>
                                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                                    Total: ${quote.total_amount?.toFixed(2)}
                                  </p>
                                  <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Valid Until: {quote.valid_until}
                                  </p>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-4">
                                  <Button size="sm" variant="outline" onClick={() => { setSelectedQuote(quote); setShowQuoteViewModal(true); }}>
                                    <Eye className="h-4 w-4 mr-2" /> View Details
                                  </Button>
                                  <Button size="sm" onClick={() => handleSendQuoteEmail(quote)}>
                                    <Send className="h-4 w-4 mr-2" /> Send Email
                                  </Button>
                                  <Button size="sm" variant="secondary" onClick={() => handlePrintQuote(quote)}>
                                    <Printer className="h-4 w-4 mr-2" /> Print
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={async () => {
                                      if (!databaseStatus.connected) {
                                        toast.error("Database not available")
                                        return
                                      }
                                      // Using a custom modal/dialog for confirmation instead of window.confirm
                                      const confirmed = await new Promise<boolean>((resolve) => {
                                        toast(`Are you sure you want to delete quote #${quote.quote_number}? This action cannot be undone.`, {
                                          action: {
                                            label: "Yes, delete",
                                            onClick: () => { resolve(true) }, // Explicit resolve
                                          },
                                          cancel: {
                                            label: "No, keep",
                                            onClick: () => { resolve(false) }, // Explicit resolve
                                          },
                                          duration: Infinity, // Keep toast open until user clicks
                                        });
                                      });

                                      if (!confirmed) {
                                        return;
                                      }

                                      try {
                                        await deleteQuote(quote.id)
                                        setQuotes(quotes.filter((q) => q.id !== quote.id))
                                        toast.success("Quote deleted successfully!")
                                      } catch (error: any) {
                                        console.error("Failed to delete quote:", error)
                                        toast.error("Failed to delete quote")
                                      }
                                    }}
                                  >
                                    <Trash2 className="h-4 w-4 mr-2" /> Delete
                                  </Button>
                                </div>
                              </Card>
                            ))
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quote View Modal */}
                  {showQuoteViewModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
                      <div className="relative w-full max-w-4xl bg-white rounded-lg shadow-xl p-6">
                        <Button
                          className="absolute top-4 right-4"
                          variant="ghost"
                          size="icon"
                          onClick={() => setShowQuoteViewModal(false)}
                        >
                          <Minus className="h-6 w-6" /> {/* Using Minus as a close icon */}
                        </Button>
                        <QuoteViewComp quote={selectedQuote} />
                      </div>
                    </div>
                  )}
                </TabsContent>

                {/* Invoices Tab */}
                <TabsContent value="invoices" className="p-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Manage Invoices</CardTitle>
                      <CardDescription>Create, view, and manage customer invoices.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6">
                        {/* Create New Invoice Section */}
                        <Card className="p-6 bg-gray-50 dark:bg-gray-800">
                          <CardTitle className="text-xl mb-4">Create New Invoice</CardTitle>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Quote Search and Selection */}
                            <div className="md:col-span-2 border rounded-lg p-4 bg-white dark:bg-gray-700">
                              <h4 className="text-lg font-semibold mb-3">Load from Existing Quote</h4>
                              <div className="flex items-end gap-2 mb-3">
                                <div className="grid gap-2 flex-1">
                                  <Label htmlFor="quote-search">Search Quote (Name, Address, or Number)</Label>
                                  <Input
                                    id="quote-search"
                                    value={quoteSearchTerm}
                                    onChange={(e) => setQuoteSearchTerm(e.target.value)}
                                    placeholder="Enter customer name, address, or quote number"
                                  />
                                </div>
                                <Button onClick={handleQuoteSearch} disabled={loading}>
                                  <Search className="h-4 w-4 mr-2" /> Search
                                </Button>
                              </div>
                              {quoteSearchResults.length > 0 && (
                                <div className="max-h-40 overflow-y-auto border rounded-md bg-gray-50 dark:bg-gray-800">
                                  {quoteSearchResults.map((quote) => (
                                    <div key={quote.id} className="flex justify-between items-center p-2 border-b last:border-b-0">
                                      <span className="text-sm">
                                        Quote #{quote.quote_number} - {quote.customer_name} ({new Date(quote.created_at).toLocaleDateString()})
                                      </span>
                                      <Button variant="outline" size="sm" onClick={() => handleSelectQuoteForInvoice(quote)}>
                                        Select
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              )}
                              {selectedQuoteForInvoice && (
                                <Alert className="mt-4">
                                  <CheckCircle className="h-4 w-4" />
                                  <AlertDescription>
                                    Invoice fields populated from Quote #{selectedQuoteForInvoice.quote_number}.
                                    <Button variant="link" size="sm" onClick={() => {
                                      setSelectedQuoteForInvoice(null);
                                      setNewInvoice(prev => ({
                                        customerName: "", customerEmail: "", customerPhone: "", customerAddress: "",
                                        propertyType: "", serviceType: "Standard Cleaning", squareFootage: 1200,
                                        bedrooms: 1, fullBathrooms: 1, halfBathrooms: 0, otherRooms: 0,
                                        additionalServices: [], notes: "", dueDate: "", serviceDate: "",
                                        originalQuoteId: undefined, finalAdjustmentAmount: 0, lumpSumDiscount: 0,
                                        currentSubtotal: 0, currentTax: 0, currentGrandTotal: 0,
                                      }));
                                      toast.info("Invoice form cleared.");
                                    }}>
                                      Clear Form
                                    </Button>
                                  </AlertDescription>
                                </Alert>
                              )}
                              <Separator className="my-4"/>
                            </div>

                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-customer-name">Customer Name</Label>
                              <Input
                                id="new-invoice-customer-name"
                                value={newInvoice.customerName}
                                onChange={(e) => setNewInvoice({ ...newInvoice, customerName: e.target.value })}
                                placeholder="Customer Name"
                                disabled={!!selectedQuoteForInvoice} // Disable if loaded from quote
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-customer-email">Customer Email</Label>
                              <Input
                                id="new-invoice-customer-email"
                                type="email"
                                value={newInvoice.customerEmail}
                                onChange={(e) => setNewInvoice({ ...newInvoice, customerEmail: e.target.value })}
                                placeholder="customer@example.com"
                                disabled={!!selectedQuoteForInvoice}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-customer-phone">Customer Phone</Label>
                              <Input
                                id="new-invoice-customer-phone"
                                type="tel"
                                value={newInvoice.customerPhone}
                                onChange={(e) => setNewInvoice({ ...newInvoice, customerPhone: e.target.value })}
                                placeholder="(123) 456-7890"
                                disabled={!!selectedQuoteForInvoice}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-customer-address">Customer Address</Label>
                              <Textarea
                                id="new-invoice-customer-address"
                                value={newInvoice.customerAddress}
                                onChange={(e) => setNewInvoice({ ...newInvoice, customerAddress: e.target.value })}
                                placeholder="123 Main St, City, State, Zip"
                                disabled={!!selectedQuoteForInvoice}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-property-type">Property Type</Label>
                              <Select
                                value={newInvoice.propertyType}
                                onValueChange={(value) => setNewInvoice({ ...newInvoice, propertyType: value })}
                                disabled={!!selectedQuoteForInvoice}
                              >
                                <SelectTrigger id="new-invoice-property-type">
                                  <SelectValue placeholder="Select Property Type" />
                                </SelectTrigger>
                                <SelectContent>
                                  {PROPERTY_TYPES.map((type) => (
                                    <SelectItem key={type.value} value={type.value}>
                                      {type.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-service-type">Service Type</Label>
                              <Input
                                id="new-invoice-service-type"
                                value={newInvoice.serviceType}
                                onChange={(e) => setNewInvoice({ ...newInvoice, serviceType: e.target.value })}
                                placeholder="Standard Cleaning"
                                disabled={!!selectedQuoteForInvoice}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-square-footage">Square Footage</Label>
                              <Input
                                id="new-invoice-square-footage"
                                type="number"
                                value={newInvoice.squareFootage}
                                onChange={(e) => setNewInvoice({ ...newInvoice, squareFootage: parseInt(e.target.value) })}
                                min="0"
                                disabled={!!selectedQuoteForInvoice}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-bedrooms">Bedrooms</Label>
                              <Input
                                id="new-invoice-bedrooms"
                                type="number"
                                value={newInvoice.bedrooms}
                                onChange={(e) => setNewInvoice({ ...newInvoice, bedrooms: parseInt(e.target.value) })}
                                min="0"
                                disabled={!!selectedQuoteForInvoice}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-full-bathrooms">Full Bathrooms</Label>
                              <Input
                                id="new-invoice-full-bathrooms"
                                type="number"
                                value={newInvoice.fullBathrooms}
                                onChange={(e) => setNewInvoice({ ...newInvoice, fullBathrooms: parseInt(e.target.value) })}
                                min="0"
                                disabled={!!selectedQuoteForInvoice}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-half-bathrooms">Half Bathrooms</Label>
                              <Input
                                id="new-invoice-half-bathrooms"
                                type="number"
                                value={newInvoice.halfBathrooms}
                                onChange={(e) => setNewInvoice({ ...newInvoice, halfBathrooms: parseInt(e.target.value) })}
                                min="0"
                                disabled={!!selectedQuoteForInvoice}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-other-rooms">Other Rooms</Label>
                              <Input
                                id="new-invoice-other-rooms"
                                type="number"
                                value={newInvoice.otherRooms}
                                onChange={(e) => setNewInvoice({ ...newInvoice, otherRooms: parseInt(e.target.value) })}
                                min="0"
                                disabled={!!selectedQuoteForInvoice}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-service-date">Service Date</Label>
                              <Input
                                id="new-invoice-service-date"
                                type="date"
                                value={newInvoice.serviceDate}
                                onChange={(e) => setNewInvoice({ ...newInvoice, serviceDate: e.target.value })}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="new-invoice-due-date">Due Date</Label>
                              <Input
                                id="new-invoice-due-date"
                                type="date"
                                value={newInvoice.dueDate}
                                onChange={(e) => setNewInvoice({ ...newInvoice, dueDate: e.target.value })}
                              />
                            </div>
                            <div className="grid gap-2 md:col-span-2">
                              <Label>Additional Services</Label>
                              <div className="flex flex-wrap gap-2">
                                {ADDITIONAL_SERVICES.map((service) => (
                                  <Button
                                    key={service.value}
                                    variant={newInvoice.additionalServices.includes(service.value) ? "default" : "outline"}
                                    onClick={() =>
                                      setNewInvoice((prev) => ({
                                        ...prev,
                                        additionalServices: prev.additionalServices.includes(service.value)
                                          ? prev.additionalServices.filter((s) => s !== service.value)
                                          : [...prev.additionalServices, service.value],
                                      }))
                                    }
                                    disabled={!!selectedQuoteForInvoice}
                                  >
                                    {service.label}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            <div className="grid gap-2 md:col-span-2">
                              <Label htmlFor="new-invoice-notes">Notes</Label>
                              <Textarea
                                id="new-invoice-notes"
                                value={newInvoice.notes}
                                onChange={(e) => setNewInvoice({ ...newInvoice, notes: e.target.value })}
                                placeholder="Any specific notes for the invoice..."
                              />
                            </div>

                            {/* New Fields: Final Adjustment and Lump Sum Discount */}
                            <div className="grid gap-2">
                              <Label htmlFor="final-adjustment">Final Adjustment (Increase/Decrease)</Label>
                              <Input
                                id="final-adjustment"
                                type="number"
                                value={newInvoice.finalAdjustmentAmount}
                                onChange={(e) => setNewInvoice({ ...newInvoice, finalAdjustmentAmount: parseFloat(e.target.value) || 0 })}
                                step="0.01"
                                placeholder="e.g., 50 for +$50, -20 for -$20"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="lump-sum-discount">Lump Sum Discount</Label>
                              <Input
                                id="lump-sum-discount"
                                type="number"
                                value={newInvoice.lumpSumDiscount}
                                onChange={(e) => setNewInvoice({ ...newInvoice, lumpSumDiscount: parseFloat(e.target.value) || 0 })}
                                min="0"
                                step="0.01"
                                placeholder="e.g., 25 for $25 discount"
                              />
                            </div>

                            {/* Price Breakdown for Invoice */}
                            <div className="md:col-span-2 grid grid-cols-2 gap-4 mt-4 text-lg font-semibold">
                              {selectedQuoteForInvoice && (
                                <>
                                  <div className="text-right text-gray-500">Original Quote Total:</div>
                                  <div className="text-gray-500">${selectedQuoteForInvoice.total_amount?.toFixed(2)}</div>
                                </>
                              )}
                              <div className="text-right">Current Subtotal:</div>
                              <div>${newInvoice.currentSubtotal.toFixed(2)}</div>

                              <div className="text-right">Current Tax:</div>
                              <div>${newInvoice.currentTax.toFixed(2)}</div>

                              <div className="text-right text-2xl font-bold">Current Grand Total:</div>
                              <div className="text-2xl font-bold">${newInvoice.currentGrandTotal.toFixed(2)}</div>
                            </div>

                            <div className="md:col-span-2 flex justify-end">
                              <Button onClick={handleCreateInvoice}>
                                <Receipt className="h-4 w-4 mr-2" /> Generate & Save Invoice
                              </Button>
                            </div>
                          </div>
                        </Card>

                        <Separator className="my-6" />

                        {/* Existing Invoices List */}
                        <h3 className="text-2xl font-semibold mb-4">Existing Invoices</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {invoices.length === 0 ? (
                            <p className="md:col-span-3 text-center text-gray-500">No invoices found.</p>
                          ) : (
                            invoices.map((invoice) => (
                              <Card key={invoice.id} className="p-4 flex flex-col justify-between">
                                <div>
                                  <CardTitle className="text-lg flex justify-between items-center">
                                    Invoice #{invoice.invoice_number}
                                    <Badge variant={
                                      invoice.status === 'paid' ? 'success' :
                                      invoice.status === 'overdue' ? 'destructive' :
                                      invoice.status === 'sent' ? 'default' :
                                      'secondary'
                                    }>
                                      {invoice.status}
                                    </Badge>
                                  </CardTitle>
                                  <CardDescription className="mt-1">
                                    {invoice.customer_name} - {new Date(invoice.created_at).toLocaleDateString()}
                                  </CardDescription>
                                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                                    Total: $${invoice.total_amount?.toFixed(2)}
                                  </p>
                                  <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Due Date: {invoice.due_date}
                                  </p>
                                  {invoice.original_quote_id && (
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                      Based on Quote ID: {invoice.original_quote_id.substring(0, 8)}...
                                    </p>
                                  )}
                                </div>
                                <div className="flex flex-wrap gap-2 mt-4">
                                  <Button size="sm" onClick={() => handleSendInvoiceEmail(invoice)}>
                                    <Send className="h-4 w-4 mr-2" /> Send Email
                                  </Button>
                                  <Button size="sm" variant="secondary" onClick={() => handlePrintInvoice(invoice)}>
                                    <Printer className="h-4 w-4 mr-2" /> Print
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={async () => {
                                      if (!databaseStatus.connected) {
                                        toast.error("Database not available")
                                        return
                                      }
                                      // Using a custom modal/dialog for confirmation instead of window.confirm
                                      const confirmed = await new Promise<boolean>((resolve) => {
                                        toast(`Are you sure you want to delete invoice #${invoice.invoice_number}? This action cannot be undone.`, {
                                          action: {
                                            label: "Yes, delete",
                                            onClick: () => { resolve(true) }, // Explicit resolve
                                          },
                                          cancel: {
                                            label: "No, keep",
                                            onClick: () => { resolve(false) }, // Explicit resolve
                                          },
                                          duration: Infinity, // Keep toast open until user clicks
                                        });
                                      });

                                      if (!confirmed) {
                                        return;
                                      }

                                      try {
                                        await deleteInvoice(invoice.id)
                                        setInvoices(invoices.filter((i) => i.id !== invoice.id))
                                        toast.success("Invoice deleted successfully!")
                                      } catch (error: any) {
                                        console.error("Failed to delete invoice:", error)
                                        toast.error("Failed to delete invoice")
                                      }
                                    }}
                                  >
                                    <Trash2 className="h-4 w-4 mr-2" /> Delete
                                  </Button>
                                </div>
                              </Card>
                            ))
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Settings Tab */}
                <TabsContent value="settings" className="p-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Settings</CardTitle>
                      <CardDescription>Configure pricing and notification preferences.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6">
                        {/* Pricing Settings */}
                        <Card className="p-4 bg-gray-50 dark:bg-gray-800">
                          <CardTitle className="text-xl mb-4">Pricing Settings</CardTitle>
                          {pricingSettings.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {pricingSettings.map((setting) => (
                                <div key={setting.id} className="grid gap-2">
                                  <Label htmlFor={`price-${setting.id}`}>
                                    {setting.setting_key?.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                  </Label>
                                  <Input
                                    id={`price-${setting.id}`}
                                    type="number"
                                    value={setting.setting_value}
                                    onChange={(e) => {
                                      const newValue = parseFloat(e.target.value)
                                      setPricingSettings(
                                        pricingSettings.map((s) =>
                                          s.id === setting.id ? { ...s, setting_value: newValue } : s,
                                        ),
                                      )
                                    }}
                                    onBlur={async () => {
                                      if (!databaseStatus.connected) {
                                        toast.error("Database not available")
                                        return
                                      }
                                      try {
                                        await updatePricingSetting(setting.id, setting.setting_value)
                                        toast.success("Pricing setting updated!")
                                      } catch (error: any) {
                                        console.error("Failed to update pricing setting:", error)
                                        toast.error("Failed to update pricing setting")
                                      }
                                    }}
                                  />
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-gray-500">No pricing settings found.</p>
                          )}
                        </Card>

                        {/* Notification Settings */}
                        <Card className="p-4 bg-gray-50 dark:bg-gray-800">
                          <CardTitle className="text-xl mb-4">Notification Settings</CardTitle>
                          {notificationSettings ? (
                            <div className="grid gap-4">
                              <div className="flex items-center space-x-2">
                                <Switch
                                  id="email-notifications"
                                  checked={notificationSettings.email_enabled}
                                  onCheckedChange={async (checked) => {
                                    if (!databaseStatus.connected) {
                                      toast.error("Database not available")
                                      return
                                    }
                                    try {
                                      const updated = await updateNotificationSettings({ email_enabled: checked })
                                      setNotificationSettings(updated)
                                      toast.success("Email notifications updated!")
                                    } catch (error: any) {
                                      console.error("Failed to update email notifications:", error)
                                      toast.error("Failed to update email notifications")
                                    }
                                  }}
                                />
                                <Label htmlFor="email-notifications">Enable Email Notifications</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch
                                  id="sms-notifications"
                                  checked={notificationSettings.sms_enabled}
                                  onCheckedChange={async (checked) => {
                                    if (!databaseStatus.connected) {
                                      toast.error("Database not available")
                                      return
                                    }
                                    try {
                                      const updated = await updateNotificationSettings({ sms_enabled: checked })
                                      setNotificationSettings(updated)
                                      toast.success("SMS notifications updated!")
                                    } catch (error: any) {
                                      console.error("Failed to update SMS notifications:", error)
                                      toast.error("Failed to update SMS notifications")
                                    }
                                  }}
                                />
                                <Label htmlFor="sms-notifications">Enable SMS Notifications</Label>
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="notification-email">Notification Email Address</Label>
                                <Input
                                  id="notification-email"
                                  type="email"
                                  value={notificationSettings.owner_email} // Changed from notification_email to owner_email
                                  onChange={(e) =>
                                    setNotificationSettings({ ...notificationSettings, owner_email: e.target.value })
                                  }
                                  onBlur={async () => {
                                    if (!databaseStatus.connected) {
                                      toast.error("Database not available")
                                      return
                                    }
                                    try {
                                      const updated = await updateNotificationSettings({ owner_email: notificationSettings.owner_email }) // Changed to owner_email
                                      setNotificationSettings(updated)
                                      toast.success("Notification email updated!")
                                    } catch (error: any) {
                                      console.error("Failed to update notification email:", error)
                                      toast.error("Failed to update notification email")
                                    }
                                  }}
                                />
                              </div>
                            </div>
                          ) : (
                            <p className="text-gray-500">No notification settings found.</p>
                          )}
                        </Card>

                        {/* Data Import/Export */}
                        <Card className="p-4 bg-gray-50 dark:bg-gray-800">
                          <CardTitle className="text-xl mb-4">Data Management</CardTitle>
                          <CardDescription className="mb-4">
                            Migrate data from local storage to Supabase (one-time operation).
                          </CardDescription>
                          <Button
                            onClick={async () => {
                              if (!databaseStatus.connected) {
                                toast.error("Database not available")
                                return
                              }
                              // Using a custom modal/dialog for confirmation instead of window.confirm
                              const confirmed = await new Promise<boolean>((resolve) => {
                                toast("Are you sure you want to migrate data from local storage? This is a one-time operation.", {
                                  action: {
                                    label: "Yes, migrate",
                                    onClick: () => { resolve(true) }, // Explicit resolve
                                  },
                                  cancel: {
                                    label: "No, cancel",
                                    onClick: () => { resolve(false) }, // Explicit resolve
                                  },
                                  duration: Infinity, // Keep toast open until user clicks
                                });
                              });

                              if (!confirmed) {
                                return;
                              }

                              try {
                                await migrateFromLocalStorage()
                                toast.success("Data migrated successfully!")
                                fetchAllData() // Refresh all data after migration
                              } catch (error: any) {
                                console.error("Failed to migrate data:", error)
                                toast.error("Failed to migrate data")
                              }
                            }}
                            disabled={!databaseStatus.connected}
                          >
                            <Upload className="h-4 w-4 mr-2" /> Migrate Local Data to Supabase
                          </Button>
                        </Card>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      )
    }
