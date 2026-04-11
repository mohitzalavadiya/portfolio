import { LayoutTemplate, Code, Gauge } from "lucide-react";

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

export type Skill = {
  name: string;
  level: number;
};

export type SkillCategory = {
  category: string;
  skills: Skill[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  techStack: string[];
};

export type Service = {
  iconName: "LayoutTemplate" | "Code" | "Gauge";
  title: string;
  description: string;
  price: string;
  features: string[];
};

export type Testimonial = {
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
};

export type Strength = {
  iconName: "Code2" | "Zap" | "Target" | "Laptop";
  title: string;
  description: string;
};

export const strengthsData: Strength[] = [
  {
    iconName: "Code2",
    title: "Clean Architecture",
    description: "Building scalable, maintainable architectures using modern design patterns and modular components."
  },
  {
    iconName: "Zap",
    title: "Performance First",
    description: "Optimizing load times, reducing bundle sizes, and ensuring smooth 60fps animations."
  },
  {
    iconName: "Target",
    title: "Problem Solving",
    description: "Translating complex business requirements into elegant and intuitive technical solutions."
  },
  {
    iconName: "Laptop",
    title: "Pixel Perfect UI",
    description: "Extreme attention to detail, matching Figma designs closely with accessible HTML/CSS."
  }
];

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

export const skillsData: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "TypeScript", level: 85 },
      { name: "Redux / Zustand", level: 80 },
    ]
  },
  {
    category: "Styling & UI",
    skills: [
      { name: "Tailwind CSS", level: 95 },
      { name: "CSS / SCSS", level: 90 },
      { name: "Framer Motion", level: 75 },
      { name: "Shadcn UI", level: 90 },
      { name: "Figma (Design/Handoff)", level: 70 },
    ]
  },
  {
    category: "Tools & Others",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "REST APIs / GraphQL", level: 85 },
      { name: "Vercel / Netlify", level: 85 },
      { name: "Jest / React Testing Lib", level: 70 },
      { name: "Webpack / Vite", level: 80 },
    ]
  }
];

export const experienceData: Experience[] = [
  {
    role: "Senior Frontend Developer",
    company: "TechNova Solutions",
    period: "2024 - Present",
    description: "Leading the frontend architecture for an enterprise SaaS platform. Mentoring junior developers and establishing CI/CD best practices for UI delivery.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"]
  },
  {
    role: "Frontend Engineer",
    company: "Elevate UX",
    period: "2023 - 2024",
    description: "Developed and maintained highly interactive e-commerce storefronts. Improved Core Web Vitals by 40% through code splitting and image optimization.",
    techStack: ["React", "JavaScript", "SCSS", "Redux Toolkit"]
  },
  {
    role: "Web Developer",
    company: "Creative Studio",
    period: "2022 - 2023",
    description: "Built pixel-perfect landing pages and marketing websites. Integrated CMS solutions and improved SEO metrics for client portfolios.",
    techStack: ["HTML5", "CSS3", "JavaScript", "WordPress"]
  }
];

export const servicesData: Service[] = [
  {
    iconName: "LayoutTemplate",
    title: "Landing Page Development",
    description: "High-converting, visually stunning one-page websites perfect for product launches, events, or marketing campaigns.",
    price: "From $499",
    features: ["Responsive Design", "SEO Optimized", "Lead Capture Form", "Framer Motion Animations"]
  },
  {
    iconName: "Code",
    title: "Business Website Development",
    description: "Comprehensive multi-page websites tailored for agencies, consultancies, and established businesses.",
    price: "From $1,499",
    features: ["CMS Integration", "Custom Domain Setup", "Analytics Dashboard", "Premium UI/UX Design"]
  },
  {
    iconName: "Code",
    title: "React / Next.js App Development",
    description: "Complex, data-driven web applications and SaaS portals utilizing modern React architectures.",
    price: "Custom",
    features: ["Authentication Flow", "Database Integration", "State Management", "API Development"]
  },
  {
    iconName: "Gauge",
    title: "Website Performance Optimization",
    description: "Deep technical audits and refactoring to achieve 90+ Lighthouse scores and sub-second load times.",
    price: "From $299",
    features: ["Core Web Vitals Audit", "Image Optimization", "Bundle Size Reduction", "Lazy Loading Implementation"]
  }
];

export const testimonialsData: Testimonial[] = [
  {
    name: "Sarah Jenkins",
    role: "Product Manager at TechFlow",
    content: "Mohit completely transformed our frontend architecture. His attention to detail and deep understanding of Next.js helped us reduce load times by over 40%. A true professional who delivers on his promises.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    rating: 5
  },
  {
    name: "David Chen",
    role: "Founder, StartupX",
    content: "Working with Mohit was an absolute pleasure. He didn't just write code; he actively contributed to our product discussions and improved our UI/UX immensely. The final product exceeded our expectations.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "Lead Designer at Creative Duo",
    content: "As a designer, it's rare to find developers who actually care about pixel perfection. Mohit nailed every single interaction and animation I designed. His implementation of Framer Motion is top-notch.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    rating: 5
  }
];

// Helper to get a project by slug
export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find(project => project.slug === slug);
}
