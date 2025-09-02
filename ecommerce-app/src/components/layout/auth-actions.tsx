"use client"

import { useEffect, useState } from "react"

type User = {
  id: string
  email: string
  name?: string
  role?: string
  avatar?: string
}

export function AuthActions() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/auth", { credentials: "include", cache: "no-store" })
        if (!res.ok) return setUser(null)
        const data = await res.json()
        setUser(data.user ?? null)
      } catch {
        setUser(null)
      }
    }
    load()
  }, [])

  const handleSignOut = async () => {
    try {
      await fetch("/api/auth", { method: "DELETE", credentials: "include" })
      setUser(null)
      location.reload()
    } catch {}
  }

  if (!user) {
    return (
      <a href="/auth/login" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl text-sm hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
        Sign In
      </a>
    )
  }

  return (
    <div className="flex items-center space-x-3">
      <span className="hidden sm:inline text-sm text-gray-700">Hi, {user.name || user.email}</span>
      <button onClick={handleSignOut} className="bg-gray-200 text-gray-900 px-4 py-2 rounded-xl text-sm hover:bg-gray-300 transition-all duration-300">
        Sign Out
      </button>
    </div>
  )
} 