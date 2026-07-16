import { GalleryPageClient } from "@/components/gallery-page"
import { getVisibleImages } from "@/lib/data"

const CATEGORY_ORDER = ["community", "education", "children", "health", "field-work"] as const

const CATEGORY_LABELS: Record<(typeof CATEGORY_ORDER)[number], string> = {
  community: "Community",
  education: "Education",
  children: "Children",
  health: "Health",
  "field-work": "Field Work",
}

export const dynamic = "force-dynamic"

export default function GalleryPage() {
  const images = getVisibleImages()

  const sections = CATEGORY_ORDER.map((category) => {
    const categoryImages = images.filter((image) => image.category === category)

    return {
      id: category,
      title: CATEGORY_LABELS[category],
      footnote: `${categoryImages.length} image${categoryImages.length === 1 ? "" : "s"} in this section`,
      images: categoryImages.map((image) => ({
        src: image.src,
        alt: image.alt,
        caption: image.caption,
        location: image.subcaption,
      })),
    }
  }).filter((section) => section.images.length > 0)

  return <GalleryPageClient sections={sections} />
}
