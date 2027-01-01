# Markisa Studio — Project State

## Overview

Independent software and product studio website built with Next.js 15, TypeScript, Tailwind CSS v4.

## Completed Milestones

### Milestone 0 — Repository and Environment ✅

- Node.js v26.15.1, npm 11.21.3
- Next.js 15.5.31 with App Router
- TypeScript strict mode configured
- Tailwind CSS v4 configured
- ESLint configured
- Directory structure established (src/app, components, content, lib, types, config)
- `.env.example` created
- Production build verified

### Milestone 1 — Brand and Design System ✅

- Global CSS tokens (colors, spacing, widths)
- Typography: Space Grotesk, Inter, JetBrains Mono via next/font
- UI primitives: Button, Badge, SectionLabel, SectionHeading, Container
- Layout components: SiteHeader (sticky, scroll transition, mobile drawer), SiteFooter, MainContainer, PageContainer
- Business cards: Card, ServiceCard, ProductCard, ProjectCard, ArticleCard
- Type models: Product, Project, Article, Service, NavigationItem (with Zod)
- Site config with navigation and routes
- Hydration warning suppressed for browser extensions

### Milestone 2 — Homepage ✅

All 8 sections implemented:

1. Hero — "Thoughtful software. Built to grow."
2. Introduction — "Good software starts with understanding."
3. Solutions — 4 service cards
4. Our Products — TerusWash featured
5. Selected Work — project cards
6. Our Approach — Understand, Define, Build, Grow
7. Insights — latest 3 published articles
8. Final CTA — "Have an idea worth building?"

### Milestone 3 — Business Pages ✅

- `/solutions` — overview + 4 service detail pages (consistent structure: hero, problem, what we build, capabilities, approach, FAQ, CTA)
- `/products` — overview
- `/products/teruswash` — product detail
- `/work` — overview with project cards
- `/work/[slug]` — case study detail (dynamic, 404 on missing)
- `/studio` — about page with philosophy and engineering approach

### Milestone 4 — Content and Conversion ✅

- MDX integration via @next/mdx, next-mdx-remote/rsc, gray-matter
- Content loader (`src/lib/content.ts`)
- 3 insight articles as MDX with frontmatter
- `/insights` listing page
- `/insights/[slug]` article detail with MDX rendering
- Contact form with React Hook Form + Zod validation
- `/api/contact` route with server-side validation
- `/contact` page

### Milestone 5 — SEO and Quality ✅

- `sitemap.ts` — dynamic sitemap
- `robots.ts` — robots.txt
- `not-found.tsx` — 404 page
- Organization JSON-LD structured data
- Per-page metadata on all routes

## Completed Milestones

### Milestone 6 — Deployment (code-ready) ✅

- `vercel.json` — Vercel build configuration, cache headers, security headers
- `README.md` — deployment instructions for GitHub + Vercel + Cloudflare
- `.env.example` — environment variables including `NEXT_PUBLIC_SITE_URL`
- Production build verified (18 routes, all passing)

## Pending — Milestone 6 — Deployment (infrastructure)

Requires credentials not available in this environment:

- GitHub repository creation and push
- Vercel project import and environment variable configuration
- Cloudflare DNS setup for `markisa.app`
- Domain verification in Vercel
- Live production testing at https://markisa.app

## Routes Implemented

| Route | Type | Status |
|-------|------|--------|
| `/` | Static | ✅ |
| `/solutions` | Static | ✅ |
| `/solutions/custom-software` | Static | ✅ |
| `/solutions/web-applications` | Static | ✅ |
| `/solutions/automation` | Static | ✅ |
| `/solutions/ai-integration` | Static | ✅ |
| `/products` | Static | ✅ |
| `/products/teruswash` | Static | ✅ |
| `/work` | Static | ✅ |
| `/work/[slug]` | Dynamic | ✅ |
| `/studio` | Static | ✅ |
| `/insights` | Static | ✅ |
| `/insights/[slug]` | Dynamic | ✅ |
| `/contact` | Static | ✅ |
| `/api/contact` | API | ✅ |
| `/sitemap.xml` | Static | ✅ |
| `/robots.txt` | Static | ✅ |
| `/_not-found` | Static | ✅ |

## Dependencies

- next@15.5.31
- react@19.1.0, react-dom@19.1.0
- tailwindcss@4.1.14
- typescript@5.9.2
- zod@latest
- lucide-react
- class-variance-authority
- @radix-ui/react-slot
- @next/mdx@15.5.31
- @mdx-js/loader, @mdx-js/react
- gray-matter
- next-mdx-remote
- react-hook-form, @hookform/resolvers
- vercel.json

## Outstanding Issues

- ESLint 9 / eslint-config-next compatibility (pre-existing environment issue; lint fails but build passes)
- Email delivery not configured (contact form logs to console; needs provider integration)
- No real client case studies (using internal product work as placeholder)
- No real product screenshots or imagery

## Environment Variables Required

- `RESEND_API_KEY` or equivalent email provider key (for contact form email delivery)
- `NEXT_PUBLIC_SITE_URL` (optional, defaults to https://markisa.app)

## Last Updated

2026-12-31
