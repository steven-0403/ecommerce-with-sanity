import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

// Edge Runtime for global authentication
export const runtime = "edge"

// Login endpoint
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, provider } = body

    // Validate input
    if (!email || (!password && !provider)) {
      return NextResponse.json(
        { error: "Email and password/provider are required" },
        { status: 400 }
      )
    }

    let user
    if (provider) {
      // OAuth login (Google, GitHub, etc.)
      user = await handleOAuthLogin(provider, body)
    } else {
      // Email/password login
      user = await handleEmailLogin(email, password)
    }

    if (!user) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      )
    }

    // Generate JWT token
    const token = await generateJWT(user)
    
    // Set secure HTTP-only cookie
    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })

    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error) {
    console.error("Authentication error:", error)
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 500 }
    )
  }
}

// Logout endpoint
export async function DELETE() {
  const response = NextResponse.json({ success: true })
  
  // Clear authentication cookie
  response.cookies.set("auth-token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
  })

  return response
}

// Get current user
export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json(
        { error: "Not authenticated" },
        { status: 401 }
      )
    }

    const user = await verifyJWT(token)
    
    if (!user) {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 }
      )
    }

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
      },
    })
  } catch (error) {
    console.error("Get user error:", error)
    return NextResponse.json(
      { error: "Failed to get user" },
      { status: 500 }
    )
  }
}

// Mock authentication functions (replace with real implementations)
async function handleEmailLogin(email: string, password: string) {
  // In real app: hash password, check against database
  const users = [
    {
      id: "1",
      email: "admin@example.com",
      password: "hashed_password", // In real app: bcrypt.compare(password, hashedPassword)
      name: "Admin User",
      role: "admin",
      avatar: "/avatars/admin.jpg",
    },
    {
      id: "2", 
      email: "user@example.com",
      password: "hashed_password",
      name: "Regular User", 
      role: "customer",
      avatar: "/avatars/user.jpg",
    },
  ]

  const user = users.find(u => u.email === email)
  if (user && password === "password123") { // Simplified for demo
    return user
  }
  
  return null
}

async function handleOAuthLogin(provider: string, data: any) {
  // OAuth providers: Google, GitHub, Facebook, Apple
  switch (provider) {
    case "google":
      return await handleGoogleLogin(data)
    case "github":
      return await handleGitHubLogin(data)
    default:
      throw new Error(`Unsupported provider: ${provider}`)
  }
}

async function handleGoogleLogin(data: any) {
  // Verify Google OAuth token and get user info
  // In real app: verify token with Google API
  return {
    id: "google_" + Math.random().toString(36).substr(2, 9),
    email: data.email,
    name: data.name,
    role: "customer",
    avatar: data.picture,
    provider: "google",
  }
}

async function handleGitHubLogin(data: any) {
  // Verify GitHub OAuth token
  return {
    id: "github_" + Math.random().toString(36).substr(2, 9),
    email: data.email,
    name: data.name,
    role: "customer", 
    avatar: data.avatar_url,
    provider: "github",
  }
}

async function generateJWT(user: any) {
  // In real app: use jose or jsonwebtoken
  const payload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24 * 7), // 7 days
  }
  
  // Simplified JWT for demo (use proper JWT library in production)
  return btoa(JSON.stringify(payload))
}

async function verifyJWT(token: string) {
  try {
    // In real app: verify signature and expiration
    const payload = JSON.parse(atob(token))
    
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      return null // Token expired
    }
    
    return payload
  } catch {
    return null
  }
} 