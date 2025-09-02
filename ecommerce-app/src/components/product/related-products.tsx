"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"
import { useCartStore } from "@/stores/cart-store"

interface RelatedProduct {
  id: string
  name: string
  price: number
  image: string
  rating: number
  slug?: string
}

interface RelatedProductsProps {
  products: RelatedProduct[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  const addToCart = useCartStore((state) => state.addItem)

  const handleAddToCart = (product: RelatedProduct) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  if (!products.length) {
    return null
  }

  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">You Might Also Like</h2>
        <Button variant="outline" asChild>
          <Link href="/products">View All Products</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="group overflow-hidden">
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={product.image || "/api/placeholder/300/300"}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Quick Add to Cart */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => handleAddToCart(product)}
                  className="gap-2"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Quick Add
                </Button>
              </div>

              {/* Sale Badge */}
              <Badge className="absolute top-3 left-3 bg-red-500 text-white">
                Sale
              </Badge>
            </div>

            <CardContent className="p-4 space-y-3">
              {/* Product Name */}
              <Link
                href={`/products/${product.slug || product.id}`}
                className="block"
              >
                <h3 className="font-semibold text-lg line-clamp-2 hover:text-primary transition-colors">
                  {product.name}
                </h3>
              </Link>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ${(product.price * 1.25).toFixed(2)}
                    </span>
                  </div>
                  <Badge variant="success" className="text-xs">
                    20% OFF
                  </Badge>
                </div>
                
                <Button
                  size="sm"
                  onClick={() => handleAddToCart(product)}
                  className="shrink-0"
                >
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* More Products CTA */}
      <div className="text-center pt-8">
        <Button variant="gradient" size="lg" asChild>
          <Link href="/products">
            Explore More Products
          </Link>
        </Button>
      </div>
    </section>
  )
} 