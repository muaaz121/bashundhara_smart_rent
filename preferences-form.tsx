"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import type { UserPreferences } from "@/lib/types"

const BLOCKS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"]
const PROPERTY_TYPES = ["apartment", "studio", "single_room", "shared_room"]
const AMENITIES = ["Gym", "Pool", "Parking", "Security", "Generator", "Elevator", "Balcony", "WiFi"]

interface PreferencesFormProps {
  preferences: UserPreferences | null
  userId: string
}

export function PreferencesForm({ preferences, userId }: PreferencesFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState({
    preferred_blocks: preferences?.preferred_blocks || [],
    preferred_property_types: preferences?.preferred_property_types || [],
    min_budget: preferences?.min_budget?.toString() || "",
    max_budget: preferences?.max_budget?.toString() || "",
    preferred_amenities: preferences?.preferred_amenities || [],
  })

  const handleBlockToggle = (block: string) => {
    setFormData((prev) => ({
      ...prev,
      preferred_blocks: prev.preferred_blocks.includes(block)
        ? prev.preferred_blocks.filter((b) => b !== block)
        : [...prev.preferred_blocks, block],
    }))
  }

  const handlePropertyTypeToggle = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      preferred_property_types: prev.preferred_property_types.includes(type)
        ? prev.preferred_property_types.filter((t) => t !== type)
        : [...prev.preferred_property_types, type],
    }))
  }

  const handleAmenityToggle = (amenity: string) => {
    setFormData((prev) => ({
      ...prev,
      preferred_amenities: prev.preferred_amenities.includes(amenity)
        ? prev.preferred_amenities.filter((a) => a !== amenity)
        : [...prev.preferred_amenities, amenity],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    const supabase = createClient()

    try {
      const data = {
        user_id: userId,
        preferred_blocks: formData.preferred_blocks,
        preferred_property_types: formData.preferred_property_types,
        min_budget: formData.min_budget ? Number.parseInt(formData.min_budget) : null,
        max_budget: formData.max_budget ? Number.parseInt(formData.max_budget) : null,
        preferred_amenities: formData.preferred_amenities,
        updated_at: new Date().toISOString(),
      }

      if (preferences) {
        const { error: updateError } = await supabase.from("user_preferences").update(data).eq("user_id", userId)
        if (updateError) throw updateError
      } else {
        const { error: insertError } = await supabase.from("user_preferences").insert(data)
        if (insertError) throw insertError
      }

      setSuccess(true)
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label>Preferred Blocks</Label>
        <div className="grid grid-cols-4 md:grid-cols-7 gap-3">
          {BLOCKS.map((block) => (
            <div key={block} className="flex items-center space-x-2">
              <Checkbox
                id={`block-${block}`}
                checked={formData.preferred_blocks.includes(block)}
                onCheckedChange={() => handleBlockToggle(block)}
              />
              <Label htmlFor={`block-${block}`} className="text-sm font-normal cursor-pointer">
                {block}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Property Types</Label>
        <div className="grid grid-cols-2 gap-3">
          {PROPERTY_TYPES.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${type}`}
                checked={formData.preferred_property_types.includes(type)}
                onCheckedChange={() => handlePropertyTypeToggle(type)}
              />
              <Label htmlFor={`type-${type}`} className="text-sm font-normal cursor-pointer capitalize">
                {type.replace("_", " ")}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="min_budget">Minimum Budget (BDT)</Label>
          <Input
            id="min_budget"
            type="number"
            placeholder="e.g., 10000"
            value={formData.min_budget}
            onChange={(e) => setFormData({ ...formData, min_budget: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="max_budget">Maximum Budget (BDT)</Label>
          <Input
            id="max_budget"
            type="number"
            placeholder="e.g., 50000"
            value={formData.max_budget}
            onChange={(e) => setFormData({ ...formData, max_budget: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Preferred Amenities</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {AMENITIES.map((amenity) => (
            <div key={amenity} className="flex items-center space-x-2">
              <Checkbox
                id={`amenity-${amenity}`}
                checked={formData.preferred_amenities.includes(amenity)}
                onCheckedChange={() => handleAmenityToggle(amenity)}
              />
              <Label htmlFor={`amenity-${amenity}`} className="text-sm font-normal cursor-pointer">
                {amenity}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
      {success && <p className="text-sm text-green-600">Preferences saved successfully!</p>}

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Saving..." : "Save Preferences"}
      </Button>
    </form>
  )
}
