import { existsSync, readdirSync } from "fs"
import path from "path"
import { GalleryPageClient } from "@/components/gallery-page"

export const dynamic = "force-dynamic"

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".heic"])

type GalleryImage = {
  src: string
  alt: string
  caption?: string
  location?: string
}

function humanizeFolderName(name: string) {
  return name.replace(/[-_]/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
}

function listImages(relativePath: string[]): GalleryImage[] {
  const folderPath = path.join(process.cwd(), "public", ...relativePath)
  if (!existsSync(folderPath)) return []

  return readdirSync(folderPath, { withFileTypes: true })
    .filter((dirent) => dirent.isFile() && IMAGE_EXTENSIONS.has(path.extname(dirent.name).toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" }))
    .map((file) => {
      const fileName = file.name.replace(/\.[^.]+$/, "")
      const folderLabel = humanizeFolderName(relativePath[relativePath.length - 1] ?? "")
      return {
        src: `/${relativePath.join("/")}/${file.name}`,
        alt: `${folderLabel} image ${fileName}`,
        caption: `${folderLabel} image ${fileName}`,
        location: folderLabel,
      }
    })
}

export default async function GalleryPage() {
  const sections = [
    {
      id: "education",
      title: "Education",
      description: "Classroom moments, school support, and learning activities that help children grow.",
      footnote:
        "In Bo District, many children walk miles for a chance to learn. Each classroom session and school day is a step toward a future that once felt out of reach for vulnerable families.",
      images: [...listImages(["Education"])],
    },
    {
      id: "protection",
      title: "Child Protection",
      description: "Child-focused support, safe spaces, and outreach that helps protect every child.",
      footnote:
        "Safe spaces give children somewhere they belong. Through outreach and protection efforts, we work to ensure every child can grow up free from harm and with a circle of adults who care.",
      images: [...listImages(["Children"])],
    },
    {
      id: "health",
      title: "Health & Well-being",
      description: "Well-being, nutrition, and health activities that strengthen children and families.",
      footnote:
        "Well-being, nutrition, and health activities that strengthen children and families - good health is the foundation a child needs to dream, learn, and grow.",
      images: [
        ...listImages(["HealthAndWellbeing"]),
        ...listImages(["Activities", "Maleria"]),
        ...listImages(["Activities", "nutrition"]),
      ],
    },
    {
      id: "empowerment",
      title: "Empowerment & Collaboration",
      description: "Community partnerships, field outreach, and shared action that builds resilience.",
      footnote:
        "No one grows alone. Through community partnerships, field outreach, and shared action, we build the resilience that lets whole communities lift their children up together.",
      images: [
        ...listImages(["Collaboration"]),
        ...listImages(["Activities", "community_outreach"]),
        ...listImages(["Activities", "skating"]),
      ],
    },
    {
      id: "tech_empowerment",
      title: "Tech & ICT Training",
      description: "Equipping youth and community members with digital literacy, technical skills, and tools for the modern workforce.",
      footnote:
        "Digital skills open doors that were once closed. By equipping youth and community members with ICT training, we help them step into the modern workforce and build futures on their own terms.",
      images: [
        ...listImages(["Activities", "ICT"]),
      ],
    },
    {
      id: "women_empowerment",
      title: "Women and Agriculture ",
      description: "Equipping youth and community members with digital literacy, technical skills, and tools for the modern workforce.",
      footnote:
        "When women thrive, their families thrive. Our agriculture and women's empowerment work turns skills into harvests, and harvests into stronger, more self-reliant households.",
      images: [
        ...listImages(["Agriculture"]),
      ],
    },
  ].filter((section) => section.images.length > 0) as Parameters<typeof GalleryPageClient>[0]["sections"]

  return <GalleryPageClient sections={sections} />
}
