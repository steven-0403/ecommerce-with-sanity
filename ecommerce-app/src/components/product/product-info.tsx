"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, Share2, ShoppingCart, Check, Truck, Shield, RefreshCw } from "lucide-react"
import { useCartStore } from "@/stores/cart-store"

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  brand: string
  inStock: boolean
  rating: number
  reviewCount: number
  features: string[]
}

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const addToCart = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: "/api/placeholder/100/100",
    })
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className="space-y-8">
      {/* Product Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{product.category}</Badge>
          <Badge variant="outline">{product.brand}</Badge>
        </div>
        
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          {product.name}
        </h1>
        
        <p className="text-lg text-muted-foreground leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < Math.floor(product.rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>
        <span className="font-semibold">{product.rating}</span>
        <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
      </div>

      {/* Price */}
      <div className="space-y-2">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-lg text-muted-foreground line-through">
            ${(product.price * 1.2).toFixed(2)}
          </span>
          <Badge variant="success">20% OFF</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Free shipping on orders over $99
        </p>
      </div>

      {/* Stock Status */}
      <div className="flex items-center gap-2">
        <div className={`h-3 w-3 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
        <span className={`font-medium ${product.inStock ? "text-green-600" : "text-red-600"}`}>
          {product.inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      {/* Features */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-4">Key Features</h3>
          <div className="grid gap-3">
            {product.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quantity & Actions */}
      <div className="space-y-6">
        {/* Quantity Selector */}
        <div className="flex items-center gap-4">
          <label className="font-medium">Quantity:</label>
          <div className="flex items-center border rounded-lg">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              -
            </Button>
            <span className="px-4 py-2 font-medium">{quantity}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setQuantity(quantity + 1)}
              disabled={quantity >= 10}
            >
              +
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            size="lg"
            className="flex-1"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            leftIcon={<ShoppingCart className="h-5 w-5" />}
          >
            Add to Cart
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            onClick={() => setIsWishlisted(!isWishlisted)}
          >
            <Heart className={`h-5 w-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            onClick={handleShare}
          >
            <Share2 className="h-5 w-5" />
          </Button>
        </div>

        {/* Buy Now Button */}
        <Button
          variant="gradient"
          size="lg"
          className="w-full"
          disabled={!product.inStock}
        >
          Buy Now - ${(product.price * quantity).toFixed(2)}
        </Button>
      </div>

      {/* Guarantees */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center gap-3 p-4 border rounded-lg">
          <Truck className="h-6 w-6 text-blue-500" />
          <div>
            <p className="font-medium">Free Shipping</p>
            <p className="text-sm text-muted-foreground">On orders over $99</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-4 border rounded-lg">
          <Shield className="h-6 w-6 text-green-500" />
          <div>
            <p className="font-medium">2 Year Warranty</p>
            <p className="text-sm text-muted-foreground">Full coverage</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-4 border rounded-lg">
          <RefreshCw className="h-6 w-6 text-purple-500" />
          <div>
            <p className="font-medium">30-Day Returns</p>
            <p className="text-sm text-muted-foreground">Money back guarantee</p>
          </div>
        </div>
      </div>
    </div>
  )
} 