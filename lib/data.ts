import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "fs"
import path from "path"

const ACTIVITIES_IMAGES_DIR = path.join(process.cwd(), "public", "Activities")
const ALLOWED_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".heic"]

function normalizeActivityCategory(folderName: string): string {
  switch (folderName.toLowerCase()) {
    case "maleria":
    case "nutrition":
      return "health"
    case "faith":
      return "community"
    default:
      return folderName.toLowerCase()
  }
}

function humanizeFolderName(folderName: string): string {
  return folderName
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

function getActivityGalleryImages(): GalleryImage[] {
  if (!existsSync(ACTIVITIES_IMAGES_DIR)) return []

  return readdirSync(ACTIVITIES_IMAGES_DIR, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" }))
    .flatMap((dirent) => {
      const folderName = dirent.name
      const category = normalizeActivityCategory(folderName)
      const folderPath = path.join(ACTIVITIES_IMAGES_DIR, folderName)
      const folderLabel = humanizeFolderName(folderName)

      return readdirSync(folderPath, { withFileTypes: true })
        .filter((file) => file.isFile() && ALLOWED_IMAGE_EXTENSIONS.includes(path.extname(file.name).toLowerCase()))
        .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" }))
        .map((file) => {
          const filePath = path.join(folderPath, file.name)
          const uploadedAt = statSync(filePath).mtime.toISOString()
          const caption = `${folderLabel} activity image ${file.name}`

          return {
            id: `activity-${folderName}-${file.name}`,
            src: `/Activities/${folderName}/${file.name}`,
            alt: caption,
            caption,
            subcaption: `${folderLabel} activity image`,
            category,
            visible: true,
            uploadedAt,
          }
        })
    })
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface GalleryImage {
  id: string
  src: string
  alt: string
  caption: string
  subcaption?: string
  category: string
  visible: boolean
  uploadedAt: string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featuredImage: string
  author: string
  category: string
  tags: string[]
  published: boolean
  createdAt: string
  publishedAt: string | null
}

// ─── File Paths ───────────────────────────────────────────────────────────────

const GALLERY_FILE = path.join(process.cwd(), "data", "gallery.json")
const POSTS_FILE = path.join(process.cwd(), "data", "posts.json")

// ─── Gallery ──────────────────────────────────────────────────────────────────

export function getGalleryData(): { images: GalleryImage[] } {
  if (!existsSync(GALLERY_FILE)) return { images: [] }
  const raw = readFileSync(GALLERY_FILE, "utf-8")
  return JSON.parse(raw)
}

export function saveGalleryData(data: { images: GalleryImage[] }) {
  writeFileSync(GALLERY_FILE, JSON.stringify(data, null, 2))
}

export function getVisibleImages(): GalleryImage[] {
  const { images } = getGalleryData()
  return [...images.filter((img) => img.visible), ...getActivityGalleryImages()]
}

export function getAllImages(): GalleryImage[] {
  const { images } = getGalleryData()
  return [...images, ...getActivityGalleryImages()]
}

// ─── Blog Posts ───────────────────────────────────────────────────────────────

export function getPostsData(): { posts: BlogPost[] } {
  if (!existsSync(POSTS_FILE)) return { posts: [] }
  const raw = readFileSync(POSTS_FILE, "utf-8")
  return JSON.parse(raw)
}

export function savePostsData(data: { posts: BlogPost[] }) {
  writeFileSync(POSTS_FILE, JSON.stringify(data, null, 2))
}

export function getPublishedPosts(): BlogPost[] {
  const { posts } = getPostsData()
  return posts
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime())
}

export function getAllPosts(): BlogPost[] {
  const { posts } = getPostsData()
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function getPostBySlug(slug: string): BlogPost | null {
  const { posts } = getPostsData()
  return posts.find((p) => p.slug === slug) ?? null
}

export function getPostById(id: string): BlogPost | null {
  const { posts } = getPostsData()
  return posts.find((p) => p.id === id) ?? null
}
