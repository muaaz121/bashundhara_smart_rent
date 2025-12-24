import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Maximize2 } from "lucide-react"
import type { Listing } from "@/lib/types"

interface ListingCardProps {
  listing: Listing
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/listings/${listing.id}`}>
      <Card className="h-full hover:shadow-lg transition-shadow">
        <CardHeader className="p-0">
          <div className="relative aspect-video bg-muted rounded-t-lg overflow-hidden">
            {listing.images && listing.images.length > 0 ? (
              <img
                src={listing.images[0] || "/placeholder.svg"}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <MapPin className="h-12 w-12 text-muted-foreground" />
              </div>
            )}
            <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">Block {listing.block}</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-4 space-y-3">
          <div>
            <h3 className="font-semibold text-lg line-clamp-1">{listing.title}</h3>
            <p className="text-sm text-muted-foreground capitalize">{listing.property_type.replace("_", " ")}</p>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{listing.total_bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{listing.total_bathrooms}</span>
            </div>
            {listing.size_sqft && (
              <div className="flex items-center gap-1">
                <Maximize2 className="h-4 w-4" />
                <span>{listing.size_sqft} sqft</span>
              </div>
            )}
          </div>

          <div className="pt-2 border-t">
            <p className="text-2xl font-bold">৳{listing.price_per_month.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">per month</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
