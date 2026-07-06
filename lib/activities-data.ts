export type ActivityMedia = {
  type: "image" | "video"
  src: string
  caption: string
  partner: string
}

export type Activity = {
  id: string
  slug: string
  title: string
  date: string
  category: "Health" | "Education" | "Protection" | "Empowerment"
  excerpt: string
  description: string
  media: ActivityMedia[]
  published: boolean
}

export const activities: Activity[] = [
  {
    id: "1",
    slug: "malaria-prevention-outreach-june-2026",
    title: "Malaria Prevention and Treatment Outreach",
    date: "2026-06-15",
    category: "Health",
    excerpt: "Community outreach campaign focused on malaria prevention, education, and access to treatment.",
    description:
      "Our health team conducted comprehensive malaria prevention outreach across multiple communities. This included health education, bed net distribution, and medical screening. Our partners played a crucial role in ensuring the success of this initiative.",
    media: [
      {
        type: "image",
        src: "/Maleria/placeholder-1.jpg",
        caption: "Healthcare workers providing malaria screening",
        partner: "Dream Big for Children",
      },
      {
        type: "image",
        src: "/Maleria/placeholder-2.jpg",
        caption: "Community members learning about malaria prevention",
        partner: "SOS Children's Villages Sierra Leone",
      },
      {
        type: "video",
        src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        caption: "Community outreach highlights",
        partner: "NEHADO",
      },
      {
        type: "image",
        src: "/Maleria/placeholder-3.jpg",
        caption: "Bed net distribution to families",
        partner: "Dream Big for Children",
      },
    ],
    published: true,
  },
  {
    id: "2",
    slug: "child-protection-dialogue-june-2026",
    title: "Child Protection and Safety Dialogues",
    date: "2026-06-08",
    category: "Protection",
    excerpt: "Community meetings focused on child protection, rights awareness, and strengthening safeguarding practices.",
    description:
      "We organized community dialogues to strengthen child protection mechanisms and raise awareness about child rights. Local leaders, community members, and partner organizations participated to develop action plans for safer communities.",
    media: [
      {
        type: "image",
        src: "/Community/placeholder-1.jpg",
        caption: "Community leaders during protection dialogue",
        partner: "Dream Big for Children",
      },
      {
        type: "video",
        src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        caption: "Highlights from the protection dialogue",
        partner: "SOS Children's Villages Sierra Leone",
      },
      {
        type: "image",
        src: "/Community/placeholder-2.jpg",
        caption: "Group discussion on safeguarding practices",
        partner: "NEHADO",
      },
    ],
    published: true,
  },
  {
    id: "3",
    slug: "education-support-program-june-2026",
    title: "Education Support and Learning Materials Distribution",
    date: "2026-06-01",
    category: "Education",
    excerpt: "Distribution of school supplies and learning materials to support educational access and quality.",
    description:
      "Our education team distributed learning materials and school supplies to vulnerable children across multiple schools. This initiative ensures children have the tools they need to succeed in their studies.",
    media: [
      {
        type: "image",
        src: "/Education/placeholder-1.jpg",
        caption: "Students receiving school supplies",
        partner: "Dream Big for Children",
      },
      {
        type: "image",
        src: "/Education/placeholder-2.jpg",
        caption: "Distribution event at local school",
        partner: "Dream Big for Children",
      },
      {
        type: "video",
        src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        caption: "Education support program overview",
        partner: "Partner Organization",
      },
    ],
    published: true,
  },
  {
    id: "4",
    slug: "medical-outreach-healthcare-services",
    title: "Medical Outreach – Healthcare Services for All",
    date: "2026-05-25",
    category: "Health",
    excerpt: "Comprehensive healthcare services provided to children, young people, women, men, and the entire community in partnership with our partners.",
    description:
      "Our medical outreach program brings essential healthcare services directly to communities. In partnership with local and international organizations, we provide medical screenings, treatment, health education, and referrals to vulnerable populations.",
    media: [
      {
        type: "image",
        src: "/Health/placeholder-1.jpg",
        caption: "Medical screening in progress",
        partner: "Dream Big for Children",
      },
      {
        type: "image",
        src: "/Health/placeholder-2.jpg",
        caption: "Healthcare workers attending to patients",
        partner: "SOS Children's Villages Sierra Leone",
      },
      {
        type: "image",
        src: "/Health/placeholder-3.jpg",
        caption: "Community members receiving health education",
        partner: "NEHADO",
      },
      {
        type: "video",
        src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        caption: "Medical outreach program in action",
        partner: "Partner Organization",
      },
    ],
    published: true,
  },
  {
    id: "5",
    slug: "majama-community-faith-unity-development",
    title: "Faith, Unity, and Community Development – Majama Community",
    date: "2026-03-15",
    category: "Empowerment",
    excerpt: "A remarkable story of interfaith cooperation and community-led development in Majama, where Christian and Muslim community members worked together to establish a faith-based community center.",
    description: `In 2026, Dream Big for Children Organization (DBC) invited New Harvest Global Ministries Support Department to visit Majama Community to discuss how the community could collaborate in establishing a church and supporting faith-based community development initiatives.

During the visit, meetings were held with community leaders, elders, youth representatives, and other stakeholders to explore opportunities for church planting and spiritual growth within the community. The ministry encouraged interested residents to begin regular worship gatherings and Bible study sessions as a foundation for developing a local Christian fellowship.

What made this experience particularly meaningful was the positive response from the community. Although many of the community stakeholders were Muslims, they warmly welcomed the visitors and viewed the initiative as an opportunity to learn more about Christian beliefs, traditions, and practices. Community members participated respectfully in discussions and expressed their support for religious coexistence and mutual understanding.

The spirit of unity demonstrated by the people of Majama reflects Sierra Leone's long-standing tradition of religious tolerance and peaceful coexistence. As relationships grew stronger, Muslim community members offered practical support to their Christian neighbors by helping identify and prepare a location where Christians could gather for worship and fellowship.

This remarkable act of cooperation highlighted the strong bonds that exist between people of different faiths in Sierra Leone. It demonstrated that communities can work together in peace and respect while supporting one another's spiritual and social development.

Dream Big for Children Organization remains committed to promoting community development, religious harmony, and opportunities for all people to grow in faith, understanding, and mutual respect.`,
    media: [
      {
        type: "image",
        src: "/Community/IMG-20260202-WA0009.jpg",
        caption: "Community gathering in Majama",
        partner: "Dream Big for Children",
      },
      {
        type: "image",
        src: "/Community/IMG-20260202-WA0010.jpg",
        caption: "Ministry leaders discussing with community stakeholders",
        partner: "New Harvest Global Ministries",
      },
      {
        type: "image",
        src: "/Community/IMG-20260202-WA0011.jpg",
        caption: "Christian and Muslim community members in dialogue",
        partner: "Dream Big for Children & New Harvest Global Ministries",
      },
      {
        type: "image",
        src: "/Community/IMG-20260202-WA0013.jpg",
        caption: "Community members preparing the worship location",
        partner: "Majama Community",
      },
      {
        type: "image",
        src: "/Community/IMG-20260202-WA0015.jpg",
        caption: "Youth participation in community development",
        partner: "Dream Big for Children",
      },
      {
        type: "image",
        src: "/Community/IMG-20260202-WA0025.jpg",
        caption: "Interfaith cooperation and community unity",
        partner: "New Harvest Global Ministries",
      },
      {
        type: "image",
        src: "/Community/IMG-20260202-WA0026.jpg",
        caption: "Community leaders and stakeholders",
        partner: "Dream Big for Children",
      },
      {
        type: "image",
        src: "/Community/IMG-20260202-WA0045.jpg",
        caption: "Faith-based development initiative launch",
        partner: "Dream Big for Children & New Harvest Global Ministries",
      },
    ],
    published: true,
  },
]
