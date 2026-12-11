import { SiteSettings, Founder, Venture, FutureCategory, Principle, ApproachStep, Inquiry } from '../types';

export const INITIAL_SETTINGS: SiteSettings = {
  brandName: "TRIQOOON DYNASTY",
  primaryStatement: "Three Partners. Many Ventures. One Vision.",
  secondaryStatement: "Building Beyond Limits.",
  heroHeadline: "TRIQOOON DYNASTY",
  heroSupportingText: "Triqooon Dynasty is a multi-business company founded by three entrepreneurs. We build, launch and grow businesses across different sectors, bringing quality products and services under one trusted name.",
  shortIntro: "We believe strong businesses are built on trust, quality and teamwork. Each venture under Triqooon Dynasty is run with the same values: honesty, customer focus and long-term thinking.",
  aboutSummary: "Triqooon Dynasty was founded by three partners who share one idea: to build many successful businesses together instead of just one. Combining our different skills and experience, we plan, start and manage ventures across multiple industries.",
  visionHeadline: "THE AMBITION IS BIGGER THAN ONE BUSINESS.",
  visionMainStatement: "To grow into a respected business group with a diverse portfolio of ventures.",
  missionStatement: "To create reliable, customer-focused businesses that deliver real value.",
  philosophy: "Think Big. Build Smart. Scale Beyond.",
  valuesList: [
    "Integrity in every deal",
    "Quality in every product and service",
    "Teamwork between partners",
    "Long-term growth over quick profit"
  ],
  whyChooseUs: [
    "Three partners, shared responsibility",
    "Transparent business practices",
    "Focus on quality and customer satisfaction",
    "Strong support before and after sale"
  ],
  businessesIntro: "Triqooon Dynasty operates through separate business divisions, each focused on its own market.",
  businessesOutro: "More ventures are planned as the group grows.",
  foundersHeadline: "THREE MINDS. ONE AMBITION.",
  foundersStatement: "Different perspectives. Shared ambition. One direction.",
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

export const INITIAL_FOUNDERS: Founder[] = [
  {
    id: "rahmatullah",
    name: "RAHMATULLAH",
    role: "Co-Founder • Strategic Vision (Placeholder)",
    bio: "Placeholder for official biography. Focused on overarching group strategy, portfolio architecture, and long-term capital allocation across the Dynasty ventures.",
    philosophy: "Calculated foresight turns ambitious visions into unshakeable realities.",
    story: "As a co-founder of TRIQOOON DYNASTY, Rahmatullah contributes strategic governance and vision alignment. (This profile content can be fully edited via the Admin Console).",
    image: "/assets/images/founder-placeholder.svg",
    order: 1
  },
  {
    id: "faheem",
    name: "FAHEEM",
    role: "Co-Founder • Operations & Scaling (Placeholder)",
    bio: "Placeholder for official biography. Focused on execution dynamics, organizational infrastructure, operational excellence, and enterprise-wide scaling.",
    philosophy: "Disciplined execution is the true separator between an idea and an enduring empire.",
    story: "Driving operational cohesion across the group's distinct companies, Faheem structures scalable systems designed to withstand hypergrowth and market fluctuations.",
    image: "/assets/images/founder-placeholder.svg",
    order: 2
  },
  {
    id: "refnise",
    name: "REFNISE",
    role: "Co-Founder • Innovation & Product (Placeholder)",
    bio: "Placeholder for official biography. Focused on emerging tech ecosystems, venture incubation, consumer psychology, and disruptive product design.",
    philosophy: "Innovation is not accidental; it is the deliberate pursuit of tomorrow's standards today.",
    story: "Spearheading incubation vectors within the Dynasty ecosystem, Refnise focuses on product differentiation, market opportunity identification, and modern digital user experiences.",
    image: "/assets/images/founder-placeholder.svg",
    order: 3
  }
];

export const INITIAL_VENTURES: Venture[] = [
  {
    id: "kore",
    slug: "kore",
    name: "Web Design & Development",
    tagline: "KORE • Modern Websites & Full Online Stores",
    category: "Division 01 • Digital & Web",
    status: "Active",
    shortDescription: "We design and build modern, fast and mobile-friendly websites for businesses, shops and brands. From simple company websites to full online stores, we help businesses build a strong online presence.",
    fullDescription: "Operating as our Web Design & Development division (KORE), we design and build modern, fast and mobile-friendly websites for businesses, shops and brands. From simple company websites to full online stores, we help businesses build a strong online presence.",
    services: [
      "Modern, Fast & Mobile-Friendly Websites",
      "Simple Company & Corporate Websites",
      "Full Online Stores & E-Commerce Platforms",
      "Strong Online Presence & Brand Web Systems"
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
    tagline: "WOOOBEY • Fun, Safe & Quality Products for Children",
    category: "Division 02 • Kids & Parenting",
    status: "In Development",
    shortDescription: "Wooobey is our kids' brand, created for children and their parents. We bring fun, safe and quality products for kids, designed to make childhood brighter and parenting easier.",
    fullDescription: "Wooobey is our kids' brand, created for children and their parents. We bring fun, safe and quality products for kids, designed to make childhood brighter and parenting easier.",
    services: [
      "Fun & Engaging Products for Children",
      "Safe, Tested & Quality Kids Essentials",
      "Parent-Friendly Practical Solutions",
      "Childhood-Focused Brand Experience"
    ],
    logoUrl: "",
    previewImage: "",
    websiteUrl: "",
    foundedYear: "2025",
    highlights: [
      "Created for Children and Parents",
      "Safety & Quality First Standard",
      "Designed to Make Parenting Easier"
    ],
    isFeatured: true
  },
  {
    id: "trendooox",
    slug: "trendooox",
    name: "Smart Display Products",
    tagline: "TRENDOOOX • Holographic LED Fans & Modern Displays",
    category: "Division 03 • Display Technology",
    status: "Coming Soon",
    shortDescription: "Wall-mounted holographic LED fans and modern display products, sold online to homes and businesses.",
    fullDescription: "Our Smart Display Products division (TRENDOOOX) brings wall-mounted holographic LED fans and modern display products, sold online to homes and businesses.",
    services: [
      "Wall-Mounted Holographic LED Fans",
      "Modern Commercial & Home Display Products",
      "Direct Online Ordering & Delivery",
      "Reliable Before & After Sale Support"
    ],
    logoUrl: "",
    previewImage: "",
    websiteUrl: "",
    foundedYear: "2025",
    highlights: [
      "Next-Gen Holographic LED Visuals",
      "Built for Both Homes & Businesses",
      "Seamless Online Availability"
    ],
    isFeatured: true
  }
];

export const INITIAL_APPROACH: ApproachStep[] = [
  {
    step: "01",
    title: "DISCOVER",
    subtitle: "Identify Opportunities & Emerging Markets",
    description: "We constantly scout for market asymmetries, consumer behavioral shifts, and neglected vertical opportunities where superior execution yields immense leverage.",
    details: [
      "Macro & micro economic trend scanning",
      "Deep consumer friction analysis",
      "Competitive vacuum mapping"
    ]
  },
  {
    step: "02",
    title: "CREATE",
    subtitle: "Develop Business Concepts & Strong Brands",
    description: "Every venture is conceptualized as an independent brand with uncompromising design standards, resilient unit economics, and proprietary intellectual capital.",
    details: [
      "Brand identity & positioning engineering",
      "Financial model stress testing",
      "Prototyping & core value proposition validation"
    ]
  },
  {
    step: "03",
    title: "LAUNCH",
    subtitle: "Turn Ideas Into Real Businesses",
    description: "We transition from theoretical blueprints to live market execution with precision go-to-market strategies, rapid customer acquisition, and swift operational cadence.",
    details: [
      "High-impact launch orchestration",
      "Tight feedback loop integration",
      "Early product-market resonance testing"
    ]
  },
  {
    step: "04",
    title: "SCALE",
    subtitle: "Build Systems, Teams & Sustainable Growth",
    description: "Growth without stability leads to collapse. We build institutional-grade operating systems, automated workflows, and exceptional talent frameworks.",
    details: [
      "Repeatable operational playbooks",
      "Capital reinvestment protocols",
      "Team leadership architecture"
    ]
  },
  {
    step: "05",
    title: "EXPAND",
    subtitle: "Enter New Markets & Widen the Dynasty Ecosystem",
    description: "Successful ventures do not remain isolated; they cross-pollinate, expand internationally, and solidify TRIQOOON DYNASTY as a diversified conglomerate.",
    details: [
      "Cross-venture strategic synergies",
      "Geographic & vertical expansion",
      "Long-term asset consolidation"
    ]
  }
];

export const INITIAL_FUTURE_CATEGORIES: FutureCategory[] = [
  {
    id: "tech",
    name: "Technology & Electronics",
    description: "Hardware intelligence, proprietary digital tools, and next-generation smart electronic accessories.",
    focusAreas: ["Smart Consumer Tech", "SaaS Infrastructure", "Connected Hardware"],
    iconName: "Cpu"
  },
  {
    id: "ecommerce",
    name: "E-Commerce & Retail",
    description: "High-velocity consumer retail platforms, specialized lifestyle brands, and global fulfillment networks.",
    focusAreas: ["Direct-To-Consumer", "Omnichannel Retail", "Global Dropship Logistics"],
    iconName: "ShoppingBag"
  },
  {
    id: "digital-services",
    name: "Digital Services",
    description: "B2B enterprise solutions, software development, creative digital engines, and performance consulting.",
    focusAreas: ["Enterprise Software", "Creative Tech", "Growth Systems"],
    iconName: "Globe"
  },
  {
    id: "consumer-brands",
    name: "Consumer Brands",
    description: "Premium everyday products designed with modern aesthetics, durability, and brand loyalty.",
    focusAreas: ["Lifestyle Essentials", "Kids & Family", "Modern Home Living"],
    iconName: "Sparkles"
  },
  {
    id: "innovation",
    name: "Innovation & Emerging Markets",
    description: "Disruptive business frontiers in high-growth developing economies and new market paradigms.",
    focusAreas: ["Smart Displays", "Clean Innovation", "Frontier Commercial Vectors"],
    iconName: "Zap"
  },
  {
    id: "strategic-opportunities",
    name: "Strategic Opportunities",
    description: "Opportunistic business acquisitions, strategic equity ventures, and high-yield asset creation.",
    focusAreas: ["Venture Acquisitions", "Joint Ventures", "Asset Holding Structures"],
    iconName: "TrendingUp"
  }
];

export const INITIAL_PRINCIPLES: Principle[] = [
  {
    id: "1",
    number: "01",
    title: "Integrity in Every Deal",
    description: "Honesty and transparent business practices form the non-negotiable foundation of every partnership, transaction, and venture we run."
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
    title: "Teamwork Between Partners",
    description: "Three entrepreneurs with shared responsibility — combining distinct skills and experience to plan, launch, and manage ventures together."
  },
  {
    id: "4",
    number: "04",
    title: "Long-Term Growth Over Quick Profit",
    description: "We prioritize enduring trust, customer satisfaction, and sustainable growth rather than short-term wins."
  },
  {
    id: "5",
    number: "05",
    title: "Customer Focus & Support",
    description: "Every business division is structured around real customer value, backed by strong support both before and after sale."
  },
  {
    id: "6",
    number: "06",
    title: "Multi-Sector Innovation",
    description: "We are not limited to one industry — continuously building, launching, and growing new businesses across emerging sectors."
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [];
