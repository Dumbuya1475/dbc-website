import { activities } from "@/lib/activities-data"
import { Calendar, Images, BookOpen, Eye, EyeOff, BarChart3, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export const dynamic = "force-dynamic"

export default async function AdminDashboard() {
  const publishedActivities = activities.filter((activity) => activity.published)
  const visibleActivities = publishedActivities.length
  const hiddenActivities = activities.length - visibleActivities
  const latestActivities = [...publishedActivities].sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 4)
  const categoryCount = new Set(activities.map((activity) => activity.category)).size

  const stats = [
    {
      label: "Total Activities",
      value: activities.length,
      sub: `${visibleActivities} published · ${hiddenActivities} hidden`,
      icon: Images,
      color: "text-secondary",
      bg: "bg-secondary/10",
      href: "/admin/blog",
    },
    {
      label: "Activity Categories",
      value: categoryCount,
      sub: "Health, Education, Protection, and Empowerment",
      icon: BookOpen,
      color: "text-coral",
      bg: "bg-accent/10",
      href: "/admin/blog",
    },
    {
      label: "Featured on Site",
      value: visibleActivities,
      sub: "Activities currently live",
      icon: Eye,
      color: "text-primary",
      bg: "bg-primary/10",
      href: "/activities",
    },
    {
      label: "Most Recent",
      value: latestActivities.length,
      sub: "Latest activity updates ready for review",
      icon: BarChart3,
      color: "text-secondary",
      bg: "bg-secondary/10",
      href: "/admin/blog",
    },
  ]

  return (
    <div className="p-6 md:p-10 max-w-5xl">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-primary mb-1">Dashboard</h1>
        <p className="text-slate-500">Manage the public website content around activities, gallery, and field updates.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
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
              Activities Overview
            </h2>
            <Link href="/activities" className="text-xs text-secondary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Manage <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <p className="text-sm text-slate-500 mb-5">
            <strong className="text-secondary">{visibleActivities}</strong> activities are currently live on the public site.
          </p>
          <Link
            href="/activities"
            className="block w-full text-center bg-primary text-white py-2.5 rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors"
          >
            View Activities
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-extrabold text-primary flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-accent" />
              Activity Categories
            </h2>
            <Link href="/admin/blog" className="text-xs text-secondary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Manage <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <p className="text-sm text-slate-500 mb-5">
            <strong className="text-primary">{categoryCount}</strong> content categories are being used across the site.
          </p>
          <Link
            href="/activities"
            className="block w-full text-center bg-secondary text-primary py-2.5 rounded-xl font-bold text-sm hover:bg-secondary/90 transition-colors"
          >
            Open Public Activities
          </Link>
        </div>
      </div>

      {/* Recent activities */}
      {latestActivities.length > 0 && (
        <div className="mt-6 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-extrabold text-primary">Recent Activities</h2>
            <Link href="/activities" className="text-xs text-secondary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              All Activities <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {latestActivities.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 py-3 border-b border-slate-50 last:border-0">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-primary text-sm truncate">{activity.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{activity.category} · {new Date(activity.date).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {activity.published ? (
                    <span className="flex items-center gap-1 bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                      <Eye className="w-3 h-3" /> Live
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                      <EyeOff className="w-3 h-3" /> Draft
                    </span>
                  )}
                  <Link
                    href={`/activities/${activity.slug}`}
                    className="text-xs text-secondary font-bold hover:underline"
                  >
                    View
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
