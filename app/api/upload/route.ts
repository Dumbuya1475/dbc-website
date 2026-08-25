import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/auth"
import { writeFile } from "fs/promises"
import path from "path"
import { getPublicUploadUrl, getUploadsDir } from "@/lib/data"

// POST /api/upload — upload image to disk-backed storage for Render deployments
export async function POST(request: Request) {
  const deny = await requireAdmin()
  if (deny) return deny

  const formData = await request.formData()
  const file = formData.get("file") as File | null

  if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 })
  if (!file.type.startsWith("image/")) return NextResponse.json({ error: "File must be an image" }, { status: 400 })
  if (file.size > 10 * 1024 * 1024) return NextResponse.json({ error: "File must be under 10MB" }, { status: 400 })

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg"
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
  const buffer = Buffer.from(await file.arrayBuffer())
  const filePath = path.join(getUploadsDir(), filename)

  await writeFile(filePath, buffer)
  const publicUrl = getPublicUploadUrl(filename)

  return NextResponse.json({ src: publicUrl }, { status: 201 })
}
