import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/auth"
import { supabaseAdmin } from "@/lib/supabase"

// PUT /api/gallery/[id] — update image (visibility, caption, category)
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const deny = await requireAdmin()
  if (deny) return deny

  const { id } = await params
  const body = await request.json()
  const allowed = ["visible", "caption", "subcaption", "category", "alt"]
  const updates: Record<string, unknown> = {}
  
  for (const key of allowed) {
    if (key in body) {
      // Map frontend field names to database column names
      const dbKey = key === "alt" ? "alt" : key
      updates[dbKey] = body[key]
    }
  }

  const { data: updatedImage, error } = await supabaseAdmin
    .from("gallery_images")
    .update(updates)
    .eq("id", id)
    .select()
    .single()

  if (error) {
    console.error("Error updating gallery image:", error)
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  return NextResponse.json(updatedImage)
}

// DELETE /api/gallery/[id] — remove image (and from Supabase Storage if applicable)
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const deny = await requireAdmin()
  if (deny) return deny

  const { id } = await params

  const { error } = await supabaseAdmin
    .from("gallery_images")
    .delete()
    .eq("id", id)

  if (error) {
    console.error("Error deleting gallery image:", error)
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  return NextResponse.json({ success: true })
}
