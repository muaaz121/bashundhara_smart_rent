import Link from "next/link"
import { Building2 } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">Bashundhara Living</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted platform for finding apartments in Bashundhara Residential Area, Dhaka.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Tenants</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/listings" className="text-muted-foreground hover:text-primary transition-colors">
                  Browse Listings
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-muted-foreground hover:text-primary transition-colors">
                  Advanced Search
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link href="/price-prediction" className="text-muted-foreground hover:text-primary transition-colors">
                  Price Prediction
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Landlords</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/dashboard/listings/new"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  List Your Property
                </Link>
              </li>
              <li>
                <Link href="/dashboard/listings" className="text-muted-foreground hover:text-primary transition-colors">
                  Manage Listings
                </Link>
              </li>
              <li>
                <Link href="/dashboard/bookings" className="text-muted-foreground hover:text-primary transition-colors">
                  View Requests
                </Link>
              </li>
              <li>
                <Link href="/price-prediction" className="text-muted-foreground hover:text-primary transition-colors">
                  Price Insights
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Bashundhara Living. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
