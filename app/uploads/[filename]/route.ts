import { NextResponse } from "next/server"
import { readFile } from "fs/promises"
import path from "path"
import { existsSync } from "fs"

const STORAGE_ROOT = process.env.APP_STORAGE_DIR || path.join(process.cwd(), "storage")
const UPLOADS_DIR = path.join(STORAGE_ROOT, "uploads")

export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params
  const filePath = path.join(UPLOADS_DIR, filename)

  if (!existsSync(filePath)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const buffer = await readFile(filePath)
  const extension = path.extname(filename).toLowerCase()
  const contentType =
    extension === ".png" ? "image/png" :
    extension === ".webp" ? "image/webp" :
    extension === ".gif" ? "image/gif" :
    extension === ".avif" ? "image/avif" :
    extension === ".jpg" || extension === ".jpeg" ? "image/jpeg" :
    "application/octet-stream"

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  })
}