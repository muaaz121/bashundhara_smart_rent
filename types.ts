export interface Profile {
  id: string
  full_name: string
  phone: string | null
  role: "tenant" | "landlord" | "admin"
  bio: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Listing {
  id: string
  landlord_id: string
  title: string
  description: string
  property_type: "apartment" | "studio" | "single_room" | "shared_room"
  block: "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M"
  road: string
  floor_number: number | null
  total_bedrooms: number
  total_bathrooms: number
  size_sqft: number | null
  price_per_month: number
  is_available: boolean
  amenities: string[]
  images: string[]
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  listing_id: string
  tenant_id: string
  landlord_id: string
  move_in_date: string
  move_out_date: string | null
  monthly_rent: number
  status: "pending" | "approved" | "rejected" | "active" | "completed" | "cancelled"
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  listing_id: string
  booking_id: string
  reviewer_id: string
  rating: number
  comment: string | null
  created_at: string
  updated_at: string
}

export interface UserPreferences {
  id: string
  user_id: string
  preferred_blocks: string[]
  preferred_property_types: string[]
  min_budget: number | null
  max_budget: number | null
  preferred_amenities: string[]
  created_at: string
  updated_at: string
}
