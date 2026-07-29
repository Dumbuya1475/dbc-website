import { GalleryPageClient } from "@/components/gallery-page"
import { getVisibleImages } from "@/lib/data"

export const dynamic = "force-dynamic"

export default function GalleryPage() {
  const images = getVisibleImages()

  // Preferred order for known categories; include any extra folders discovered
  const KNOWN_ORDER = ["community", "education", "children", "health", "field-work"]
  const KNOWN_LABELS: Record<string, string> = {
    community: "Community",
    education: "Education",
    children: "Children",
    health: "Health",
    "field-work": "Field Work",
  }

  const categoriesSet = new Set(images.map((i) => i.category))
  const extraCategories = Array.from(categoriesSet).filter((c) => !KNOWN_ORDER.includes(c)).sort()
  const orderedCategories = [
    ...KNOWN_ORDER.filter((c) => categoriesSet.has(c)),
    ...extraCategories,
  ]

  const sections = orderedCategories
    .map((category) => {
      const categoryImages = images.filter((image) => image.category === category)
      if (categoryImages.length === 0) return null

      return {
        id: category,
        title: KNOWN_LABELS[category] ?? category.replace(/[-_]/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase()),
        footnote: `${categoryImages.length} image${categoryImages.length === 1 ? "" : "s"} in this section`,
        images: categoryImages.map((image) => ({
          src: image.src,
          alt: image.alt,
          caption: image.caption,
          location: image.subcaption,
        })),
      }
    })
    .filter(Boolean) as Parameters<typeof GalleryPageClient>[0]["sections"]

  return <GalleryPageClient sections={sections} />
}
