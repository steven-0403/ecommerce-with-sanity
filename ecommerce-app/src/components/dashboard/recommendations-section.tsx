"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, ShoppingCart, Heart } from "lucide-react"
import { useCartStore } from "@/stores/cart-store"

interface Recommendation {
  id: string
  name: string
  price: number
  image: string
  reason: string
}

interface RecommendationsSectionProps {
  recommendations: Recommendation[]
}

export function RecommendationsSection({ recommendations }: RecommendationsSectionProps) {
  const addToCart = useCartStore((state) => state.addItem)

  const handleAddToCart = (item: Recommendation) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    })
  }

  if (!recommendations.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-500" />
            Personalized Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No recommendations yet</h3>
            <p className="text-muted-foreground mb-4">
              Browse and purchase products to get personalized recommendations
            </p>
            <Button>Start Shopping</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-500" />
          Recommended For You
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Curated based on your preferences and purchase history
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((item) => (
            <div key={item.id} className="group">
              <Card className="overflow-hidden">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image || "/api/placeholder/300/300"}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Quick Actions Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-2">
                      <Button
                        variant="glass"
                        size="sm"
                        onClick={() => handleAddToCart(item)}
                        className="gap-2"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        Quick Add
                      </Button>
                      <Button
                        variant="glass"
                        size="sm"
                        className="gap-2"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* AI Badge */}
                  <Badge className="absolute top-2 left-2 bg-purple-500 text-white gap-1">
                    <Sparkles className="h-3 w-3" />
                    AI Pick
                  </Badge>
                </div>

                <CardContent className="p-4 space-y-3">
                  {/* Product Name */}
                  <Link
                    href={`/products/${(item as any).slug || item.id}`}
                    className="block"
                  >
                    <h3 className="font-semibold text-lg line-clamp-2 hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                  </Link>

                  {/* Recommendation Reason */}
                  <p className="text-sm text-muted-foreground italic">
                    {item.reason}
                  </p>

                  {/* Price */}
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">
                      ${item.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ${(item.price * 1.25).toFixed(2)}
                    </span>
                    <Badge variant="success" className="text-xs">
                      20% OFF
                    </Badge>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add to Cart
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link href={`/products/${(item as any).slug || item.id}`}>
                        View
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* More Recommendations */}
        <div className="text-center mt-6">
          <Button variant="outline" size="lg" className="gap-2">
            <Sparkles className="h-4 w-4" />
            See More Recommendations
          </Button>
        </div>
      </CardContent>
    </Card>
  )
} 