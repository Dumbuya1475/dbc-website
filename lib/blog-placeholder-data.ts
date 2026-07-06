export type BlogPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featured_image: string
  author: string
  category: string
  tags: string[]
  published: boolean
  created_at: string
  published_at: string | null
}

export const placeholderBlogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "building-hope-through-health-and-nutrition",
    title: "Building Hope Through Health and Nutrition",
    excerpt:
      "A look at how our health outreach programs are helping children and families access life-changing care and support.",
    content:
      "<p>We are proud to share stories from the field as we continue to support children and families across Sierra Leone.</p><p>Our health and nutrition work is helping households gain access to medical outreach, preventive care, and practical education that improves everyday wellbeing.</p><p>These stories will be updated soon with richer field notes, photos, and community voices.</p>",
    featured_image: "/eating.jpg",
    author: "Dream Big for Children Team",
    category: "Health",
    tags: ["health", "nutrition", "community"],
    published: true,
    created_at: "2026-07-01T00:00:00.000Z",
    published_at: "2026-07-01T00:00:00.000Z",
  },
  {
    id: "2",
    slug: "education-and-dreams-for-every-child",
    title: "Education and Dreams for Every Child",
    excerpt:
      "From school supplies to encouragement and mentorship, we are helping children stay in school and believe in their future.",
    content:
      "<p>This blog section will soon feature stories from classrooms, school support visits, and community engagement activities.</p><p>For now, we are using placeholder content so the blog pages are ready for future updates.</p><p>Stay tuned as we add new posts and more detailed stories from the field.</p>",
    featured_image: "/outside-school.jpg",
    author: "Dream Big for Children Team",
    category: "Education",
    tags: ["education", "children", "learning"],
    published: true,
    created_at: "2026-06-25T00:00:00.000Z",
    published_at: "2026-06-25T00:00:00.000Z",
  },
  {
    id: "3",
    slug: "protecting-children-and-strengthening-families",
    title: "Protecting Children and Strengthening Families",
    excerpt:
      "Our child protection work helps communities create safe, supportive environments where children can thrive.",
    content:
      "<p>We are preparing to share more detailed stories about child protection, family support, and community-led safeguarding initiatives.</p><p>These placeholder posts give the site a complete blog experience while we continue gathering stories and content from partners.</p>",
    featured_image: "/community.jpg",
    author: "Dream Big for Children Team",
    category: "Protection",
    tags: ["protection", "families", "safety"],
    published: true,
    created_at: "2026-06-15T00:00:00.000Z",
    published_at: "2026-06-15T00:00:00.000Z",
  },
]
