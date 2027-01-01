import type { NavigationItem } from "@/types/content";

export const siteConfig = {
  name: "Markisa Studio",
  tagline: "Software grown with care.",
  description:
    "An independent software and product studio building thoughtful digital solutions and developing products of our own.",
  url: "https://markisa.app",
  ogImage: "/images/og.png",
  registration: {
    ssm: "202603329684",
    oldNumber: "RA0142356-P",
  },
  links: {
    email: "mailto:hello@markisa.app",
  },
} as const;

export const mainNavigation: NavigationItem[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Studio", href: "/studio" },
  { label: "Insights", href: "/insights" },
];

export const footerNavigation: NavigationItem[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Studio", href: "/studio" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export const routes = {
  home: "/",
  solutions: "/solutions",
  products: "/products",
  work: "/work",
  studio: "/studio",
  insights: "/insights",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} as const;
