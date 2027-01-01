import { z } from "zod";

export const ProductStatusSchema = z.enum(["live", "development", "coming-soon"]);
export type ProductStatus = z.infer<typeof ProductStatusSchema>;

export interface Product {
  slug: string;
  name: string;
  description: string;
  category: string;
  status: ProductStatus;
  websiteUrl?: string;
  image?: string;
  featured?: boolean;
}

export const productSchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  category: z.string(),
  status: ProductStatusSchema,
  websiteUrl: z.string().url().optional().or(z.literal("")),
  image: z.string().optional(),
  featured: z.boolean().optional(),
});

export interface Project {
  slug: string;
  title: string;
  summary: string;
  industry: string;
  services: string[];
  technologies: string[];
  challenge?: string;
  solution?: string;
  outcomes?: string;
  published?: boolean;
}

export const projectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  industry: z.string(),
  services: z.array(z.string()),
  technologies: z.array(z.string()),
  challenge: z.string().optional(),
  solution: z.string().optional(),
  outcomes: z.string().optional(),
  published: z.boolean().optional(),
});

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  coverImage?: string;
  published?: boolean;
  readingTime?: number;
}

export const articleSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  author: z.string(),
  publishedAt: z.string(),
  updatedAt: z.string(),
  coverImage: z.string().optional(),
  published: z.boolean().optional(),
  readingTime: z.number().optional(),
});

export interface Service {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  icon?: string;
  link?: string;
}

export const serviceSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  longDescription: z.string().optional(),
  icon: z.string().optional(),
  link: z.string().optional(),
});

export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
}

export const navigationItemSchema = z.object({
  label: z.string(),
  href: z.string(),
  external: z.boolean().optional(),
});
