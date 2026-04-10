export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  // Case Study fields
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  results: string[];
  screenshots?: string[]; // Optional additional images
};

export const projectsData: Project[] = [
  {
    id: "1",
    slug: "saas-analytics-dashboard",
    title: "SaaS Analytics Dashboard",
    description: "A comprehensive analytics dashboard for SaaS businesses, featuring real-time data visualization, customizable widgets, and dark mode support.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    techStack: ["React", "Next.js", "Tailwind CSS", "Recharts"],
    liveUrl: "#",
    githubUrl: "#",
    overview: "Built a fully customizable and dynamic analytics dashboard utilized by SaaS managers to track crucial KPIs, user demographics, and revenue streams in real time.",
    problem: "The client previously relied on a massive, slow-loading spreadsheet system to track KPIs. They needed a high-performance web solution that could query and graphically render hundreds of thousands of data points instantly.",
    solution: "I architected a complex dashboard utilizing Next.js for server-side rendering and Recharts for responsive, highly intricate data graphing. Optimized rendering strictly limits DOM repaints so data streaming won't freeze the client browser.",
    keyFeatures: [
      "Real-time WebSocket data streaming",
      "Dynamic data-grid exportable to CSV",
      "Customizable user widgets using drag-and-drop",
      "Integrated Dark/Light theme switching"
    ],
    results: [
      "Reduced dashboard load time by over 75%",
      "Increased user engagement and session duration by 40%",
      "Successfully handles 500,000+ data rows with no UI blocking"
    ]
  },
  {
    id: "2",
    slug: "ecommerce-storefront",
    title: "E-Commerce Storefront",
    description: "High-performance headless e-commerce store with seamless cart functionality, secure checkout, and optimized image delivery.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop",
    techStack: ["Next.js", "TypeScript", "Stripe", "Zustand"],
    liveUrl: "#",
    githubUrl: "#",
    overview: "Developed a rapid, headless commerce solution integrated with a robust CMS and Stripe for a modern retail brand looking to expand online.",
    problem: "The brand's previous Shopify template suffered from brutal performance scores on mobile and had an overly complicated, unoptimized checkout flow that caused high cart abandonment.",
    solution: "Transitioned to a headless architecture using Next.js App Router for extreme performance gains. Implemented Zustand for lightning-fast global state manipulation on the user cart without prop-drilling or Context bottlenecking.",
    keyFeatures: [
      "Instant page transitions with Next.js prefetching",
      "Frictionless Stripe checkout session integration",
      "Robust client-side product filtering mechanism",
      "Lighthouse 100/100 performance across all devices"
    ],
    results: [
      "Dropped cart abandonment rates by 22%",
      "Increased Mobile conversion rate significantly thanks to sub-second load times",
      "Boosted organic SEO traffic drastically"
    ]
  },
  {
    id: "3",
    slug: "financial-planning-tool",
    title: "Financial Planning Tool",
    description: "Interactive web app for personal finance management, allowing users to track expenses and forecast savings with complex form validations.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop",
    techStack: ["React", "Framer Motion", "React Hook Form", "Firebase"],
    liveUrl: "#",
    githubUrl: "#",
    overview: "An interactive, slickly animated personal finance aggregator built focusing on strict data integrity and a frictionless input experience.",
    problem: "Personal finance tools are inherently dry and often frustrating to engage with due to clunky forms and delayed responsiveness.",
    solution: "Built a highly responsive application focused heavily on micro-interactions with Framer Motion, utilizing intricate validation with React Hook Form to guide user inputs intuitively without frustrating reloads and post-backs.",
    keyFeatures: [
      "Complex, multi-step asynchronous reactive forms",
      "Real-time chart projection using calculated algorithmic predictions",
      "Authentication and live sync with Firebase",
      "Gamified milestone tracking for personal goals"
    ],
    results: [
      "Obtained 5,000 active users within the first month of beta",
      "Zero reported data-validation glitches over thousands of unique sessions",
      "Consistently praised for superior UX compared to legacy alternatives"
    ]
  },
  {
    id: "4",
    slug: "real-estate-directory",
    title: "Real Estate Directory",
    description: "Property listing platform with advanced filtering, interactive maps integration, and server-side rendering for improved SEO.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop",
    techStack: ["Next.js", "PostgreSQL", "Prisma", "Google Maps API"],
    liveUrl: "#",
    githubUrl: "#",
    overview: "A comprehensive map-based real-estate directory allowing seamless property exploration entirely controlled by the user's viewport on the map.",
    problem: "Traditional real-estate portals suffer from sluggish map manipulation and poor SEO since properties load heavily on the client post-render.",
    solution: "Utilized Next.js dynamic parallel routing and server components to guarantee every listing was fully indexed by Google immediately. Connected the Google Maps boundary explicitly into the database search algorithm to retrieve bounds-only elements instantly.",
    keyFeatures: [
      "Bidirectional Map and List synchronization",
      "Server-side pagination and aggressive caching strategies",
      "Type-safe database interactions with Prisma ORM",
      "Smooth skeleton-loaders and deferred component mapping"
    ],
    results: [
      "Rendered 10x faster than the competitor's equivalent application",
      "Generated vast amounts of organic geographical search traffic via Server Side SEO",
      "Increased daily active use due to hyper-responsive map dragging controls"
    ]
  }
];

// Helper to get a project by slug
export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find(project => project.slug === slug);
}
