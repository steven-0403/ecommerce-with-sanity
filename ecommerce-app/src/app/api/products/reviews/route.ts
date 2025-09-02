import { NextRequest, NextResponse } from "next/server"
import { getSanityClient } from "@/lib/sanity"
import { PRODUCT_REVIEWS_BY_SLUG_QUERY } from "@/lib/queries"

export const runtime = "edge"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get("slug")

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 })
  }

  try {
    const client = getSanityClient(false)
    const reviews = await client.fetch(PRODUCT_REVIEWS_BY_SLUG_QUERY, { slug })
    return NextResponse.json({ reviews })
  } catch (err) {
    return NextResponse.json({ error: "Failed to load reviews" }, { status: 500 })
  }
} 