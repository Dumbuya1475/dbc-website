import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/auth"
import { getAllImages, getVisibleImages, saveGalleryData, type GalleryImage } from "@/lib/data"

// GET /api/gallery — fetch all images (public uses visible=true, admin fetches all)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const adminOnly = searchParams.get("all") === "true"

  const images = adminOnly ? getAllImages() : getVisibleImages()
  return NextResponse.json(images)
}

// POST /api/gallery — add image entry (admin)
export async function POST(request: Request) {
  const deny = await requireAdmin()
  if (deny) return deny

  const body = await request.json()
  const images = getAllImages()
  const newImage: GalleryImage = {
    id: body.id || `img_${Date.now()}`,
    src: body.src,
    alt: body.alt || body.caption || "Gallery image",
    caption: body.caption || "",
    subcaption: body.subcaption || undefined,
    category: body.category || "community",
    visible: body.visible ?? true,
    uploadedAt: new Date().toISOString(),
  }

  saveGalleryData({ images: [newImage, ...images] })
  return NextResponse.json(newImage, { status: 201 })
}
