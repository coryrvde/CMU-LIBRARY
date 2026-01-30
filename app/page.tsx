"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function HomePage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard")
    } else {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('/images/book-room-bckgnd.jpeg')] bg-cover bg-center bg-no-repeat">
      <div className="animate-pulse text-muted-foreground bg-white bg-opacity-75 p-4 rounded">Loading...</div>
    </div>
  )
}
