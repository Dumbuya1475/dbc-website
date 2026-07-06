const url = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ""

function createDisabledClient() {
  const makeQuery = () => ({
    select: () => makeQuery(),
    eq: () => makeQuery(),
    order: () => makeQuery(),
    insert: () => makeQuery(),
    update: () => makeQuery(),
    delete: () => makeQuery(),
    single: async () => ({ data: null, error: { message: "Supabase is disabled for this build." } }),
    then: (resolve: (value: { data: null; error: { message: string } }) => unknown) =>
      Promise.resolve({ data: null, error: { message: "Supabase is disabled for this build." } }).then(resolve),
  })

  return {
    from: () => makeQuery(),
  }
}

function createSupabaseClient() {
  if (!url || !anonKey || !serviceKey) {
    return createDisabledClient()
  }

  try {
    const { createClient } = require("@supabase/supabase-js") as typeof import("@supabase/supabase-js")
    return createClient(url, anonKey)
  } catch {
    return createDisabledClient()
  }
}

function createSupabaseAdminClient() {
  if (!url || !serviceKey) {
    return createDisabledClient()
  }

  try {
    const { createClient } = require("@supabase/supabase-js") as typeof import("@supabase/supabase-js")
    return createClient(url, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  } catch {
    return createDisabledClient()
  }
}

// ── Public client (anon, used in browser for read-only queries if needed)
export const supabase = createSupabaseClient()

// ── Admin client (service role — bypasses RLS, server-side only)
export const supabaseAdmin = createSupabaseAdminClient()

// ── Type definitions mirroring DB columns
export interface GalleryImage {
  id: string
  src: string
  alt: string
  caption: string
  subcaption: string | null
  category: string
  visible: boolean
  uploaded_at: string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string // HTML from Tiptap
  featured_image: string
  author: string
  category: string
  tags: string[]
  published: boolean
  created_at: string
  published_at: string | null
}
