import { cookies } from "next/headers"

type Decoded = {
  userId: string
  email: string
  role?: string
  iat?: number
  exp?: number
}

export type ServerUser = {
  id: string
  email: string
  name?: string
  role?: string
}

export function getUserFromCookie(): ServerUser | null {
  try {
    const token = cookies().get("auth-token")?.value
    if (!token) return null
    const json = Buffer.from(token, "base64").toString("utf8")
    const payload = JSON.parse(json) as Decoded
    if (!payload?.email || !payload?.userId) return null
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) return null
    return { id: payload.userId, email: payload.email, role: payload.role }
  } catch {
    return null
  }
} 