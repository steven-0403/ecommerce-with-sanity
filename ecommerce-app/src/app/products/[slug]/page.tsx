import { Metadata } from "next"
import { notFound } from "next/navigation"
import { draftMode } from "next/headers"
import { ProductGallery } from "@/components/product/product-gallery"
import { ProductInfo } from "@/components/product/product-info"
import { ProductReviews } from "@/components/product/product-reviews"
import { RelatedProducts } from "@/components/product/related-products"
import { getSanityClient, sanityClient } from "@/lib/sanity"
import { PRODUCT_BY_SLUG_QUERY, PRODUCT_SLUGS_QUERY, RELATED_PRODUCTS_QUERY } from "@/lib/queries"
import { urlFor } from "@/lib/sanity"

export const revalidate = 1800 // ISR for product pages

interface ProductPageProps {
  params: { slug: string }
}

type CMSProduct = {
  id: string
  name: string
  slug: string
  description: string
  price: number
  category?: string
  brand?: string
  images?: { asset?: any }[]
  inStock?: boolean
  rating?: number
  reviewCount?: number
  features?: string[]
}

async function fetchProduct(slug: string, preview: boolean): Promise<CMSProduct | null> {
  try {
    const client = preview ? getSanityClient(true) : sanityClient
    const product = await client.fetch(CMSProductBySlug, { slug })
    return product ?? null
  } catch {
    return null
  }
}

const CMSProductBySlug = PRODUCT_BY_SLUG_QUERY

export async function generateStaticParams() {
  try {
    const slugs: { slug: string }[] = await sanityClient.fetch(PRODUCT_SLUGS_QUERY)
    return slugs.map(({ slug }) => ({ slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const isPreview = draftMode().isEnabled
  const product: CMSProduct | null = await fetchProduct(params.slug, isPreview)
  if (!product) return { title: "Product Not Found" }

  const imageUrl = product.images?.[0] ? urlFor(product.images[0]).width(800).height(600).url() : undefined

  return {
    title: `${product.name}${product.category ? ` - ${product.category}` : ""}`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: imageUrl ? [{ url: imageUrl, width: 800, height: 600, alt: product.name }] : [],
    },
    other: {
      "product:price:amount": product.price?.toString?.() ?? "",
      "product:price:currency": "USD",
      "product:availability": product.inStock ? "in stock" : "out of stock",
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const isPreview = draftMode().isEnabled
  const product = await fetchProduct(params.slug, isPreview)
  if (!product) notFound()

  const images = (product.images || []).map((img: any) => urlFor(img).width(1000).height(1000).fit("crop").url())

  // Fetch related products from Sanity by category (excluding current)
  let relatedProducts = [] as { id: string; name: string; price: number; image: string; rating: number; slug?: string }[]
  try {
    const client = isPreview ? getSanityClient(true) : sanityClient
    const results: Array<{ id: string; name: string; slug: string; price: number; rating?: number; images?: { asset?: any }[] }> = await client.fetch(RELATED_PRODUCTS_QUERY, { slug: params.slug })
    relatedProducts = results.map((p) => ({
      id: p.slug || p.id,
      name: p.name,
      price: p.price,
      rating: p.rating ?? 4.5,
      image: p.images?.[0]?.asset ? urlFor(p.images[0]).width(600).height(600).url() : "/api/placeholder/300/300",
      slug: p.slug,
    }))
  } catch {}

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <ProductGallery images={images} productName={product.name} />
        <ProductInfo product={{
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          category: product.category || "",
          brand: product.brand || "",
          inStock: product.inStock ?? true,
          rating: product.rating ?? 4.8,
          reviewCount: product.reviewCount ?? 0,
          features: product.features ?? [],
        }} />
      </div>
      <ProductReviews productId={product.id} />
      <RelatedProducts products={relatedProducts} />
    </div>
  )
} 