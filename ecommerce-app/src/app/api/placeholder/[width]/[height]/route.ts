import { NextRequest, NextResponse } from "next/server"

export const runtime = "edge"

interface PlaceholderProps {
  params: {
    width: string
    height: string
  }
}

export async function GET(request: NextRequest, { params }: PlaceholderProps) {
  const w = Number(params.width) || 300
  const h = Number(params.height) || 300

  // Clamp dimensions to reasonable limits
  const width = Math.min(Math.max(w, 16), 2048)
  const height = Math.min(Math.max(h, 16), 2048)

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f3f4f6"/>
      <stop offset="100%" stop-color="#e5e7eb"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="system-ui, sans-serif" font-size="${Math.max(12, Math.floor(Math.min(width, height) / 12))}">
    ${width}×${height}
  </text>
</svg>`

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  })
} 