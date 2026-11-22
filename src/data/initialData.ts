import { SiteSettings, Founder, Venture, FutureCategory, Principle, ApproachStep, Inquiry } from '../types';

export const INITIAL_SETTINGS: SiteSettings = {
  brandName: "TRIAQOON DYNASTY",
  primaryStatement: "Three Founders. One Dynasty.",
  secondaryStatement: "Building Beyond Limits.",
  heroHeadline: "WE DON'T JUST BUILD BUSINESSES.\nWE BUILD A DYNASTY.",
  heroSupportingText: "An independent business group driven by three founders, united by one ambition — to create, build and scale businesses that shape the future.",
  visionHeadline: "THE AMBITION IS BIGGER THAN ONE BUSINESS.",
  visionMainStatement: "Our ambition is to build a billion-dollar business empire through multiple ventures, strategic opportunities, innovation and disciplined execution.",
  missionStatement: "Create, Acquire and Scale Businesses That Shape the Future.",
  philosophy: "Think Big. Build Smart. Scale Beyond.",
  foundersHeadline: "THREE MINDS. ONE AMBITION.",
  foundersStatement: "Different perspectives. Shared ambition. One direction.",
  contactHeadline: "LET'S BUILD SOMETHING THAT LASTS.",
  contactCopy: "We believe meaningful businesses are built through the right ideas, people and partnerships.",
  contactEmail: "contact@triaqoon.com",
  socialLinks: {
    twitter: "https://x.com/triaqoon",
    linkedin: "https://linkedin.com/company/triaqoon-dynasty",
    instagram: "https://instagram.com/triaqoon",
  }
};

