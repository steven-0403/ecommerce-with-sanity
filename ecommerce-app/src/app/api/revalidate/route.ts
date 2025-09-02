import { NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get("secret")

  if (!secret || secret !== process.env.SANITY_PREVIEW_SECRET) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 })
  }

  try {
    const body = await request.json().catch(() => null)
    const slug = body?.slug as string | undefined

    // Revalidate product listing and specific product page if provided
    revalidatePath("/products")
    if (slug) revalidatePath(`/products/${slug}`)

    return NextResponse.json({ revalidated: true, now: Date.now() })
  } catch (err) {
    return NextResponse.json({ error: "Revalidation failed" }, { status: 500 })
  }
} 