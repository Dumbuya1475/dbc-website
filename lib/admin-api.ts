const ADMIN_API_BASE_URL = process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL || ""

export function adminApiUrl(path: string): string {
  if (!ADMIN_API_BASE_URL) return path
  const normalizedBase = ADMIN_API_BASE_URL.replace(/\/$/, "")
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  return `${normalizedBase}${normalizedPath}`
}

export async function adminApiFetch(path: string, init?: RequestInit) {
  return fetch(adminApiUrl(path), {
    ...init,
    credentials: "include",
    headers: {
      ...(init?.headers || {}),
    },
  })
}

export function resolveBackendAssetUrl(assetPath: string): string {
  if (!assetPath.startsWith("/uploads/")) return assetPath
  return adminApiUrl(assetPath)
}