export const INITIAL_FOUNDERS: Founder[] = [
  {
    id: "rahmatullah",
    name: "RAHMATULLAH",
    role: "Co-Founder • Strategic Vision (Placeholder)",
    bio: "Placeholder for official biography. Focused on overarching group strategy, portfolio architecture, and long-term capital allocation across the Dynasty ventures.",
    philosophy: "Calculated foresight turns ambitious visions into unshakeable realities.",
    story: "As a co-founder of TRIAQOON DYNASTY, Rahmatullah contributes strategic governance and vision alignment. (This profile content can be fully edited via the Admin Console).",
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
    name: "KORE",
    tagline: "Enterprise Digital Architecture & Digital Services",
    category: "Digital Services",
    status: "Active",
    shortDescription: "A business and digital services venture delivering high-performance web platforms, digital systems, and enterprise technology solutions.",
    fullDescription: "KORE operates as the digital flagship within TRIAQOON DYNASTY. Specializing in high-end web platforms, bespoke software architecture, and modern digital business solutions, KORE builds the technological foundations that power modern ventures.",
    services: [
      "Custom Web Engineering & Web Applications",
      "Digital Transformation & System Architecture",
      "Enterprise UI/UX Design & Brand Systems",
      "Cloud Infrastructure & Performance Optimization",
      "Strategic Digital Consultation"
    ],
    logoUrl: "",
    previewImage: "/assets/images/triaqoon-hq-panoramic.jpg",
    websiteUrl: "https://kore.dynasty",
    foundedYear: "2024",
    highlights: [
      "End-to-End Digital Engineering Capabilities",
      "Scalable Micro-Architecture Foundations",
      "Bespoke High-Converting Digital Platforms"
    ],
    isFeatured: true
  },
  {
    id: "wooobey",
    slug: "wooobey",
    name: "WOOOBEY",
    tagline: "Next-Phase Commercial Venture & Brand Platform",
    category: "Consumer & Enterprise Brands",
    status: "In Development",
    shortDescription: "A separate business venture currently undergoing proprietary development, brand architecture, and target market validation.",
    fullDescription: "WOOOBEY is a strategic commercial initiative developed under the TRIAQOON DYNASTY umbrella. Managed in an active incubation phase, its operational framework, offerings, and customer touchpoints are being crafted to disrupt target industry channels.",
    services: [
      "Proprietary Venture Model Under Incubation",
      "Category Strategy & Market Positioning",
      "Scalable Commercial Infrastructure",
      "Omnichannel Deployment Engine"
    ],
    logoUrl: "",
    previewImage: "/assets/images/triaqoon-hq-front.jpg",
    websiteUrl: "",
    foundedYear: "2025",
    highlights: [
      "Dynamic Venture Architecture",
      "High Growth Potential Sector",
      "Comprehensive Dynasty Synergy"
    ],
    isFeatured: true
  },
  {
    id: "trendooox",
    slug: "trendooox",
    name: "TRENDOOOX",
    tagline: "Curated Trending Consumer Products & Smart Gadgets",
    category: "E-Commerce & Retail",
    status: "Coming Soon",
    shortDescription: "A trending-products and smart gadgets e-commerce venture engineered to curate, validate, and distribute the world's most sought-after lifestyle innovations.",
    fullDescription: "TRENDOOOX monitors rapid market trends, social commerce signals, and consumer demands across international markets. Built around agile supply chains and viral product discovery, it delivers top-tier trending gadgets to modern global consumers.",
    services: [
      "High-Velocity Trending Gadget Curation",
      "Direct-To-Consumer Global Distribution",
      "Trend Sourcing & Quality Validation",
      "Data-Driven Consumer Experience"
    ],
    logoUrl: "",
    previewImage: "/assets/images/triaqoon-citadel-aerial.jpg",
    websiteUrl: "",
    foundedYear: "2025",
    highlights: [
      "Real-Time Consumer Trend Analysis",
      "Agile Global Supply Chains",
      "High Customer Satisfaction Benchmark"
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
    description: "Successful ventures do not remain isolated; they cross-pollinate, expand internationally, and solidify TRIAQOON DYNASTY as a diversified conglomerate.",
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
    focusAreas: ["Lifestyle Essentials", "Personal Care", "Modern Home Living"],
    iconName: "Sparkles"
  },
  {
    id: "innovation",
    name: "Innovation & Emerging Markets",
    description: "Disruptive business frontiers in high-growth developing economies and new market paradigms.",
    focusAreas: ["FinTech Infrastructure", "Clean Innovation", "Frontier Commercial Vectors"],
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
    title: "Ambition Without Limits",
    description: "We refuse to operate within conventional bounds. Our long-term mission requires bold thinking, daring capital allocation, and an appetite for monumental achievements."
  },
  {
    id: "2",
    number: "02",
    title: "Ownership Mindset",
    description: "We act as long-term owners, not transient managers. Every decision is measured against multi-decade compounding rather than short-term convenience."
  },
  {
    id: "3",
    number: "03",
    title: "Strategic Execution",
    description: "Grand vision is worthless without flawless operational execution. We believe in meticulous planning, systematic follow-through, and unrelenting discipline."
  },
  {
    id: "4",
    number: "04",
    title: "Long-Term Thinking",
    description: "Dynasties are not formed overnight. We invest with patience, build resilient foundations, and prioritize enduring strength over temporary hype."
  },
  {
    id: "5",
    number: "05",
    title: "Innovation First",
    description: "Static businesses fade. We continuously challenge our own business models, integrate modern technologies, and lead rather than follow market paradigms."
  },
  {
    id: "6",
    number: "06",
    title: "Sustainable Growth",
    description: "Growth must be financially sound, operationally robust, and capable of generating real economic value for all stakeholders across our ventures."
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: "inq-1",
    type: "partnership",
    name: "Alexander Vance",
    email: "alexander@vanceholdings.ch",
    organization: "Vance Global Capital",
    subject: "Strategic Synergy & Commercial Alliance",
    message: "We have been monitoring TRIAQOON DYNASTY's multi-venture framework. We would appreciate an introductory meeting with the founders to discuss co-investment opportunities in upcoming ventures.",
    createdAt: "2026-11-20T14:30:00Z",
    status: "unread"
  },
  {
    id: "inq-2",
    type: "proposal",
    name: "Elena Rostova",
    email: "e.rostova@techvector.io",
    organization: "TechVector Global",
    subject: "KORE Digital Services Partnership Proposal",
    message: "We are seeking high-tier enterprise development for our European operations and believe KORE is uniquely positioned to handle our system architecture.",
    createdAt: "2026-11-18T09:15:00Z",
    status: "read"
  }
];
