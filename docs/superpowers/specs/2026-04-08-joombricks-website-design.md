# Joombricks.com Website Design Spec

## Overview

Company website for Joombricks -- an AI startup studio with two divisions (AI Products and Commerce). The site serves as the primary web presence, showcasing products and driving leads.

## Technical Stack

- **Framework:** Next.js 16 App Router
- **Hosting:** Vercel
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Rendering:** Static Site Generation (SSG) for all pages
- **Domain:** joombricks.com (DNS pointed from GoDaddy to Vercel)

## Pages

### Homepage (`/`)

Scroll sections in order:

1. **Hero** -- Full-viewport section. Headline: "We build AI products that solve real business problems". Animated subtitle cycling through product names. CTA button scrolls to products section.

2. **Divisions** -- Two side-by-side cards:
   - Joombricks AI: AI product development, SaaS products, data engineering consulting, AI agent development
   - Joombricks Commerce: eBay, Amazon, Facebook Marketplace reselling

3. **Products Grid** -- 2x3 grid (or responsive) showing all 5 products. Each card has: icon/emoji, product name, one-liner description, status badge (Live / Building / Coming Soon), link to product detail page.

4. **About** -- Two parts:
   - Company: Mission statement, founding story, "one company, multiple products" positioning
   - Founder: Data engineering background, skills, professional photo placeholder

5. **Tech Stack** -- Grid of technology icons/logos used across products (Python, TypeScript, Next.js, FastAPI, PostgreSQL, OpenAI, etc.)

6. **Contact** -- Form with fields: name, email, message. Also displays direct email. Form submissions go to a serverless API route or third-party service (Formspree/Resend).

### Product Detail Pages (`/products/[slug]`)

One page per product, all following the same template:

| Product | Slug | Status | External Link |
|---------|------|--------|---------------|
| AgentIdeas | `agentideas` | Live | agentideas.app (if exists) |
| Prelegal | `prelegal` | Building | -- |
| FinAlly | `finally` | Building | -- |
| MediNotes Pro | `medinotes-pro` | Building | -- |
| FlipEngineBot | `flipenginebot` | Building | -- |

Each product page contains:
- Hero with product name and one-liner
- Problem statement (what pain point it solves)
- Solution description (how the product works)
- Key features (3-4 bullet points)
- Screenshot/mockup placeholder area
- CTA: link to live app OR "Coming Soon -- join waitlist" email capture

## Visual Design

### Color Palette

| Role | Value | Usage |
|------|-------|-------|
| Background | `#0a0a0a` | Page background |
| Card BG | `#141414` | Cards, sections with contrast |
| Primary accent | `#d4af37` | Gold -- buttons, highlights, borders |
| Primary text | `#f5f5f5` | Headings, body text |
| Secondary text | `#a0a0a0` | Descriptions, meta text |
| Hover accent | `#e5c343` | Button/link hover states |

### Typography

- Headings: Inter or similar modern sans-serif, bold weight
- Body: Same family, regular weight
- Monospace for tech stack labels (optional)

### Animations

- Scroll-triggered fade-in for sections (Framer Motion)
- Hero text typing/cycling animation
- Product card hover lift effect
- Smooth scroll between sections

### Responsive Breakpoints

- Mobile: single column, stacked layout
- Tablet: 2-column grids
- Desktop: full layout with side-by-side sections

## Data Model

Products are defined as a static array (no CMS needed). Each product:

```typescript
type Product = {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  status: 'live' | 'building' | 'coming-soon';
  features: string[];
  externalUrl?: string;
  icon: string; // emoji or icon name
};
```

## Contact Form

- Client-side validation (required fields, email format)
- Server action or API route to handle submission
- Options: Resend API, Formspree, or simple email forwarding
- Success/error states displayed inline

## SEO

- Metadata per page (title, description, OG tags)
- Structured data (Organization schema)
- Sitemap generation
- robots.txt

## Deployment

1. Push to GitHub repo
2. Connect repo to Vercel
3. In GoDaddy DNS: A record to `76.76.21.21`, CNAME `www` to `cname.vercel-dns.com`
4. Add domain in Vercel dashboard
5. Automatic HTTPS via Vercel

## Out of Scope

- CMS integration (static data is fine for now)
- User authentication
- Payment processing
- Blog (can be added later)
- Analytics (can add Vercel Analytics post-launch)
