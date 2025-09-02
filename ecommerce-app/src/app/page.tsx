import React from "react"
import { Metadata } from "next"
import Link from "next/link"
import { sanityClient, urlFor } from "@/lib/sanity"
import { TOP_PRODUCTS_QUERY } from "@/lib/queries"

export const metadata: Metadata = {
  title: "Modern Ecommerce Pro - Senior Developer Showcase",
  description: "A comprehensive ecommerce platform showcasing all modern web technologies, beautiful UI, and senior-level architecture patterns.",
  keywords: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Modern Web"],
}

export const revalidate = 3600 // ISR - revalidate every hour

async function getFeaturedProducts() {
  try {
    const results: Array<any> = await sanityClient.fetch(TOP_PRODUCTS_QUERY)
    return results.map((p) => ({
      id: p._id,
      name: p.name,
      price: p.price,
      category: p.category ?? "",
      rating: p.rating ?? 4.5,
      reviews: p.reviewCount ?? 0,
      badge: "",
      gradient: "from-blue-500 to-purple-600",
      slug: p.slug,
      image: p.images?.[0] ?? null,
    }))
  } catch (err) {
    console.error("Failed to fetch featured products from Sanity:", err)
    return []
  }
}

type ProductCard = {
  id: string
  name: string
  price: number
  category?: string
  rating?: number
  reviews?: number
  badge?: string
  gradient?: string
  slug?: string
  image?: { url?: string } | null
}

// NOTE: we still keep `techStack` inlined; featured products are fetched from Sanity above.

// Mock fallback (kept for dev when Sanity fails)
const featuredProducts = [
  {
    id: "1",
    name: "AI-Powered Wireless Headphones",
    price: 299.99,
    category: "Electronics",
    rating: 4.9,
    reviews: 256,
    badge: "AI Enhanced",
    gradient: "from-blue-500 to-purple-600"
  },
  {
    id: "2",
    name: "Smart Fitness Tracker Pro",
    price: 399.99,
    category: "Wearables",
    rating: 4.8,
    reviews: 189,
    badge: "Best Seller",
    gradient: "from-green-500 to-teal-600"
  },
  {
    id: "3",
    name: "Premium Ergonomic Workspace",
    price: 899.99,
    category: "Furniture",
    rating: 4.7,
    reviews: 134,
    badge: "Premium",
    gradient: "from-orange-500 to-red-600"
  }
]

const techStack = [
  {
    category: "Frontend Excellence",
    technologies: [
      { name: "Next.js 14", description: "App Router, Server Components, Edge Runtime", color: "bg-black text-white" },
      { name: "React 18", description: "Concurrent Features, Suspense, Server Components", color: "bg-blue-600 text-white" },
      { name: "TypeScript", description: "Type Safety, Advanced Patterns, Strict Mode", color: "bg-blue-700 text-white" },
      { name: "Tailwind CSS", description: "Utility-First, Custom Design System", color: "bg-cyan-500 text-white" },
    ]
  },
  {
    category: "Backend & Database",
    technologies: [
      { name: "Prisma ORM", description: "Type-safe Database Client, Migrations", color: "bg-indigo-600 text-white" },
      { name: "PostgreSQL", description: "Advanced Queries, ACID Transactions", color: "bg-blue-800 text-white" },
      { name: "NextAuth.js", description: "OAuth, JWT, Session Management", color: "bg-purple-600 text-white" },
      { name: "Stripe", description: "Payment Processing, Webhooks, Subscriptions", color: "bg-indigo-700 text-white" },
    ]
  },
  {
    category: "AI & Performance",
    technologies: [
      { name: "OpenAI GPT", description: "AI Recommendations, Smart Search", color: "bg-green-600 text-white" },
      { name: "Vercel AI SDK", description: "Streaming, Edge Functions", color: "bg-gray-900 text-white" },
      { name: "React Query", description: "Server State, Caching, Optimistic Updates", color: "bg-red-600 text-white" },
      { name: "Framer Motion", description: "Advanced Animations, Gestures", color: "bg-pink-600 text-white" },
    ]
  },
  {
    category: "DevOps & Testing",
    technologies: [
      { name: "Docker", description: "Containerization, Multi-stage Builds", color: "bg-blue-500 text-white" },
      { name: "Playwright", description: "E2E Testing, Visual Regression", color: "bg-green-700 text-white" },
      { name: "Storybook", description: "Component Documentation, Visual Testing", color: "bg-pink-500 text-white" },
      { name: "GitHub Actions", description: "CI/CD, Automated Testing", color: "bg-gray-800 text-white" },
    ]
  }
]

