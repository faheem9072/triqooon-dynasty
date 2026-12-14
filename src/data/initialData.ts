import { SiteSettings, Founder, Venture, FutureCategory, Principle, ApproachStep, Inquiry } from '../types';

export const INITIAL_SETTINGS: SiteSettings = {
  brandName: "TRIQOOON DYNASTY",
  primaryStatement: "Many Ventures. One Trusted Name.",
  secondaryStatement: "Quality & Reliability Across Every Venture.",
  heroHeadline: "TRIQOOON DYNASTY",
  heroSupportingText: "Triqooon Dynasty is a multi-business company offering web solutions, educational toys, electronics and smart display products. We bring quality and reliability to every venture under our name.",
  shortIntro: "We believe strong businesses are built on trust, quality and customer focus. Every venture under Triqooon Dynasty follows the same values: honesty, quality and long-term thinking.",
  aboutSummary: "Triqooon Dynasty is a business group that runs multiple ventures across different sectors. Each business under our name is managed with a clear focus on quality products, fair service and customer satisfaction.",
  visionHeadline: "THE AMBITION IS BIGGER THAN ONE BUSINESS.",
  visionMainStatement: "To grow into a respected business group with a diverse portfolio of ventures.",
  missionStatement: "To create reliable, customer-focused businesses that deliver real value.",
  philosophy: "Honesty. Quality. Long-Term Thinking.",
  valuesList: [
    "Integrity in every deal",
    "Quality in every product and service",
    "Customer satisfaction first",
    "Long-term growth over quick profit"
  ],
  whyChooseUs: [
    "Quality-focused products and services",
    "Transparent business practices",
    "Dedicated customer support",
    "Multiple ventures, one reliable name"
  ],
  businessesIntro: "Triqooon Dynasty operates through separate business divisions, each focused on its own market.",
  businessesOutro: "More ventures are planned as the group grows.",
  foundersHeadline: "",
  foundersStatement: "",
  contactHeadline: "CONTACT",
  contactCopy: "Triqooon Dynasty — Office & Working Hours",
  contactAddress: "Spinning Mill, Chelembra",
  contactPhone: "6282538776",
  contactEmail: "contact@triqooon.com",
  workingHours: "Monday to Saturday, 9:00 AM – 6:00 PM",
  socialLinks: {
    twitter: "https://x.com/triqooon",
    linkedin: "https://linkedin.com/company/triqooon-dynasty",
    instagram: "https://instagram.com/triqooon",
  }
};

export const INITIAL_FOUNDERS: Founder[] = [];

export const INITIAL_VENTURES: Venture[] = [
  {
    id: "kore",
    slug: "kore",
    name: "Web Design & Development",
    tagline: "KORE • Modern Websites & Full Online Stores",
    category: "Division 01 • Web Solutions",
    status: "Active",
    shortDescription: "We design and build modern, fast and mobile-friendly websites for businesses, shops and brands, from simple company websites to full online stores.",
    fullDescription: "We design and build modern, fast and mobile-friendly websites for businesses, shops and brands, from simple company websites to full online stores.",
    services: [
      "Modern, Fast & Mobile-Friendly Websites",
      "Simple Company & Business Websites",
      "Full Online Stores & E-Commerce Platforms",
      "Reliable Web Presence for Shops & Brands"
    ],
    logoUrl: "",
    previewImage: "",
    websiteUrl: "",
    foundedYear: "2024",
    highlights: [
      "Fast & Mobile-Friendly Performance",
      "Tailored for Businesses, Shops & Brands",
      "End-to-End Online Store Capabilities"
    ],
    isFeatured: true
  },
  {
    id: "wooobey",
    slug: "wooobey",
    name: "Wooobey for Kids",
    tagline: "WOOOBEY • Educational Toys for Children",
    category: "Division 02 • Educational Toys",
    status: "Coming Soon",
    shortDescription: "Wooobey is our kids' educational toys brand, created for children and their parents. We bring fun, safe and quality educational toys designed to inspire learning, make childhood brighter and parenting easier.",
    fullDescription: "Wooobey is our kids' educational toys brand, created for children and their parents. We bring fun, safe and quality educational toys designed to inspire learning, make childhood brighter and parenting easier.",
    services: [
      "Fun & Engaging Educational Toys",
      "Safe & Quality-Tested Learning Essentials",
      "Creative Play & Early Skill Development",
      "Practical Toys Designed for Kids & Parents"
    ],
    logoUrl: "",
    previewImage: "",
    websiteUrl: "",
    foundedYear: "2025",
    highlights: [
      "Educational Toys for Learning & Play",
      "Safety & Quality First Standard",
      "Coming Soon Under Triqooon Dynasty"
    ],
    isFeatured: true
  },
  {
    id: "trendooox",
    slug: "trendooox",
    name: "Smart Display Products",
    tagline: "TRENDOOOX • Holographic LED Fans & Modern Displays",
    category: "Division 03 • Smart Displays",
    status: "Coming Soon",
    shortDescription: "Wall-mounted holographic LED fans and modern display products, sold online to homes and businesses.",
    fullDescription: "Wall-mounted holographic LED fans and modern display products, sold online to homes and businesses.",
    services: [
      "Wall-Mounted Holographic LED Fans",
      "Modern Commercial & Home Display Products",
      "Direct Online Ordering & Delivery",
      "Dedicated Customer Support"
    ],
    logoUrl: "",
    previewImage: "",
    websiteUrl: "",
    foundedYear: "2025",
    highlights: [
      "Modern Holographic LED Visuals",
      "Built for Both Homes & Businesses",
      "Available Online"
    ],
    isFeatured: true
  },
  {
    id: "findo",
    slug: "findo",
    name: "Findo",
    tagline: "FINDO • Electronics & Modern Tech Store (getfindo.com)",
    category: "Division 04 • Electronics",
    status: "In Development",
    shortDescription: "Our ongoing electronics venture offering quality electronic products and modern everyday tech essentials online at getfindo.com.",
    fullDescription: "Findo is our ongoing electronics division dedicated to offering reliable electronic products and practical tech essentials online through getfindo.com.",
    services: [
      "Electronics & Everyday Tech Products",
      "Online Storefront at getfindo.com",
      "Quality-Checked Hardware & Accessories",
      "Dedicated Before & After Sale Support"
    ],
    logoUrl: "",
    previewImage: "",
    websiteUrl: "https://getfindo.com",
    foundedYear: "2026",
    highlights: [
      "Ongoing Electronics Venture",
      "Available Online at getfindo.com",
      "Quality & Reliability Standard"
    ],
    isFeatured: true
  }
];

