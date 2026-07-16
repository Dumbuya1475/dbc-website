import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Calendar, MapPin, Users } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { notFound } from "next/navigation"
import { activities } from "@/lib/activities-data"
import ActivityMediaGallery from "@/components/activity-media-gallery"

export const dynamic = "force-dynamic"

export default async function ActivityDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const activity = activities.find((item) => item.slug === slug && item.published)

  if (!activity) notFound()

  const allActivities = activities.filter((item) => item.published)
  const currentIdx = allActivities.findIndex((p) => p.slug === slug)
  const prevActivity = currentIdx < allActivities.length - 1 ? allActivities[currentIdx + 1] : null
  const nextActivity = currentIdx > 0 ? allActivities[currentIdx - 1] : null
  const descriptionParagraphs = activity.description
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
  const descriptionSentences = activity.description
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
  const inlineMedia = activity.media.filter((item) => item.type === "image").slice(0, 2)
  const narrativeBlocks = [
    {
      label: "What happened",
      title: "Activity overview",
      text:
        descriptionSentences.slice(0, 2).join(" ") ||
        `${activity.title} brought together children, families, and community partners for practical support and shared learning.`,
      media: inlineMedia[0] ?? null,
    },
    {
      label: "What we did",
      title: "Hands-on support",
      text:
        descriptionSentences.slice(2, 4).join(" ") ||
        "Our team worked directly with participants through outreach, discussion, encouragement, and follow-up so the activity could have a lasting impact.",
      media: inlineMedia[1] ?? null,
    },
    {
      label: "Why it matters",
      title: "Community impact",
      text:
        descriptionSentences.slice(4).join(" ") ||
        "These moments help strengthen trust, build awareness, and create a stronger foundation for future community work.",
      media: null,
    },
  ].filter((block) => block.text.length > 0)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* ── Featured Image Hero ── */}
      <div className="relative h-[55vh] min-h-[420px] overflow-hidden mt-20">
        <img src={activity.media[0]?.src || "/placeholder.jpg"} alt={activity.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-secondary text-primary text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">{activity.category}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight max-w-3xl">{activity.title}</h1>
        </div>
      </div>

      {/* ── Article ── */}
      <article className="max-w-4xl mx-auto px-6 py-16">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 font-bold uppercase tracking-wider mb-10 pb-10 border-b border-slate-200">
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-secondary" />
            {format(new Date(activity.date), "MMMM d, yyyy")}
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-secondary" />
            Sierra Leone
          </span>
        </div>

        {/* Description */}
        <div className="max-w-3xl mb-16">
          <p className="text-xl text-slate-500 leading-relaxed italic border-l-4 border-secondary pl-6">
            {activity.excerpt}
          </p>
        </div>

        {/* Main narrative */}
        <div className="space-y-12 mb-16">
          {narrativeBlocks.map((block, index) => {
            return (
              <section
                key={`${activity.slug}-narrative-${index}`}
                className="space-y-6"
              >
                <div className="max-w-3xl space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">{block.label}</p>
                  <h2 className="text-3xl font-extrabold text-primary leading-tight">{block.title}</h2>
                  <p className="text-slate-600 leading-relaxed text-lg">{block.text}</p>
                  {index === 0 && descriptionParagraphs.length > 0 && (
                    <div className="space-y-4 pt-2">
                      {descriptionParagraphs.slice(1).map((paragraph, paragraphIndex) => (
                        <p key={`${activity.slug}-extra-${paragraphIndex}`} className="text-slate-600 leading-relaxed text-lg">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                {block.media && (
                  <figure className="max-w-3xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg">
                    <img src={block.media.src} alt={block.media.caption} className="h-[320px] w-full object-cover" />
                    {/* <figcaption className="p-5">
                      <p className="font-semibold text-primary">{block.media.caption}</p>
                      <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">Photo by {block.media.partner}</p>
                    </figcaption> */}
                  </figure>
                )}
              </section>
            )
          })}
        </div>

        {/* Media Gallery */}
        {activity.media.length > 0 && (
          <div className="my-16">
            <h2 className="text-3xl font-extrabold text-primary mb-10 flex items-center gap-3">Activity Photos & Videos</h2>
            <ActivityMediaGallery media={activity.media} />
          </div>
        )}

        {/* Partner Credits */}
        {activity.media.length > 0 && (
          <div className="bg-slate-50 rounded-2xl p-8 my-16 border border-slate-200">
            <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-secondary" />
              Partners & Contributors
            </h3>
            <div className="flex flex-wrap gap-3">
              {Array.from(new Set(activity.media.map((m) => m.partner))).map((partner) => (
                <span key={partner} className="bg-secondary/10 text-primary px-4 py-2 rounded-full font-semibold text-sm">{partner}</span>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* ── Activity Navigation ── */}
      {(prevActivity || nextActivity) && (
        <div className="max-w-4xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-2 gap-4">
            {prevActivity ? (
              <Link href={`/activities/${prevActivity.slug}`} className="group bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Previous</div>
                  <div className="text-sm font-bold text-primary truncate">{prevActivity.title}</div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextActivity ? (
              <Link href={`/activities/${nextActivity.slug}`} className="group bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3 text-right col-start-2">
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Next</div>
                  <div className="text-sm font-bold text-primary truncate">{nextActivity.title}</div>
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      )}

      {/* ── CTA ── */}
      <section className="bg-primary py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">Support Our Mission</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">Every contribution helps us reach more children and families across Sierra Leone.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="/#donate" className="bg-secondary text-primary px-8 py-3 rounded-full font-bold hover:bg-secondary/90 transition-colors">Donate Now</a>
            <Link href="/activities" className="bg-white/10 text-white px-8 py-3 rounded-full font-bold hover:bg-white/20 transition-colors">More Activities</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
