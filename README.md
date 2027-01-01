# Markisa Studio

Official website for Markisa Studio — an independent software and product studio.

**Tagline:** Software grown with care.

**Live:** https://markisa.app

## Stack

- Next.js 15 App Router
- React 19
- TypeScript (strict)
- Tailwind CSS v4
- MDX for content
- Vercel (deployment)

## Requirements

- Node.js 22.x
- npm 10+

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Available scripts

```bash
npm run dev       # Local development
npm run lint      # ESLint
npm run typecheck # TypeScript validation
npm run build     # Build for Cloudflare Workers (OpenNext)
npm run build:next # Plain Next.js production build
npm run start     # Run production server
```

> `npm run build` runs OpenNext, which in turn calls `npm run build:next` to build Next.js. Keep those two scripts separate to avoid recursion.

## Deployment (Cloudflare Workers)

Cloudflare Workers Builds settings:

- Build command: `npm run build`
- Deploy command: `npx opennextjs-cloudflare deploy`

For CLI deployment, run `npm run deploy`.

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the repo in Vercel.
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `.next` (auto-detected for Next.js)
   - Install Command: `npm install`
4. Add environment variables from `.env.example` in Vercel project settings:
   - `RESEND_API_KEY` (contact form email delivery)
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
   - `NEXT_PUBLIC_SITE_URL=https://markisa.app`
   - `TURNSTILE_SECRET_KEY` (optional, bot protection)
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (optional, bot protection)
5. Deploy on the `main` branch.
6. Add domain `markisa.app` in Vercel project settings.
7. Configure Cloudflare DNS to point to the Vercel deployment.

## Project status

All milestones 0–5 complete:

- **M0** Repository and environment — working Next.js foundation
- **M1** Brand and design system — design tokens, typography, UI components, layout
- **M2** Homepage — all 8 sections per specification
- **M3** Business pages — solutions, products, work, studio, case studies
- **M4** Content and conversion — MDX insights, contact form with Zod validation
- **M5** SEO and quality — sitemap, robots.txt, 404 page, structured data

Milestone 6 (deployment) is ready — production build succeeds.

## Environment variables

See `.env.example`. Required for contact form delivery: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Optional: Turnstile keys for bot protection.

## Architecture notes

- App Router with React Server Components by default.
- Strict TypeScript and `@/*` alias mapped to `src/*`.
- Tailwind CSS v4 PostCSS integration.
- No database or custom CMS — content-driven with MDX and structured JSON files.
- Contact form posts to `/api/contact` with server-side Zod validation.
