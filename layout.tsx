import type React from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardNav } from "@/components/dashboard-nav"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

  const userRole = profile?.role || "tenant"

  return (
    <div className="flex h-screen overflow-hidden">
      <DashboardNav userRole={userRole} />
      <main className="flex-1 overflow-y-auto md:ml-64">
        <div className="container mx-auto p-6">{children}</div>
      </main>
    </div>
  )
}