export const INITIAL_APPROACH: ApproachStep[] = [
  {
    step: "01",
    title: "DISCOVER",
    subtitle: "Identify Opportunities & Emerging Markets",
    description: "We constantly evaluate customer needs, market shifts, and sectors where quality products and fair service create lasting value.",
    details: [
      "Market demand research",
      "Customer need analysis",
      "Opportunity evaluation"
    ]
  },
  {
    step: "02",
    title: "CREATE",
    subtitle: "Develop Business Concepts & Strong Brands",
    description: "Every venture is built as an independent brand with high quality standards, clear positioning, and dependable unit economics.",
    details: [
      "Brand identity & positioning",
      "Product & service quality design",
      "Core value validation"
    ]
  },
  {
    step: "03",
    title: "LAUNCH",
    subtitle: "Turn Ideas Into Real Businesses",
    description: "We transition from plans to live market delivery with reliable operations, accessible digital storefronts, and consistent customer service.",
    details: [
      "Structured launch execution",
      "Customer feedback integration",
      "Service reliability checks"
    ]
  },
  {
    step: "04",
    title: "SCALE",
    subtitle: "Build Systems & Sustainable Growth",
    description: "We build dependable operating systems, streamlined workflows, and strong customer support frameworks to sustain healthy growth.",
    details: [
      "Repeatable operational systems",
      "Quality assurance workflows",
      "Dedicated customer support"
    ]
  },
  {
    step: "05",
    title: "EXPAND",
    subtitle: "Enter New Markets & Widen the Group Portfolio",
    description: "Successful divisions establish a trusted foundation as TRIQOOON DYNASTY expands into new sectors and planned future ventures.",
    details: [
      "Cross-division operational synergy",
      "New sector expansion",
      "Long-term brand growth"
    ]
  }
];

export const INITIAL_FUTURE_CATEGORIES: FutureCategory[] = [
  {
    id: "tech",
    name: "Technology & Electronics",
    description: "Hardware intelligence, digital tools, and modern smart display electronics.",
    focusAreas: ["Smart Displays", "Digital Infrastructure", "Connected Hardware"],
    iconName: "Cpu"
  },
  {
    id: "ecommerce",
    name: "E-Commerce & Retail",
    description: "Online storefronts, specialized consumer brands, and streamlined product delivery.",
    focusAreas: ["Direct-To-Consumer", "Online Stores", "Retail Solutions"],
    iconName: "ShoppingBag"
  },
  {
    id: "digital-services",
    name: "Digital Services",
    description: "Modern, fast, and mobile-friendly web design and development for businesses and brands.",
    focusAreas: ["Company Websites", "Online Stores", "Web Engineering"],
    iconName: "Globe"
  },
  {
    id: "consumer-brands",
    name: "Consumer Brands",
    description: "Everyday products designed with safety, quality, and durability for families and homes.",
    focusAreas: ["Kids & Family", "Lifestyle Essentials", "Modern Home Living"],
    iconName: "Sparkles"
  },
  {
    id: "innovation",
    name: "Innovation & Emerging Markets",
    description: "Practical business ventures in growing consumer and commercial categories.",
    focusAreas: ["Smart Displays", "Modern Retail", "Emerging Sectors"],
    iconName: "Zap"
  },
  {
    id: "strategic-opportunities",
    name: "Future Expansion Areas",
    description: "Additional business divisions planned as the group grows steadily over time.",
    focusAreas: ["New Ventures", "Brand Incubation", "Long-Term Growth"],
    iconName: "TrendingUp"
  }
];

export const INITIAL_PRINCIPLES: Principle[] = [
  {
    id: "1",
    number: "01",
    title: "Integrity in Every Deal",
    description: "Honesty and transparent business practices form the non-negotiable foundation of every transaction and venture we manage."
  },
  {
    id: "2",
    number: "02",
    title: "Quality in Every Product & Service",
    description: "From mobile-friendly websites to children's products and smart displays, we deliver reliable quality that customers can trust."
  },
  {
    id: "3",
    number: "03",
    title: "Customer Satisfaction First",
    description: "Every division under Triqooon Dynasty is managed with a clear focus on fair service, dependability, and real value for customers."
  },
  {
    id: "4",
    number: "04",
    title: "Long-Term Growth Over Quick Profit",
    description: "We prioritize enduring trust, consistent quality, and sustainable growth rather than short-term wins."
  },
  {
    id: "5",
    number: "05",
    title: "Dedicated Customer Support",
    description: "We stand behind every offering with responsive, transparent, and dependable customer support."
  },
  {
    id: "6",
    number: "06",
    title: "Multiple Ventures, One Reliable Name",
    description: "Separate business divisions focused on their own markets, united by one consistent standard of trust and quality."
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [];
