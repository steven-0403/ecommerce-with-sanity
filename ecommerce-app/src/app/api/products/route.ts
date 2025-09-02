import { NextRequest, NextResponse } from "next/server"

// Edge Runtime for better performance
export const runtime = "edge"

// Modern API route with advanced features
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const page = parseInt(searchParams.get("page") || "1")
  const limit = parseInt(searchParams.get("limit") || "12")
  const sort = searchParams.get("sort") || "featured"
  const search = searchParams.get("search")

  try {
    // Simulate database query (replace with real database call)
    const products = await getProducts({
      category,
      page,
      limit,
      sort,
      search,
    })

    // Add cache headers for performance
    const response = NextResponse.json({
      products: products.data,
      pagination: {
        page,
        limit,
        total: products.total,
        totalPages: Math.ceil(products.total / limit),
      },
      filters: {
        categories: await getCategories(),
        priceRanges: await getPriceRanges(),
        brands: await getBrands(),
      },
    })

    // Set cache headers
    response.headers.set("Cache-Control", "s-maxage=60, stale-while-revalidate=300")
    
    return response
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    )
  }
}

// POST endpoint for creating products (admin only)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validationResult = validateProductData(body)
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid product data", details: validationResult.errors },
        { status: 400 }
      )
    }

    // Check authentication (in real app, use middleware)
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !isValidAdminToken(authHeader)) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    // Create product
    const product = await createProduct(validationResult.data)
    
    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    )
  }
}

// Mock database functions
async function getProducts(filters: {
  category?: string | null
  page: number
  limit: number
  sort: string
  search?: string | null
}) {
  // Simulate database query with filtering and pagination
  const allProducts = [
    {
      id: "1",
      name: "Premium Wireless Headphones",
      slug: "premium-wireless-headphones",
      price: 299.99,
      category: "Electronics",
      brand: "TechBrand",
      image: "/products/headphones.jpg",
      rating: 4.8,
      reviewCount: 156,
      inStock: true,
      featured: true,
    },
    {
      id: "2",
      name: "Smart Fitness Watch", 
      slug: "smart-fitness-watch",
      price: 399.99,
      category: "Wearables",
      brand: "FitTech",
      image: "/products/watch.jpg",
      rating: 4.9,
      reviewCount: 203,
      inStock: true,
      featured: true,
    },
    {
      id: "3",
      name: "Ergonomic Office Chair",
      slug: "ergonomic-office-chair", 
      price: 599.99,
      category: "Furniture",
      brand: "ComfortCorp",
      image: "/products/chair.jpg",
      rating: 4.7,
      reviewCount: 89,
      inStock: false,
      featured: false,
    },
  ]

  let filteredProducts = allProducts

  // Apply filters
  if (filters.category) {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase() === filters.category?.toLowerCase()
    )
  }

  if (filters.search) {
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(filters.search?.toLowerCase() || "")
    )
  }

  // Apply sorting
  switch (filters.sort) {
    case "price-asc":
      filteredProducts.sort((a, b) => a.price - b.price)
      break
    case "price-desc":
      filteredProducts.sort((a, b) => b.price - a.price)
      break
    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating)
      break
    case "featured":
    default:
      filteredProducts.sort((a, b) => Number(b.featured) - Number(a.featured))
      break
  }

  // Apply pagination
  const startIndex = (filters.page - 1) * filters.limit
  const endIndex = startIndex + filters.limit
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

  return {
    data: paginatedProducts,
    total: filteredProducts.length,
  }
}

async function getCategories() {
  return ["Electronics", "Wearables", "Furniture", "Fashion", "Home"]
}

async function getPriceRanges() {
  return [
    { label: "Under $100", min: 0, max: 100 },
    { label: "$100 - $300", min: 100, max: 300 },
    { label: "$300 - $500", min: 300, max: 500 },
    { label: "Over $500", min: 500, max: Infinity },
  ]
}

async function getBrands() {
  return ["TechBrand", "FitTech", "ComfortCorp", "StyleCorp"]
}

function validateProductData(data: any) {
  // Simple validation (use Zod in real app)
  if (!data.name || !data.price || !data.category) {
    return {
      success: false,
      errors: ["Name, price, and category are required"],
    }
  }
  
  return {
    success: true,
    data,
  }
}

async function createProduct(productData: any) {
  // Simulate product creation
  return {
    id: Math.random().toString(36).substr(2, 9),
    ...productData,
    createdAt: new Date().toISOString(),
  }
}

function isValidAdminToken(token: string): boolean {
  // Simple token validation (use proper JWT validation in real app)
  return token === "Bearer admin-token-123"
} 