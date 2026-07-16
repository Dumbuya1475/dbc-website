"use client"

import Link from "next/link"
import { Calendar, ExternalLink, BookOpen, Sparkles } from "lucide-react"
import { format } from "date-fns"
import { activities } from "@/lib/activities-data"

export default function AdminBlogPage() {
  const published = activities.filter((activity) => activity.published).length
  const drafts = activities.length - published

  return (
    <div className="p-6 md:p-10 max-w-6xl">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-primary mb-1">Activities Manager</h1>
          <p className="text-slate-500 text-sm">
            {activities.length} total · <span className="text-green-600 font-bold">{published} published</span> · <span className="text-slate-400">{drafts} ready for review</span>
          </p>
        </div>
        <Link href="/activities" className="flex items-center gap-2 bg-secondary text-primary px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-secondary/90 transition-colors shadow-md">
          <ExternalLink className="w-4 h-4" /> View Public Activities
        </Link>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm mb-8">
        <div className="flex items-start gap-3 mb-4">
          <div className="rounded-2xl bg-secondary/10 p-3 text-secondary">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-primary">Website content overview</h2>
            <p className="text-sm text-slate-500 mt-1">This section reflects the live activities pages on the public site, including featured stories, media, and program updates.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {activities.map((activity) => (
            <div key={activity.id} className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${activity.published ? "bg-green-50 text-green-600" : "bg-slate-100 text-slate-500"}`}>
                  {activity.published ? "Published" : "Draft"}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">{activity.category}</span>
              </div>
              <h3 className="font-extrabold text-primary text-sm leading-snug">{activity.title}</h3>
              <p className="text-slate-500 text-sm mt-2 line-clamp-2">{activity.excerpt}</p>
              <div className="flex items-center gap-2 mt-4 text-xs text-slate-400">
                <Calendar className="w-3 h-3" />
                {format(new Date(activity.date), "MMM d, yyyy")}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <BookOpen className="w-10 h-10 mx-auto text-slate-400 mb-3" />
        <h3 className="text-lg font-extrabold text-primary">Content management is ready for the next step</h3>
        <p className="text-sm text-slate-500 mt-2">Use the public activities pages as the main content hub for stories, outreach updates, and partner media.</p>
      </div>
    </div>
  )
}
