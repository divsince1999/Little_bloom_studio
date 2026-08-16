import { Project, PhotographerProfile } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    slug: "whispers-of-innocence",
    title: "Whispers of Innocence",
    subtitle: "Fine Art Newborn Studio Session",
    category: "newborn",
    year: "2026",
    client: "The Patel Family",
    location: "Studio Session",
    coverImage: "/images/newborn-1.jpg",
    description: "A tender fine-art newborn collection capturing soft swaddled poses, delicate features, and serene pastel palettes under safe, sanitized studio conditions.",
    editorialText: "The first fourteen days of life pass like a quiet breath. Our newborn portraiture freezes those precious fleeting details—micro-eyelashes, tiny toes, and peaceful slumber—in timeless art.",
    featured: true,
    gallery: [
      {
        id: "m-101",
        url: "/images/newborn-1.jpg",
        alt: "Newborn baby sleeping peacefully wrapped in soft organic cotton",
        type: "image",
        aspectRatio: "portrait",
        caption: "01. Peaceful slumber in cream organic wrap"
      },
      {
        id: "m-102",
        url: "/images/service-2.jpg",
        alt: "Detail macro photograph of newborn baby hands",
        type: "image",
        aspectRatio: "square",
        caption: "02. Tiny hands and finger detail"
      },
      {
        id: "m-103",
        url: "/images/about-1.jpg",
        alt: "Mother cradling newborn in warm studio lighting",
        type: "image",
        aspectRatio: "cinematic",
        caption: "03. Mother's gentle hold"
      }
    ],
    cameraDetails: {
      camera: "Canon EOS R5",
      lens: "RF 85mm f/1.2 L USM DS",
      aperture: "f/2.0",
      lighting: "Softbox Strobe with Continuous Warm LED"
    },
    seo: {
      title: "Whispers of Innocence — Newborn Photography by Little Bloom Studio",
      description: "Fine art newborn photography gallery by Ketan Kachariya at Little Bloom Studio.",
      ogImage: "/images/newborn-1.jpg"
    }
  },
  {
    id: "proj-2",
    slug: "golden-radiance",
    title: "Golden Radiance",
    subtitle: "Ethereal Outdoor Maternity Session",
    category: "maternity",
    year: "2026",
    client: "Meera & Rohan",
    location: "Outdoor Botanical Garden",
    coverImage: "/images/service-1.jpg",
    description: "An outdoor sunset maternity shoot celebrating motherhood, flowing couture gowns, and golden hour backlight.",
    editorialText: "Motherhood is the ultimate expression of grace. Captured during sunset golden hour, this series highlights the emotional bond and glowing silhouette of expectant mothers.",
    featured: true,
    gallery: [
      {
        id: "m-201",
        url: "/images/service-1.jpg",
        alt: "Expectant mother in flowing gown backlit by golden hour sun",
        type: "image",
        aspectRatio: "portrait",
        caption: "01. Sunset backlight and silk gown drape"
      },
      {
        id: "m-202",
        url: "/images/project-1.jpg",
        alt: "Parents to be holding hands gently over maternity bump",
        type: "image",
        aspectRatio: "portrait",
        caption: "02. Shared warmth and quiet embrace"
      }
    ],
    cameraDetails: {
      camera: "Sony A7R V",
      lens: "FE 135mm f/1.8 GM",
      aperture: "f/1.8",
      lighting: "Natural Golden Hour Backlight"
    },
    seo: {
      title: "Golden Radiance — Maternity Photography by Little Bloom Studio",
      description: "Ethereal outdoor maternity portrait series by Ketan Kachariya.",
      ogImage: "/images/service-1.jpg"
    }
  },
  {
    id: "proj-3",
    slug: "first-bloom-milestone",
    title: "First Bloom",
    subtitle: "1st Birthday & Cake Smash Celebration",
    category: "kids",
    year: "2025",
    client: "Aarav's 1st Birthday",
    location: "Studio Setup",
    coverImage: "/images/service-2.jpg",
    description: "A playful, candid milestone shoot celebrating a baby's first birthday with balloon decor, custom props, and a joyful cake smash session.",
    editorialText: "Turning one is a landmark full of giggles, curious expressions, and pure joy. We design bespoke theme setups to bring out authentic smiles.",
    featured: true,
    gallery: [
      {
        id: "m-301",
        url: "/images/service-2.jpg",
        alt: "One year old baby sitting happily amidst balloon setup",
        type: "image",
        aspectRatio: "square",
        caption: "01. First birthday theme setup"
      }
    ],
    cameraDetails: {
      camera: "Canon EOS R5",
      lens: "RF 50mm f/1.2 L USM",
      aperture: "f/2.2",
      lighting: "Diffused Studio Flash"
    },
    seo: {
      title: "First Bloom — Kids Milestone Photography",
      description: "Joyful 1st birthday milestone and cake smash photography by Ketan Kachariya.",
      ogImage: "/images/service-2.jpg"
    }
  },
  {
    id: "proj-4",
    slug: "roots-and-blossoms",
    title: "Roots & Blossoms",
    subtitle: "Warm Generational Family Portrait",
    category: "family",
    year: "2025",
    client: "The Shah Family",
    location: "Home & Garden Session",
    coverImage: "/images/service-3.jpg",
    description: "An intimate family portrait capturing three generations together in a relaxed, natural environment filled with laughter and love.",
    editorialText: "Families grow, but memories held in photograph endure forever. Roots & Blossoms highlights the bond between grandparents, parents, and grandchildren.",
    featured: false,
    gallery: [
      {
        id: "m-401",
        url: "/images/service-3.jpg",
        alt: "Multi-generational family sitting together outdoors",
        type: "image",
        aspectRatio: "cinematic",
        caption: "01. Three generations of warmth"
      }
    ],
    cameraDetails: {
      camera: "Sony A7R V",
      lens: "FE 24-70mm f/2.8 GM II",
      aperture: "f/4.0",
      lighting: "Ambient Natural Light"
    },
    seo: {
      title: "Roots & Blossoms — Family Portraiture",
      description: "Generational family portrait session by Ketan Kachariya.",
      ogImage: "/images/service-3.jpg"
    }
  }
];

export const PHOTOGRAPHER_PROFILE: PhotographerProfile = {
  name: "Ketan Kachariya",
  studioName: "Little Bloom Studio",
  title: "Specialist Newborn, Baby & Maternity Photographer",
  phone: "+91 96645 50467",
  whatsapp: "https://wa.me/919664550467",
  instagram: "https://www.instagram.com/little_bloom_studio_/",
  location: "India",
  statement: "We capture life's sweetest beginning—from the glowing anticipation of pregnancy to the gentle innocence of newborn sleep and milestone giggles.",
  bio: [
    "Ketan Kachariya is the founder and principal photographer at Little Bloom Studio, dedicated to fine-art newborn, maternity, kids milestone, and family portraiture.",
    "With a passion for soft lighting, gentle infant handling, and creative theme setups, Ketan creates a safe, soothing environment where parents and babies can feel entirely at ease.",
    "Every session is thoughtfully curated with customized props, organic swaddles, and color palettes designed to transform fleeting family moments into cherished heirlooms."
  ],
  specialties: [
    "Safety-First Newborn Posing & Wrap Styling",
    "Outdoor & Studio Maternity Gown Sessions",
    "1st Birthday & Cake Smash Theme Setups",
    "Generational & Family Outdoor Portraits"
  ]
};
