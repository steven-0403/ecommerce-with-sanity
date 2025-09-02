import { NextRequest } from "next/server"
import { sanityClient } from "@/lib/sanity"
import { PRODUCT_SLUGS_QUERY } from "@/lib/queries"

export const runtime = "nodejs"

export async function GET(_req: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://modern-ecommerce-pro.vercel.app"
  const slugs: { slug: string }[] = await sanityClient.fetch(PRODUCT_SLUGS_QUERY)

  const urls = [
    `${baseUrl}/`,
    `${baseUrl}/products`,
    ...slugs.map((s) => `${baseUrl}/products/${s.slug}`),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
  urls.map((url) => `<url><loc>${url}</loc></url>`).join("") +
  `</urlset>`

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  })
} 