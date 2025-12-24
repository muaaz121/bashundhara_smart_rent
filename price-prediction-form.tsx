"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp } from "lucide-react"

const BLOCKS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"]
const PROPERTY_TYPES = [
  { value: "apartment", label: "Apartment" },
  { value: "studio", label: "Studio" },
  { value: "single_room", label: "Single Room" },
  { value: "shared_room", label: "Shared Room" },
]

export function PricePredictionForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [predictedPrice, setPredictedPrice] = useState<number | null>(null)

  const [formData, setFormData] = useState({
    block: "",
    property_type: "",
    bedrooms: "",
    bathrooms: "",
    size_sqft: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate ML prediction with a simple formula
    // In production, this would call an actual ML model API
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const blockMultiplier: Record<string, number> = {
      A: 1.0,
      B: 1.05,
      C: 1.1,
      D: 1.08,
      E: 1.15,
      F: 1.12,
      G: 1.1,
      H: 1.05,
      I: 1.0,
      J: 0.95,
      K: 0.9,
      L: 0.95,
      M: 1.0,
    }

    const typeMultiplier: Record<string, number> = {
      apartment: 1.0,
      studio: 0.7,
      single_room: 0.4,
      shared_room: 0.25,
    }

    const basePrice = 25000
    const bedroomValue = Number.parseInt(formData.bedrooms) * 8000
    const bathroomValue = Number.parseInt(formData.bathrooms) * 3000
    const sizeValue = formData.size_sqft ? Number.parseInt(formData.size_sqft) * 15 : 0

    const price =
      (basePrice + bedroomValue + bathroomValue + sizeValue) *
      (blockMultiplier[formData.block] || 1) *
      (typeMultiplier[formData.property_type] || 1)

    setPredictedPrice(Math.round(price / 1000) * 1000)
    setIsLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Property Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="block">Block</Label>
              <Select value={formData.block} onValueChange={(value) => setFormData({ ...formData, block: value })}>
                <SelectTrigger id="block">
                  <SelectValue placeholder="Select block" />
                </SelectTrigger>
                <SelectContent>
                  {BLOCKS.map((block) => (
                    <SelectItem key={block} value={block}>
                      Block {block}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="property_type">Property Type</Label>
              <Select
                value={formData.property_type}
                onValueChange={(value) => setFormData({ ...formData, property_type: value })}
              >
                <SelectTrigger id="property_type">
                  <SelectValue placeholder="Select type" />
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bedrooms">Bedrooms</Label>
              <Input
                id="bedrooms"
                type="number"
                min="1"
                placeholder="e.g., 3"
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bathrooms">Bathrooms</Label>
              <Input
                id="bathrooms"
                type="number"
                min="1"
                placeholder="e.g., 2"
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="size_sqft">Size (sqft)</Label>
              <Input
                id="size_sqft"
                type="number"
                placeholder="e.g., 1200"
                value={formData.size_sqft}
                onChange={(e) => setFormData({ ...formData, size_sqft: e.target.value })}
              />
            </div>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Calculating..." : "Get Price Prediction"}
          </Button>
        </form>

        {predictedPrice && (
          <div className="mt-6 p-6 bg-primary/10 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Predicted Monthly Rent</h3>
            </div>
            <p className="text-4xl font-bold text-primary mb-2">৳{predictedPrice.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">
              Based on property details and market data from Bashundhara R/A. This is an estimate and actual prices may
              vary.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
