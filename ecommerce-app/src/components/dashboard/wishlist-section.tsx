"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, X } from "lucide-react"
import { useCartStore } from "@/stores/cart-store"

interface WishlistItem {
  id: string
  productId: string
  name: string
  price: number
  image: string
}

interface WishlistSectionProps {
  items: WishlistItem[]
}

export function WishlistSection({ items }: WishlistSectionProps) {
  const addToCart = useCartStore((state) => state.addItem)

  const handleAddToCart = (item: WishlistItem) => {
    addToCart({
      id: item.productId,
      name: item.name,
      price: item.price,
      image: item.image,
    })
  }

  const handleRemoveFromWishlist = (itemId: string) => {
    // Here you would typically make an API call to remove from wishlist
    console.log("Removing from wishlist:", itemId)
  }

  if (!items.length) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Your wishlist is empty</h3>
            <p className="text-muted-foreground mb-4">
              Save items you love to buy them later
            </p>
            <Button>Browse Products</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Wishlist</h2>
        <div className="flex items-center gap-2">
          <p className="text-muted-foreground">{items.length} items</p>
          <Button variant="outline" size="sm">
            Clear All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id} className="group overflow-hidden">
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={item.image || "/api/placeholder/300/300"}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Remove Button */}
              <Button
                variant="outline"
                size="icon"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur-sm"
                onClick={() => handleRemoveFromWishlist(item.id)}
              >
                <X className="h-4 w-4" />
              </Button>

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
                    Add to Cart
                  </Button>
                </div>
              </div>

              {/* In Stock Badge */}
              <Badge className="absolute top-2 left-2 bg-green-500 text-white">
                In Stock
              </Badge>
            </div>

            <CardContent className="p-4 space-y-3">
              {/* Product Name */}
              <Link
                href={`/products/${item.productId}`}
                className="block"
              >
                <h3 className="font-semibold text-lg line-clamp-2 hover:text-primary transition-colors">
                  {item.name}
                </h3>
              </Link>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">
                      ${item.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ${(item.price * 1.2).toFixed(2)}
                    </span>
                  </div>
                  <Badge variant="success" className="text-xs">
                    20% OFF
                  </Badge>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => handleAddToCart(item)}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleRemoveFromWishlist(item.id)}
                >
                  <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-center gap-4">
        <Button variant="outline" size="lg">
          Share Wishlist
        </Button>
        <Button size="lg">
          Add All to Cart
        </Button>
      </div>
    </div>
  )
} 