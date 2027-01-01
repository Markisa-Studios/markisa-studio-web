export type Currency = "MYR" | "USD";

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: {
    MYR: { amount: number; label: string };
    USD: { amount: number; label: string };
  };
  scope: string;
  deliverables: string[];
  exclusions: string[];
  addons: { name: string; price: { MYR: number; USD: number } }[];
  cta: { label: string; href: string };
}

export interface PricingCategory {
  id: string;
  name: string;
  description: string;
  packages: PricingPackage[];
}

export const pricingCategories: PricingCategory[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Business websites and landing pages for companies establishing their digital presence.",
    packages: [
      {
        id: "landing-page",
        name: "Landing Page",
        tagline: "A single, focused page.",
        description: "A single-page website designed to convert visitors into enquiries.",
        price: {
          MYR: { amount: 2500, label: "Starting from" },
          USD: { amount: 600, label: "Starting from" },
        },
        scope: "Single page, responsive design, contact form integration.",
        deliverables: [
          "Responsive single-page design",
          "Contact form integration",
          "Basic SEO setup",
          "Mobile optimisation",
        ],
        exclusions: [
          "Multi-page structure",
          "CMS integration",
          "E-commerce functionality",
        ],
        addons: [
          { name: "Additional page", price: { MYR: 800, USD: 200 } },
          { name: "Blog integration", price: { MYR: 1500, USD: 350 } },
        ],
        cta: { label: "Discuss this package", href: "/contact?service=landing-page" },
      },
      {
        id: "business-website",
        name: "Business Website",
        tagline: "Multi-page company site.",
        description: "A multi-page website for businesses that need a professional online presence.",
        price: {
          MYR: { amount: 5000, label: "Starting from" },
          USD: { amount: 1200, label: "Starting from" },
        },
        scope: "Up to 5 pages, responsive design, contact form, basic SEO.",
        deliverables: [
          "Up to 5 pages (Home, About, Services, Work, Contact)",
          "Responsive design across devices",
          "Contact form with validation",
          "Basic SEO and metadata",
          "Analytics integration",
        ],
        exclusions: [
          "Custom functionality or applications",
          "E-commerce",
          "Third-party integrations beyond contact form",
        ],
        addons: [
          { name: "Additional page", price: { MYR: 800, USD: 200 } },
          { name: "Blog/CMS", price: { MYR: 2000, USD: 500 } },
          { name: "Multi-language", price: { MYR: 3000, USD: 700 } },
        ],
        cta: { label: "Discuss this package", href: "/contact?service=business-website" },
      },
    ],
  },
  {
    id: "custom-development",
    name: "Custom Development",
    description: "Custom web applications and business systems tailored to your workflows.",
    packages: [
      {
        id: "web-application",
        name: "Web Application",
        tagline: "Interactive web app.",
        description: "A custom web application with user authentication, data management and business logic.",
        price: {
          MYR: { amount: 15000, label: "Starting from" },
          USD: { amount: 3500, label: "Starting from" },
        },
        scope: "Custom application with authentication, database and core business features.",
        deliverables: [
          "Custom application architecture",
          "User authentication and authorisation",
          "Database design and implementation",
          "Responsive frontend",
          "API development",
          "Deployment setup",
        ],
        exclusions: [
          "Third-party service fees",
          "Ongoing hosting costs",
          "Content creation",
        ],
        addons: [
          { name: "Admin dashboard", price: { MYR: 5000, USD: 1200 } },
          { name: "Role-based access", price: { MYR: 3000, USD: 700 } },
          { name: "Payment integration", price: { MYR: 4000, USD: 950 } },
        ],
        cta: { label: "Discuss this package", href: "/contact?service=web-application" },
      },
      {
        id: "business-system",
        name: "Business System",
        tagline: "Internal tools and operations.",
        description: "A comprehensive business system covering internal operations, reporting and workflows.",
        price: {
          MYR: { amount: 25000, label: "Starting from" },
          USD: { amount: 6000, label: "Starting from" },
        },
        scope: "Multi-module system with reporting, user management and integrations.",
        deliverables: [
          "Multi-module system design",
          "User and role management",
          "Reporting and dashboards",
          "Third-party integrations",
          "Data migration support",
          "Documentation",
        ],
        exclusions: [
          "Third-party service fees",
          "Ongoing hosting and maintenance",
          "Hardware procurement",
        ],
        addons: [
          { name: "Advanced reporting", price: { MYR: 5000, USD: 1200 } },
          { name: "Mobile companion app", price: { MYR: 15000, USD: 3500 } },
          { name: "API for third parties", price: { MYR: 4000, USD: 950 } },
        ],
        cta: { label: "Discuss this package", href: "/contact?service=business-system" },
      },
    ],
  },
  {
    id: "automation-ai",
    name: "Automation & AI",
    description: "Workflow automation, system integrations and AI-powered solutions.",
    packages: [
      {
        id: "automation",
        name: "Automation & Integration",
        tagline: "Connect and automate.",
        description: "Automate repetitive workflows and connect your existing tools into cohesive systems.",
        price: {
          MYR: { amount: 8000, label: "Starting from" },
          USD: { amount: 1900, label: "Starting from" },
        },
        scope: "Workflow automation and integration between existing systems.",
        deliverables: [
          "Process analysis and mapping",
          "Workflow automation design",
          "System integration development",
          "Testing and deployment",
          "Documentation",
        ],
        exclusions: [
          "Third-party service fees",
          "Ongoing monitoring",
          "New system development",
        ],
        addons: [
          { name: "Additional integration", price: { MYR: 3000, USD: 700 } },
          { name: "Scheduled reporting", price: { MYR: 2000, USD: 500 } },
        ],
        cta: { label: "Discuss this package", href: "/contact?service=automation" },
      },
      {
        id: "ai-solution",
        name: "AI-powered Solution",
        tagline: "Practical AI applications.",
        description: "AI integration that solves real business problems — document processing, search, assistants.",
        price: {
          MYR: { amount: 12000, label: "Starting from" },
          USD: { amount: 2800, label: "Starting from" },
        },
        scope: "AI feature integration into existing or new applications.",
        deliverables: [
          "AI use-case analysis",
          "Model selection and integration",
          "Application development",
          "Testing and evaluation",
          "Deployment",
        ],
        exclusions: [
          "AI provider API costs",
          "Model training data preparation",
          "Ongoing model hosting",
        ],
        addons: [
          { name: "Custom model fine-tuning", price: { MYR: 8000, USD: 1900 } },
          { name: "Advanced analytics", price: { MYR: 4000, USD: 950 } },
        ],
        cta: { label: "Discuss this package", href: "/contact?service=ai-solution" },
      },
    ],
  },
];