export default async function HomePage() {
  const cmsFeatured = await getFeaturedProducts()
  const productsToShow: ProductCard[] = (cmsFeatured.length > 0 ? cmsFeatured : featuredProducts) as ProductCard[]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-indigo-400/20 opacity-30" />
        <div className="relative container mx-auto px-4 py-20 sm:py-32">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-sm font-medium shadow-lg">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                Senior Developer Showcase
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Modern Ecommerce
                </span>
                <br />
                <span className="text-gray-900">Pro Platform</span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto">
                A comprehensive showcase of cutting-edge web technologies, beautiful UI design, 
                and senior-level architecture patterns all in one production-ready platform.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                href="/products"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-medium rounded-xl shadow-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Explore Live Demo
                <span className="ml-2">→</span>
              </Link>
              <a 
                href="#tech-stack"
                className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-gray-900 text-lg font-medium rounded-xl shadow-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                View Technologies
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Showcase products with advanced animations and modern card designs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsToShow.map((product, index) => (
              <Link key={product.id} href={product.slug ? `/products/${product.slug}` : "/products"}>
                <div 
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 group overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative mb-4">
                    <div className={`absolute inset-0 bg-gradient-to-r ${product.gradient} opacity-10 group-hover:opacity-20 transition-opacity rounded-xl`} />
                    <div className="aspect-video bg-gray-200 rounded-xl flex items-center justify-center relative z-10 overflow-hidden">
                      {product.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={(product.image as any)?.url ? (product.image as any).url : urlFor(product.image).width(800).height(600).url()}
                          alt={product.name}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-400 rounded-lg"></div>
                      )}
                    </div>
                    {product.badge && (
                      <div className="absolute top-2 right-2 z-20 px-2 py-1 bg-blue-500 text-white text-xs rounded-full">
                        {product.badge}
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {product.category} • ⭐ {product.rating} ({product.reviews} reviews)
                    </p>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        ${product.price}
                      </span>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                        View
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Showcase */}
      <section id="tech-stack" className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="inline-block w-8 h-8 bg-yellow-500 rounded-lg mr-3 align-middle"></span>
              Technology Stack
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Built with the latest and greatest technologies that every senior developer should master
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {techStack.map((stack, stackIndex) => (
              <div 
                key={stack.category}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500"
                style={{ animationDelay: `${stackIndex * 0.2}s` }}
              >
                <h3 className="text-xl font-semibold mb-6 flex items-center">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded mr-3"></div>
                  {stack.category}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stack.technologies.map((tech, techIndex) => (
                    <div 
                      key={tech.name}
                      className="p-3 rounded-lg bg-white/50 hover:bg.white/80 hover:scale-105 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-1 text-xs font-medium rounded ${tech.color}`}>
                          {tech.name}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 group-hover:text-gray-900 transition-colors">
                        {tech.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-16 shadow-xl hover:shadow-2xl transition-all duration-500">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Explore the Future of Ecommerce?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Experience the perfect blend of beautiful design, cutting-edge technology, 
              and senior-level development practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/cart"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-700 text-white text-lg font-medium rounded-xl shadow-lg hover:from-gray-800 hover:to-gray-600 transition-all duration-300 transform hover:scale-105"
              >
                Start Shopping Now
                <span className="ml-2">→</span>
              </Link>
              <Link 
                href="/about"
                className="inline-flex items-center px-8 py-4 border-2 border-gray-900 text-gray-900 text-lg font-medium rounded-xl hover:bg-gray-900 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                View Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 