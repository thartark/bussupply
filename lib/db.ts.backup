import { neon } from "@neondatabase/serverless"

// Create a reusable SQL client
export const sql = neon(process.env.DATABASE_URL!)

// Helper function to handle database errors
export function handleDbError(error: unknown): string {
  console.error("[v0] Database error:", error)
  if (error instanceof Error) {
    return error.message
  }
  return "An unexpected database error occurred"
}

// Type definitions for our database models
export interface Business {
  id: number
  business_name: string
  contact_name: string
  email: string
  phone?: string
  address?: string
  city?: string
  state?: string
  zip_code?: string
  business_size?: "small" | "medium" | "large"
  industry?: string
  status: "active" | "inactive" | "pending"
  created_at: Date
  updated_at: Date
}

export interface Category {
  id: number
  name: string
  description?: string
  created_at: Date
}

export interface SKU {
  id: number
  sku_code: string
  product_name: string
  description?: string
  category_id?: number
  unit_type: string
  units_per_package: number
  supplier_name?: string
  our_price: number
  msrp?: number
  min_order_quantity: number
  is_active: boolean
  image_url?: string
  created_at: Date
  updated_at: Date
}

export interface Invoice {
  id: number
  business_id: number
  invoice_number?: string
  supplier_name?: string
  invoice_date?: Date
  total_amount?: number
  file_url?: string
  status: "pending" | "processed" | "archived"
  notes?: string
  uploaded_at: Date
  processed_at?: Date
}

export interface InvoiceItem {
  id: number
  invoice_id: number
  product_description: string
  quantity: number
  unit_price: number
  total_price: number
  matched_sku_id?: number
  potential_savings?: number
  created_at: Date
}

export interface GroupBuy {
  id: number
  sku_id: number
  title: string
  description?: string
  start_date: Date
  end_date: Date
  min_participants: number
  max_participants?: number
  current_participants: number
  base_price: number
  discounted_price: number
  discount_percentage?: number
  status: "active" | "closed" | "completed" | "cancelled"
  created_at: Date
  updated_at: Date
}

export interface GroupBuyParticipant {
  id: number
  group_buy_id: number
  business_id: number
  quantity: number
  total_price: number
  payment_status: "pending" | "paid" | "cancelled"
  joined_at: Date
}
