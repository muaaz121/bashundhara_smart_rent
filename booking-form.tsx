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
import type { Listing } from "@/lib/types"

interface BookingFormProps {
  listing: Listing & { profiles?: { full_name: string } }
  userId: string
}

export function BookingForm({ listing, userId }: BookingFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    move_in_date: "",
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      const { error: insertError } = await supabase.from("bookings").insert({
        listing_id: listing.id,
        tenant_id: userId,
        landlord_id: listing.landlord_id,
        move_in_date: formData.move_in_date,
        monthly_rent: listing.price_per_month,
        status: "pending",
        notes: formData.notes || null,
      })

      if (insertError) throw insertError

      router.push("/dashboard/bookings?success=true")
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
            <Label htmlFor="move_in_date">Desired Move-In Date</Label>
            <Input
              id="move_in_date"
              type="date"
              min={new Date().toISOString().split("T")[0]}
              value={formData.move_in_date}
              onChange={(e) => setFormData({ ...formData, move_in_date: e.target.value })}
              required
            />
            <p className="text-sm text-muted-foreground">Select when you would like to move in</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any special requests or information for the landlord..."
              rows={4}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          <div className="bg-muted p-4 rounded-lg space-y-2">
            <h4 className="font-semibold">Booking Summary</h4>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Monthly Rent</span>
              <span className="font-semibold">৳{listing.price_per_month.toLocaleString()}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Your booking request will be sent to the landlord for approval. You will be notified once they respond.
            </p>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex gap-3">
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? "Submitting..." : "Submit Booking Request"}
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
