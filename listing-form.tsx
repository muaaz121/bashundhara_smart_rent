"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, X, ImageIcon } from "lucide-react"

const BLOCKS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"]
const PROPERTY_TYPES = [
  { value: "apartment", label: "Apartment" },
  { value: "studio", label: "Studio" },
  { value: "single_room", label: "Single Room" },
  { value: "shared_room", label: "Shared Room" },
]
const AMENITIES = ["Gym", "Pool", "Parking", "Security", "Generator", "Elevator", "Balcony", "WiFi"]

export function ListingForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [isUploading, setIsUploading] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    property_type: "",
    block: "",
    road: "",
    floor_number: "",
    total_bedrooms: "",
    total_bathrooms: "",
    size_sqft: "",
    price_per_month: "",
    amenities: [] as string[],
  })

  const handleAmenityChange = (amenity: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      amenities: checked ? [...prev.amenities, amenity] : prev.amenities.filter((a) => a !== amenity),
    }))
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    setError(null)

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const formData = new FormData()
        formData.append("file", file)

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })

        if (!response.ok) {
          const error = await response.json()
          throw new Error(error.error || "Upload failed")
        }

        const { url } = await response.json()
        return url
      })

      const urls = await Promise.all(uploadPromises)
      setUploadedImages((prev) => [...prev, ...urls])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload images")
    } finally {
      setIsUploading(false)
      // Reset file input
      e.target.value = ""
    }
  }

  const handleImageDelete = async (url: string) => {
    try {
      const response = await fetch("/api/delete-image", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      })

      if (!response.ok) {
        throw new Error("Failed to delete image")
      }

      setUploadedImages((prev) => prev.filter((img) => img !== url))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete image")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      setError("You must be logged in")
      setIsLoading(false)
      return
    }

    try {
      const { error: insertError } = await supabase.from("listings").insert({
        landlord_id: user.id,
        title: formData.title,
        description: formData.description,
        property_type: formData.property_type,
        block: formData.block,
        road: formData.road,
        floor_number: formData.floor_number ? Number.parseInt(formData.floor_number) : null,
        total_bedrooms: Number.parseInt(formData.total_bedrooms),
        total_bathrooms: Number.parseInt(formData.total_bathrooms),
        size_sqft: formData.size_sqft ? Number.parseInt(formData.size_sqft) : null,
        price_per_month: Number.parseInt(formData.price_per_month),
        amenities: formData.amenities,
        images: uploadedImages,
        is_available: true,
      })

      if (insertError) throw insertError

      router.push("/dashboard/listings")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Property Title</Label>
            <Input
              id="title"
              placeholder="e.g., Spacious 3BHK in Block E"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your property..."
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="images">Property Photos</Label>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Input
                  id="images"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  multiple
                  onChange={handleImageUpload}
                  disabled={isUploading}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById("images")?.click()}
                  disabled={isUploading}
                  className="w-full"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {isUploading ? "Uploading..." : "Upload Photos"}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Upload up to 10 photos. Accepted formats: JPEG, PNG, WebP (max 5MB each)
              </p>

              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {uploadedImages.map((url, index) => (
                    <div key={url} className="relative aspect-video rounded-lg overflow-hidden bg-muted group">
                      <img
                        src={url || "/placeholder.svg"}
                        alt={`Property photo ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6"
                        onClick={() => handleImageDelete(url)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                      {index === 0 && (
                        <div className="absolute bottom-2 left-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium">
                          Cover Photo
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {uploadedImages.length === 0 && (
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                  <p className="text-sm text-muted-foreground">No photos uploaded yet</p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="road">Road</Label>
              <Input
                id="road"
                placeholder="e.g., Road 5"
                value={formData.road}
                onChange={(e) => setFormData({ ...formData, road: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="floor_number">Floor Number</Label>
              <Input
                id="floor_number"
                type="number"
                placeholder="e.g., 7"
                value={formData.floor_number}
                onChange={(e) => setFormData({ ...formData, floor_number: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="total_bedrooms">Bedrooms</Label>
              <Input
                id="total_bedrooms"
                type="number"
                min="1"
                placeholder="e.g., 3"
                value={formData.total_bedrooms}
                onChange={(e) => setFormData({ ...formData, total_bedrooms: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="total_bathrooms">Bathrooms</Label>
              <Input
                id="total_bathrooms"
                type="number"
                min="1"
                placeholder="e.g., 2"
                value={formData.total_bathrooms}
                onChange={(e) => setFormData({ ...formData, total_bathrooms: e.target.value })}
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

          <div className="space-y-2">
            <Label htmlFor="price_per_month">Monthly Rent (BDT)</Label>
            <Input
              id="price_per_month"
              type="number"
              placeholder="e.g., 35000"
              value={formData.price_per_month}
              onChange={(e) => setFormData({ ...formData, price_per_month: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Amenities</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {AMENITIES.map((amenity) => (
                <div key={amenity} className="flex items-center space-x-2">
                  <Checkbox
                    id={amenity}
                    checked={formData.amenities.includes(amenity)}
                    onCheckedChange={(checked) => handleAmenityChange(amenity, checked as boolean)}
                  />
                  <Label htmlFor={amenity} className="text-sm font-normal cursor-pointer">
                    {amenity}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex gap-3">
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? "Creating..." : "Create Listing"}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()} disabled={isLoading}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
