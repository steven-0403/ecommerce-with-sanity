import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Modern Next.js Middleware for authentication, redirects, and security
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Security headers for all requests
  const response = NextResponse.next()
  
  // Content Security Policy
  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://js.stripe.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://api.stripe.com https://www.google-analytics.com;"
  )
  
  // Security headers
  response.headers.set("X-Frame-Options", "DENY")
  response.headers.set("X-Content-Type-Options", "nosniff")
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin")
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
  
  // HSTS (HTTP Strict Transport Security)
  response.headers.set(
    "Strict-Transport-Security", 
    "max-age=31536000; includeSubDomains"
  )

  // Protected routes - require authentication
  const protectedRoutes = ["/dashboard", "/account", "/orders", "/admin"]
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  )

  if (isProtectedRoute) {
    // Check for authentication token
    const token = request.cookies.get("auth-token")?.value
    
    if (!token || !isValidToken(token)) {
      // Redirect to login with return URL
      const loginUrl = new URL("/auth/login", request.url)
      loginUrl.searchParams.set("returnUrl", pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // Admin routes - require admin role
  if (pathname.startsWith("/admin")) {
    const userRole = getUserRole(request)
    
    if (userRole !== "admin") {
      return NextResponse.redirect(new URL("/unauthorized", request.url))
    }
  }

  // Geo-based redirects and features
  const country = request.geo?.country || "US"
  const region = request.geo?.region
  
  // Set geo headers for personalization
  response.headers.set("X-User-Country", country)
  response.headers.set("X-User-Region", region || "")
  
  // Redirect based on region (example: EU users to GDPR compliant version)
  if (pathname === "/" && isEUCountry(country)) {
    const url = request.nextUrl.clone()
    url.searchParams.set("region", "eu")
    return NextResponse.rewrite(url)
  }

  // Rate limiting simulation
  if (pathname.startsWith("/api/")) {
    const rateLimitResult = checkRateLimit(request)
    
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { 
          status: 429,
          headers: {
            "X-RateLimit-Limit": rateLimitResult.limit.toString(),
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimitResult.resetTime.toString(),
          },
        }
      )
    }
  }

  // A/B Testing - redirect to different versions
  if (pathname === "/products" && Math.random() < 0.5) {
    const url = request.nextUrl.clone()
    url.searchParams.set("variant", "new-layout")
    response.headers.set("X-AB-Test", "new-layout")
    return NextResponse.rewrite(url)
  }

  return response
}

// Helper functions
function isValidToken(token: string): boolean {
  // In a real app, verify JWT token
  return token.length > 10 // Simple validation for demo
}

function getUserRole(request: NextRequest): string {
  // In a real app, decode JWT and get user role
  const roleHeader = request.headers.get("x-user-role")
  return roleHeader || "user"
}

function isEUCountry(country: string): boolean {
  const euCountries = ["DE", "FR", "IT", "ES", "NL", "BE", "AT", "PL", "SE", "DK"]
  return euCountries.includes(country)
}

function checkRateLimit(request: NextRequest) {
  // Simple rate limiting simulation
  // In production, use Redis or similar for distributed rate limiting
  const ip = request.ip || "unknown"
  const now = Date.now()
  
  // Allow 100 requests per minute per IP
  return {
    allowed: true, // Simplified for demo
    limit: 100,
    remaining: 95,
    resetTime: now + 60000,
  }
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
} 