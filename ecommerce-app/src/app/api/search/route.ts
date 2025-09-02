import { NextRequest, NextResponse } from "next/server"

// Edge Runtime for global performance
export const runtime = "edge"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")
  const type = searchParams.get("type") || "products" // products, suggestions, semantic
  
  if (!query) {
    return NextResponse.json(
      { error: "Search query is required" },
      { status: 400 }
    )
  }

  try {
    switch (type) {
      case "suggestions":
        return NextResponse.json(await getSearchSuggestions(query))
      
      case "semantic":
        return NextResponse.json(await getSemanticSearch(query))
      
      case "products":
      default:
        return NextResponse.json(await searchProducts(query))
    }
  } catch (error) {
    console.error("Search error:", error)
    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    )
  }
}

// AI-powered semantic search simulation
async function getSemanticSearch(query: string) {
  // In a real app, this would use AI/ML services like OpenAI, Pinecone, etc.
  const semanticMappings = {
    "comfortable": ["ergonomic", "soft", "cushioned", "supportive"],
    "fast": ["quick", "speedy", "rapid", "instant"],
    "wireless": ["bluetooth", "cordless", "untethered"],
    "smart": ["intelligent", "AI", "connected", "IoT"],
  }

  const expandedQuery = query.toLowerCase()
  const synonyms = Object.entries(semanticMappings)
    .filter(([key]) => expandedQuery.includes(key))
    .flatMap(([, values]) => values)

  const searchTerms = [query, ...synonyms]
  
  return {
    query,
    expandedTerms: searchTerms,
    results: await searchWithTerms(searchTerms),
    type: "semantic",
  }
}

// Search suggestions with autocomplete
async function getSearchSuggestions(query: string) {
  const suggestions = [
    "wireless headphones",
    "smart watch",
    "ergonomic chair",
    "bluetooth speakers",
    "fitness tracker",
    "office desk",
    "gaming mouse",
    "laptop stand",
  ]

  const filtered = suggestions.filter(suggestion =>
    suggestion.toLowerCase().includes(query.toLowerCase())
  )

  return {
    query,
    suggestions: filtered.slice(0, 8),
    popular: ["headphones", "watch", "chair"], // Most popular searches
  }
}

// Standard product search
async function searchProducts(query: string) {
  const products = [
    {
      id: "1",
      name: "Premium Wireless Headphones",
      price: 299.99,
      image: "/products/headphones.jpg",
      category: "Electronics",
      rating: 4.8,
      inStock: true,
      relevanceScore: calculateRelevance(query, "Premium Wireless Headphones"),
    },
    {
      id: "2",
      name: "Smart Fitness Watch",
      price: 399.99,
      image: "/products/watch.jpg", 
      category: "Wearables",
      rating: 4.9,
      inStock: true,
      relevanceScore: calculateRelevance(query, "Smart Fitness Watch"),
    },
    {
      id: "3",
      name: "Ergonomic Office Chair",
      price: 599.99,
      image: "/products/chair.jpg",
      category: "Furniture", 
      rating: 4.7,
      inStock: false,
      relevanceScore: calculateRelevance(query, "Ergonomic Office Chair"),
    },
  ]

  // Filter and sort by relevance
  const results = products
    .filter(product => product.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore)

  return {
    query,
    results,
    totalResults: results.length,
    searchTime: Math.random() * 50 + 10, // Simulated search time in ms
    filters: {
      categories: Array.from(new Set(results.map(p => p.category))),
      priceRange: {
        min: Math.min(...results.map(p => p.price)),
        max: Math.max(...results.map(p => p.price)),
      },
    },
  }
}

async function searchWithTerms(terms: string[]) {
  // Combine results from multiple search terms
  const allResults = await Promise.all(
    terms.map(term => searchProducts(term))
  )
  
  // Merge and deduplicate results
  const combinedResults = allResults.flatMap(result => result.results)
  const uniqueResults = combinedResults.filter((product, index, self) =>
    index === self.findIndex(p => p.id === product.id)
  )
  
  return uniqueResults.sort((a, b) => b.relevanceScore - a.relevanceScore)
}

// Simple relevance scoring algorithm
function calculateRelevance(query: string, productName: string): number {
  const queryLower = query.toLowerCase()
  const nameLower = productName.toLowerCase()
  
  // Exact match gets highest score
  if (nameLower === queryLower) return 100
  
  // Check if query is contained in product name
  if (nameLower.includes(queryLower)) return 80
  
  // Check individual words
  const queryWords = queryLower.split(" ")
  const nameWords = nameLower.split(" ")
  
  let score = 0
  queryWords.forEach(queryWord => {
    nameWords.forEach(nameWord => {
      if (nameWord.includes(queryWord)) {
        score += 20
      } else if (queryWord.includes(nameWord)) {
        score += 10
      }
    })
  })
  
  return Math.min(score, 95) // Cap at 95 to keep exact matches highest
} 