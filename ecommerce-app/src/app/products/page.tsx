import Link from "next/link"
import Image from "next/image"
import { Metadata } from "next"
import { draftMode } from "next/headers"
import { getSanityClient, sanityClient } from "@/lib/sanity"
import { PRODUCTS_LIST_QUERY } from "@/lib/queries"
import { urlFor } from "@/lib/sanity"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our latest products.",
}

export const revalidate = 600

interface CMSProduct {
  id: string
  name: string
  slug: string
  description?: string
  price: number
  brand?: string
  category?: string
  images?: { asset?: any }[]
  rating?: number
}

function getImageUrl(image: any, width = 600, height = 600) {
  try {
    return urlFor(image).width(width).height(height).fit("crop").url()
  } catch {
    return "/api/placeholder/600/600"
  }
}

export default async function ProductsPage() {
  const isPreview = draftMode().isEnabled
  const client = isPreview ? getSanityClient(true) : sanityClient

  let products: CMSProduct[] = []
  try {
    products = await client.fetch(PRODUCTS_LIST_QUERY)
  } catch {
    products = []
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-10 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((p) => {
          const image = p.images?.[0]?.asset ? getImageUrl(p.images[0]) : "/api/placeholder/300/300"
          return (
            <Card key={p.id} className="group overflow-hidden">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={image}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-4 space-y-3">
                <Link href={`/products/${p.slug}`} className="block">
                  <h2 className="font-semibold text-lg line-clamp-2 hover:text-primary transition-colors">
                    {p.name}
                  </h2>
                </Link>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">${p.price.toFixed(2)}</span>
                  <Button asChild size="sm">
                    <Link href={`/products/${p.slug}`}>View</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
        {products.length === 0 && (
          <div className="col-span-full text-sm text-muted-foreground">
            No products available. Configure Sanity env variables to load CMS data.
          </div>
        )}
      </div>
    </div>
  )
} 