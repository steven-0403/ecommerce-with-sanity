import { NextRequest, NextResponse } from "next/server"
import { draftMode } from "next/headers"

export const runtime = "nodejs"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get("secret")
  const slug = searchParams.get("slug") || "/"

  if (!secret || secret !== process.env.SANITY_PREVIEW_SECRET) {
    return NextResponse.json({ error: "Invalid preview secret" }, { status: 401 })
  }

  draftMode().enable()
  const res = NextResponse.redirect(new URL(slug, request.url))
  res.cookies.set("__prerender_bypass", "1")
  return res
}

export async function DELETE(request: NextRequest) {
  draftMode().disable()
  return NextResponse.json({ disabled: true })
} 