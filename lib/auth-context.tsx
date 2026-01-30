"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { useRouter } from "next/navigation"

export type UserRole = "admin" | "student"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  faculty: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users for demonstration
const mockUsers: Record<string, User & { password: string }> = {
  "admin@cmu.edu.jm": {
    id: "1",
    name: "Dr. Marcus Thompson",
    email: "admin@cmu.edu.jm",
    password: "admin123",
    role: "admin",
    faculty: "Administration",
  },
  "student@cmu.edu.jm": {
    id: "2",
    name: "Kandia Williams",
    email: "student@cmu.edu.jm",
    password: "student123",
    role: "student",
    faculty: "Marine Engineering",
  },
  "nautical@cmu.edu.jm": {
    id: "3",
    name: "David Brown",
    email: "nautical@cmu.edu.jm",
    password: "student123",
    role: "student",
    faculty: "Nautical Science",
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const router = useRouter()

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const mockUser = mockUsers[email]
    if (mockUser && mockUser.password === password) {
      const { password: _, ...userWithoutPassword } = mockUser
      setUser(userWithoutPassword)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    router.push("/login")
  }, [router])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
