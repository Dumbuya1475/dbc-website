"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Images, BookOpen, Eye, EyeOff, BarChart3, ArrowRight, FileText, Layers3, Loader2, AlertCircle } from "lucide-react"
import { adminApiFetch } from "@/lib/admin-api"
import type { BlogPost, GalleryImage } from "@/lib/data"

export const dynamic = "force-dynamic"

export default function AdminDashboard() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    Promise.all([
      adminApiFetch("/api/blog").then((response) => response.json()),
      adminApiFetch("/api/gallery?all=true").then((response) => response.json()),
    ])
      .then(([blogData, galleryData]) => {
        setPosts(Array.isArray(blogData) ? blogData : [])
        setGalleryImages(Array.isArray(galleryData) ? galleryData : [])
      })
      .catch(() => setError("Failed to load admin data."))
      .finally(() => setLoading(false))
  }, [])

  const publishedPosts = useMemo(() => posts.filter((post) => post.published), [posts])
  const visibleImages = useMemo(() => galleryImages.filter((image) => image.visible), [galleryImages])
  const latestPosts = useMemo(() => [...posts].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at)).slice(0, 4), [posts])
  const postCategoryCount = useMemo(() => new Set(posts.map((post) => post.category)).size, [posts])
  const imageCategoryCount = useMemo(() => new Set(galleryImages.map((image) => image.category)).size, [galleryImages])

  const stats = [
    {
      label: "Total Posts",
      value: posts.length,
      sub: `${publishedPosts.length} published · ${posts.length - publishedPosts.length} drafts`,
      icon: FileText,
      color: "text-secondary",
      bg: "bg-secondary/10",
      href: "/admin/blog",
    },
    {
      label: "Post Categories",
      value: postCategoryCount,
      sub: "Blog taxonomy groups in use",
      icon: BookOpen,
      color: "text-coral",
      bg: "bg-accent/10",
      href: "/admin/blog",
    },
    {
      label: "Gallery Images",
      value: galleryImages.length,
      sub: `${visibleImages.length} visible to visitors`,
      icon: Eye,
      color: "text-primary",
      bg: "bg-primary/10",
      href: "/admin/gallery",
    },
    {
      label: "Gallery Categories",
      value: imageCategoryCount,
      sub: "Media organized by program area",
      icon: Layers3,
      color: "text-secondary",
      bg: "bg-secondary/10",
      href: "/admin/gallery",
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-secondary animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6 md:p-10 max-w-5xl">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 md:p-10 max-w-5xl">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-primary mb-1">Dashboard</h1>
        <p className="text-slate-500">Manage the public website content around activities, gallery, and field updates.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-10">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
              <div className={`inline-flex p-2.5 rounded-xl ${stat.bg} mb-4`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-3xl font-extrabold text-primary mb-1">{stat.value}</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</div>
              <div className="text-xs text-slate-400 mt-1">{stat.sub}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-extrabold text-primary flex items-center gap-2">
              <Images className="w-4 h-4 text-secondary" />
              Gallery Overview
            </h2>
            <Link href="/admin/gallery" className="text-xs text-secondary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Manage <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <p className="text-sm text-slate-500 mb-5">
            <strong className="text-secondary">{visibleImages.length}</strong> images are currently visible on the public site.
          </p>
          <Link
            href="/admin/gallery"
            className="block w-full text-center bg-primary text-white py-2.5 rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors"
          >
            Open Gallery Manager
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-extrabold text-primary flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-accent" />
              Blog Manager
            </h2>
            <Link href="/admin/blog" className="text-xs text-secondary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Manage <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <p className="text-sm text-slate-500 mb-5">
            <strong className="text-primary">{publishedPosts.length}</strong> posts are published and ready for public viewing.
          </p>
          <Link
            href="/admin/blog"
            className="block w-full text-center bg-secondary text-primary py-2.5 rounded-xl font-bold text-sm hover:bg-secondary/90 transition-colors"
          >
            Open Blog Manager
          </Link>
        </div>
      </div>

      {/* Recent posts */}
      {latestPosts.length > 0 && (
        <div className="mt-6 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-extrabold text-primary">Recent Posts</h2>
            <Link href="/admin/blog" className="text-xs text-secondary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              All Posts <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {latestPosts.map((post) => (
              <div key={post.id} className="flex items-center gap-4 py-3 border-b border-slate-50 last:border-0">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-primary text-sm truncate">{post.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{post.category} · {new Date(post.created_at).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {post.published ? (
                    <span className="flex items-center gap-1 bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                      <Eye className="w-3 h-3" /> Live
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                      <EyeOff className="w-3 h-3" /> Draft
                    </span>
                  )}
                  <Link
                    href={`/admin/blog/${post.id}/edit`}
                    className="text-xs text-secondary font-bold hover:underline"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
