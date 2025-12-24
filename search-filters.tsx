"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"

const BLOCKS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"]
const PROPERTY_TYPES = [
  { value: "apartment", label: "Apartment" },
  { value: "studio", label: "Studio" },
  { value: "single_room", label: "Single Room" },
  { value: "shared_room", label: "Shared Room" },
]

interface SearchFiltersProps {
  currentParams: {
    block?: string
    property_type?: string
    min_price?: string
    max_price?: string
    bedrooms?: string
  }
}

export function SearchFilters({ currentParams }: SearchFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/listings?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push("/listings")
  }

  const hasFilters = Object.values(currentParams).some((v) => v !== undefined)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Filters</CardTitle>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="block">Block</Label>
          <Select value={currentParams.block || "all"} onValueChange={(value) => updateFilters("block", value)}>
            <SelectTrigger id="block">
              <SelectValue placeholder="All blocks" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All blocks</SelectItem>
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
            value={currentParams.property_type || "all"}
            onValueChange={(value) => updateFilters("property_type", value)}
          >
            <SelectTrigger id="property_type">
              <SelectValue placeholder="All types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              {PROPERTY_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bedrooms">Minimum Bedrooms</Label>
          <Select value={currentParams.bedrooms || "any"} onValueChange={(value) => updateFilters("bedrooms", value)}>
            <SelectTrigger id="bedrooms">
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="min_price">Min Price (BDT)</Label>
          <Input
            id="min_price"
            type="number"
            placeholder="e.g., 10000"
            value={currentParams.min_price || ""}
            onChange={(e) => updateFilters("min_price", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="max_price">Max Price (BDT)</Label>
          <Input
            id="max_price"
            type="number"
            placeholder="e.g., 50000"
            value={currentParams.max_price || ""}
            onChange={(e) => updateFilters("max_price", e.target.value)}
          />
        </div>
      </CardContent>
    </Card>
  )
}
