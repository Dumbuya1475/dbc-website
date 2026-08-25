"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Calendar, BookOpen, Sparkles, Plus, Pencil, Trash2, Loader2, AlertCircle } from "lucide-react"
import { format } from "date-fns"
import { adminApiFetch } from "@/lib/admin-api"
import type { BlogPost } from "@/lib/data"

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    adminApiFetch("/api/blog")
      .then((r) => r.json())
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setError("Failed to load posts."))
      .finally(() => setLoading(false))
  }, [])

  const published = posts.filter((post) => post.published).length
  const drafts = posts.length - published

  async function handleDelete(id: string) {
    if (!confirm("Delete this post?")) return
    const res = await adminApiFetch(`/api/blog/${id}`, { method: "DELETE" })
    if (res.ok) setPosts((prev) => prev.filter((post) => post.id !== id))
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-primary mb-1">Activities Manager</h1>
          <p className="text-slate-500 text-sm">
            {posts.length} total · <span className="text-green-600 font-bold">{published} published</span> · <span className="text-slate-400">{drafts} drafts</span>
          </p>
        </div>
        <Link href="/admin/blog/new" className="flex items-center gap-2 bg-secondary text-primary px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-secondary/90 transition-colors shadow-md">
          <Plus className="w-4 h-4" /> New Post
        </Link>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm mb-8">
        <div className="flex items-start gap-3 mb-4">
          <div className="rounded-2xl bg-secondary/10 p-3 text-secondary">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-primary">Website content overview</h2>
            <p className="text-sm text-slate-500 mt-1">Manage the blog posts that power the public site. Publish, edit, or remove stories from one place.</p>
          </div>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-7 h-7 animate-spin text-secondary" />
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {posts.map((post) => (
              <div key={post.id} className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${post.published ? "bg-green-50 text-green-600" : "bg-slate-100 text-slate-500"}`}>
                    {post.published ? "Published" : "Draft"}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">{post.category}</span>
                </div>
                <h3 className="font-extrabold text-primary text-sm leading-snug">{post.title}</h3>
                <p className="text-slate-500 text-sm mt-2 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-2 mt-4 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" />
                  {format(new Date(post.created_at), "MMM d, yyyy")}
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <Link href={`/admin/blog/${post.id}/edit`} className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-primary border border-slate-200 hover:bg-slate-50">
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </Link>
                  <button onClick={() => handleDelete(post.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-red-600 border border-red-200 hover:bg-red-50">
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <BookOpen className="w-10 h-10 mx-auto text-slate-400 mb-3" />
        <h3 className="text-lg font-extrabold text-primary">Need a different content source?</h3>
        <p className="text-sm text-slate-500 mt-2">Point <span className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border">NEXT_PUBLIC_ADMIN_API_BASE_URL</span> at your Render backend to use the same panel against a separate API host.</p>
      </div>
    </div>
  )
}
