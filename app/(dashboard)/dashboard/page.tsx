"use client"

import { useAuth } from "@/lib/auth-context"
import { StudentDashboard } from "@/components/student-dashboard"
import { AdminDashboard } from "@/components/admin-dashboard"

export default function DashboardPage() {
  const { user } = useAuth()

  if (!user) return null

  return user.role === "admin" ? <AdminDashboard /> : <StudentDashboard />
}
