"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ThumbsUp, ThumbsDown, Flag } from "lucide-react"

interface Review {
  id: string
  userName: string
  rating: number
  title: string
  content: string
  date: string
  verified: boolean
  helpful: number
  unhelpful: number
}

interface ProductReviewsProps {
  productId: string
}

export function ProductReviews({ productId }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [showWriteReview, setShowWriteReview] = useState(false)
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "rating" | "helpful">("newest")

  useEffect(() => {
    async function load() {
      try {
        // We pass slug using productId for now when pages build the API URL
        const res = await fetch(`/api/products/reviews?slug=${encodeURIComponent(productId)}`)
        const data = await res.json()
        const mapped: Review[] = (data.reviews || []).map((r: any) => ({
          id: r._id,
          userName: r.userName,
          rating: r.rating,
          title: r.title ?? "",
          content: r.content ?? "",
          date: r.publishedAt ?? new Date().toISOString(),
          verified: Boolean(r.verified),
          helpful: r.helpful ?? 0,
          unhelpful: r.unhelpful ?? 0,
        }))
        setReviews(mapped)
      } catch {
        setReviews([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [productId])

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0
    return reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
  }, [reviews])

  const ratingDistribution = useMemo(() => {
    if (!reviews.length) return [5,4,3,2,1].map(r => ({ rating: r, count: 0, percentage: 0 }))
    return [5, 4, 3, 2, 1].map(rating => ({
      rating,
      count: reviews.filter(r => r.rating === rating).length,
      percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100
    }))
  }, [reviews])

  const sortedReviews = useMemo(() => {
    const list = [...reviews]
    switch (sortBy) {
      case "newest":
        return list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      case "oldest":
        return list.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      case "rating":
        return list.sort((a, b) => b.rating - a.rating)
      case "helpful":
        return list.sort((a, b) => b.helpful - a.helpful)
      default:
        return list
    }
  }, [reviews, sortBy])

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Customer Reviews</h2>
        <Button onClick={() => setShowWriteReview(!showWriteReview)}>
          Write a Review
        </Button>
      </div>

      {/* Review Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Average Rating */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">
                {averageRating.toFixed(1)}
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-6 w-6 ${
                      i < Math.floor(averageRating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-muted-foreground">
                {loading ? "Loading..." : `Based on ${reviews.length} reviews`}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Rating Distribution */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-3">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center gap-3">
                  <span className="text-sm font-medium w-8">{rating}★</span>
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-8">{count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sort Options */}
      <div className="flex items-center gap-4">
        <span className="font-medium">Sort by:</span>
        <div className="flex gap-2">
          {[
            { value: "newest", label: "Newest" },
            { value: "oldest", label: "Oldest" },
            { value: "rating", label: "Rating" },
            { value: "helpful", label: "Most Helpful" },
          ].map((option) => (
            <Button
              key={option.value}
              variant={sortBy === option.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSortBy(option.value as typeof sortBy)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {sortedReviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* Review Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{review.userName}</span>
                      {review.verified && (
                        <Badge variant="success" className="text-xs">
                          Verified Purchase
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Flag className="h-4 w-4" />
                  </Button>
                </div>

                {/* Review Content */}
                <div>
                  <h4 className="font-semibold mb-2">{review.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {review.content}
                  </p>
                </div>

                {/* Review Actions */}
                <div className="flex items-center gap-4 pt-2 border-t">
                  <span className="text-sm text-muted-foreground">
                    Was this helpful?
                  </span>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="gap-1">
                      <ThumbsUp className="h-4 w-4" />
                      {review.helpful}
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-1">
                      <ThumbsDown className="h-4 w-4" />
                      {review.unhelpful}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Write Review Form - future enhancement */}
      {showWriteReview && (
        <Card>
          <CardHeader>
            <CardTitle>Write a Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Coming soon</p>
              <div className="flex gap-2">
                <Button onClick={() => setShowWriteReview(false)} variant="outline">Close</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
} 