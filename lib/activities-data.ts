export type ActivityMedia = {
  type: "image" | "video"
  src: string
  caption: string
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
    id: "6",
    slug: "tech-ict-training-august-2026",
    title: "Community ICT and Tech Skills Training",
    date: "2026-08-10",
    category: "Education",
    excerpt: "Empowering youth and community members with essential computer literacy and digital skills.",
    description:
      "Our education and technology team conducted a hands-on ICT training session. Participants learned core computer literacy, internet navigation, and practical digital skills to improve career opportunities and digital access.",
    media: [
      {
        type: "image",
        src: "/Activities/ICT/image19.jpg",
        caption: "Participants engaged in practical ICT lab training",
      },
      {
        type: "image",
        src: "/Activities/ICT/image18.jpg",
        caption: "Instructor guiding students through basic computer operations",
      },
      {
        type: "image",
        src: "/Activities/ICT/image3.jpg",
        caption: "Group session on internet navigation and digital safety",
      },
      // {
      //   type: "video",
      //   src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      //   caption: "ICT training workshop highlights",
      // },
      {
        type: "image",
        src: "/Activities/ICT/image4.jpg",
        caption: "Awarding certificates to training participants",
      },
    ],
    published: true,
  },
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
        src: "/Activities/Maleria/image44.jpg",
        caption: "Healthcare workers providing malaria screening",
      },
      {
        type: "image",
        src: "/Activities/Maleria/image3.jpg",
        caption: "Community members learning about malaria prevention",
      },

      {
        type: "image",
        src: "/Activities/Maleria/image30.jpg",
        caption: "Community members learning about malaria prevention",
      },
      //   {
      //     type: "video",
      //     src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      //     caption: "Community outreach highlights",
      //   },
      {
        type: "image",
        src: "/Activities/Maleria/image45.jpg",
        caption: "Bed net distribution to families",
      },
    ],
    published: true,
  },
  {
    id: "8",
    slug: "medical-outreach-at-kapakoya-community",
    title: "Medical Outreach at Kapakoya Community",
    date: "2026-07-28",
    category: "Health",
    excerpt: "A medical outreach in Kapakoya Community by Dream Big for Children Organization and Morning Stars Clinic.",
    description: `Today, Dream Big for Children Organization, in partnership with Morning Stars Clinic under New Harvest Global Ministries, successfully conducted a medical outreach in Kapakoya Community.

The outreach was part of New Harvest Global Ministries' mission to serve God by demonstrating Christ's love through compassionate healthcare while also sharing the Word of God with the community.

During the outreach, we provided:

- Free medical consultations and treatment for people of all ages.
- Health education on various topics, including personal hygiene, disease prevention, healthy living, and the importance of keeping the community clean and safe.
- Medicines and other essential medical support to those in need.
- Safe male circumcision services for eligible children, performed by qualified medical professionals.

We are grateful to our dedicated medical team, volunteers, community leaders, and everyone who made this outreach a success. We also extend our sincere appreciation to Morning Stars Clinic and New Harvest Global Ministries for their partnership and commitment to improving the health and well-being of our communities.

Together, we remain committed to building healthier communities, sharing hope, and making a lasting difference through service and compassion.

"Let each of you look not only to his own interests, but also to the interests of others." – Philippians 2:4`,
    media: [
      {
        type: "image",
        src: "/Activities/community_outreach/image28.jpg",
        caption: "Medical outreach team serving Kapakoya Community",
      },
      {
        type: "image",
        src: "/Activities/community_outreach/image2.jpg",
        caption: "Community members receiving medical consultations",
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
        src: "/Children/Img1.jpg",
        caption: "Community leaders during protection dialogue",
      },
      {
        type: "image",
        src: "/Children/IMG-20260106-WA0041.jpg",
        caption: "Highlights from the protection dialogue",
      },
      {
        type: "image",
        src: "/Community/image19.jpg",
        caption: "Group discussion on safeguarding practices",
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
        src: "/Activities/faith/image1.png",
        caption: "Community gathering in Majama",
      },
      {
        type: "image",
        src: "/Activities/faith/image2.png",
        caption: "Ministry leaders discussing with community stakeholders",
      },
      {
        type: "image",
        src: "/Activities/faith/image3.png",
        caption: "Christian and Muslim community members in dialogue",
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
        src: "/Education/image1.jpg",
        caption: "Students receiving school supplies",
      },
      {
        type: "image",
        src: "/Education/image10.jpg",
        caption: "Distribution event at local school",
      },
      {
        type: "image",
        src: "/Education/image24.jpg",
        caption: "Education support program overview",
      },
    ],
    published: true,
  },

]
