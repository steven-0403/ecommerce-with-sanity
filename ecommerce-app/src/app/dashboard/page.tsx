import { Metadata } from "next"
import { redirect } from "next/navigation"
import { OrderHistory } from "@/components/dashboard/order-history"
import { UserProfile } from "@/components/dashboard/user-profile"
import { WishlistSection } from "@/components/dashboard/wishlist-section"
import { RecommendationsSection } from "@/components/dashboard/recommendations-section"
import { draftMode } from "next/headers"
import { getSanityClient, urlFor } from "@/lib/sanity"
import { TOP_PRODUCTS_QUERY } from "@/lib/queries"

// SSR: Server-Side Rendering - Perfect for personalized user content
// This page is rendered on each request to ensure fresh, personalized data

export const metadata: Metadata = {
  title: "My Dashboard - Personal Shopping Experience",
  description: "Manage your orders, profile, wishlist, and get personalized recommendations.",
  robots: {
    index: false, // Don't index personal dashboard pages
    follow: false,
  },
}

interface DashboardPageProps {
  searchParams: {
    tab?: string
  }
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  // In a real app, you'd get user session here
  const user = await getCurrentUser()
  
  if (!user) {
    redirect("/auth/login")
  }
  
  // Fetch personalized data server-side
  const [orders, wishlist, recommendations] = await Promise.all([
    getUserOrders(user.id),
    getUserWishlist(user.id),
    getTopProductsRecommendations(),
  ])

  const activeTab = searchParams.tab || "overview"

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user.name}!
        </h1>
        <p className="text-muted-foreground">
          Manage your account and discover new products tailored for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            <a 
              href="/dashboard?tab=overview" 
              className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "overview" 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-muted"
              }`}
            >
              Overview
            </a>
            <a 
              href="/dashboard?tab=orders" 
              className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "orders" 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-muted"
              }`}
            >
              Order History
            </a>
            <a 
              href="/dashboard?tab=wishlist" 
              className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "wishlist" 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-muted"
              }`}
            >
              Wishlist
            </a>
            <a 
              href="/dashboard?tab=profile" 
              className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "profile" 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-muted"
              }`}
            >
              Profile Settings
            </a>
          </nav>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-card p-6 rounded-lg">
                  <h3 className="font-semibold mb-2">Total Orders</h3>
                  <p className="text-2xl font-bold text-primary">{orders.length}</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h3 className="font-semibold mb-2">Wishlist Items</h3>
                  <p className="text-2xl font-bold text-primary">{wishlist.length}</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h3 className="font-semibold mb-2">Total Spent</h3>
                  <p className="text-2xl font-bold text-primary">
                    ${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                  </p>
                </div>
              </div>
              <RecommendationsSection recommendations={recommendations} />
            </div>
          )}
          
          {activeTab === "orders" && <OrderHistory orders={orders} />}
          {activeTab === "wishlist" && <WishlistSection items={wishlist} />}
          {activeTab === "profile" && <UserProfile user={user} />}
        </div>
      </div>
    </div>
  )
}

// Mock functions for demonstration
async function getCurrentUser() {
  return {
    id: "user-1",
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatars/john.jpg",
  }
}

async function getUserOrders(userId: string) {
  return [
    {
      id: "order-1",
      date: new Date("2024-01-15"),
      status: "delivered" as const,
      total: 299.99,
      items: 1,
    },
    {
      id: "order-2", 
      date: new Date("2024-01-10"),
      status: "shipped" as const,
      total: 599.99,
      items: 2,
    },
  ]
}

async function getUserWishlist(userId: string) {
  return [
    {
      id: "wish-1",
      productId: "2",
      name: "Smart Fitness Watch",
      price: 399.99,
      image: "/products/watch.jpg",
    },
  ]
}

async function getTopProductsRecommendations() {
  const isPreview = draftMode().isEnabled
  const client = getSanityClient(isPreview)
  try {
    const items: Array<{ id: string; name: string; slug: string; price: number; rating?: number; images?: { asset?: any }[] }> = await client.fetch(TOP_PRODUCTS_QUERY)
    return items.map((p) => ({
      id: p.slug || p.id,
      name: p.name,
      price: p.price,
      image: p.images?.[0]?.asset ? urlFor(p.images[0]).width(600).height(600).url() : "/api/placeholder/300/300",
      reason: "Top rated for you",
    }))
  } catch {
    return []
  }
} 