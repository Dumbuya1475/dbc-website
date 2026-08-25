import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/auth"
import { supabaseAdmin } from "@/lib/supabase"

// GET /api/blog/[id]
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { data: post, error } = await supabaseAdmin
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .single()

  if (error || !post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  return NextResponse.json(post)
}

// PUT /api/blog/[id] — update post
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const deny = await requireAdmin()
  if (deny) return deny

  const { id } = await params
  const body = await request.json()

  // Get existing post to check published status
  const { data: existing } = await supabaseAdmin
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .single()

  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const publishedAt = body.published && !existing.published_at ? new Date().toISOString() : existing.published_at

  const { data: updatedPost, error } = await supabaseAdmin
    .from("blog_posts")
    .update({
      title: body.title ?? existing.title,
      excerpt: body.excerpt ?? existing.excerpt,
      content: body.content ?? existing.content,
      featured_image: body.featured_image ?? existing.featured_image,
      author: body.author ?? existing.author,
      category: body.category ?? existing.category,
      tags: body.tags ?? existing.tags,
      published: body.published ?? existing.published,
      published_at: publishedAt,
    })
    .eq("id", id)
    .select()
    .single()

  if (error) {
    console.error("Error updating blog post:", error)
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  return NextResponse.json(updatedPost)
}

// DELETE /api/blog/[id]
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const deny = await requireAdmin()
  if (deny) return deny

  const { id } = await params

  const { error } = await supabaseAdmin
    .from("blog_posts")
    .delete()
    .eq("id", id)

  if (error) {
    console.error("Error deleting blog post:", error)
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  return NextResponse.json({ success: true })
}
