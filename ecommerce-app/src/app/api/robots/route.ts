export const runtime = "edge"

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://modern-ecommerce-pro.vercel.app"
  const content = `User-agent: *\nAllow: /\nDisallow: /dashboard\nDisallow: /api\nSitemap: ${baseUrl}/sitemap.xml\n`
  return new Response(content, { headers: { "Content-Type": "text/plain" } })
} 