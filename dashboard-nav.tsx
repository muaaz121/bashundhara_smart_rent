"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Building2, Home, Calendar, Star, Settings, LogOut, Menu, X, PlusCircle, Sparkles, Sliders } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface DashboardNavProps {
  userRole: "tenant" | "landlord" | "admin"
}

export function DashboardNav({ userRole }: DashboardNavProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  const landlordLinks = [
    { href: "/dashboard", icon: Home, label: "Overview" },
    { href: "/dashboard/listings", icon: Building2, label: "My Listings" },
    { href: "/dashboard/bookings", icon: Calendar, label: "Bookings" },
    { href: "/dashboard/settings", icon: Settings, label: "Settings" },
  ]

  const tenantLinks = [
    { href: "/dashboard", icon: Home, label: "Overview" },
    { href: "/dashboard/recommendations", icon: Sparkles, label: "Recommendations" },
    { href: "/dashboard/preferences", icon: Sliders, label: "Preferences" },
    { href: "/dashboard/bookings", icon: Calendar, label: "My Bookings" },
    { href: "/dashboard/reviews", icon: Star, label: "Reviews" },
    { href: "/dashboard/settings", icon: Settings, label: "Settings" },
  ]

  const links = userRole === "landlord" ? landlordLinks : tenantLinks

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-card border-r">
        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex items-center h-16 px-4 border-b">
            <Link href="/" className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">Bashundhara Living</span>
            </Link>
          </div>
          <nav className="flex-1 px-3 py-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  pathname === link.href
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                <link.icon className="h-5 w-5" />
                {link.label}
              </Link>
            ))}
            {userRole === "landlord" && (
              <Button asChild className="w-full mt-4">
                <Link href="/dashboard/listings/new">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Add Listing
                </Link>
              </Button>
            )}
          </nav>
          <div className="p-3 border-t">
            <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
              <LogOut className="h-5 w-5 mr-3" />
              Log Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden sticky top-0 z-40 flex items-center h-16 px-4 border-b bg-background">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        <Link href="/" className="ml-4 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-primary" />
          <span className="font-bold">Bashundhara Living</span>
        </Link>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-background">
          <div className="flex items-center justify-between h-16 px-4 border-b">
            <span className="font-bold">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)}>
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="px-3 py-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  pathname === link.href
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                <link.icon className="h-5 w-5" />
                {link.label}
              </Link>
            ))}
            {userRole === "landlord" && (
              <Button asChild className="w-full mt-4" onClick={() => setMobileMenuOpen(false)}>
                <Link href="/dashboard/listings/new">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Add Listing
                </Link>
              </Button>
            )}
            <Button
              variant="ghost"
              className="w-full justify-start mt-4"
              onClick={() => {
                setMobileMenuOpen(false)
                handleLogout()
              }}
            >
              <LogOut className="h-5 w-5 mr-3" />
              Log Out
            </Button>
          </nav>
        </div>
      )}
    </>
  )
}
