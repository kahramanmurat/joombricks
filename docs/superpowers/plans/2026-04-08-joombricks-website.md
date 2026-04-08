# Joombricks.com Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy joombricks.com as a Next.js App Router site on Vercel with dark+gold theme, homepage sections, and product detail pages.

**Architecture:** Next.js 16 App Router with static generation. All product data lives in a single data file. Tailwind CSS for styling with custom dark+gold theme. Framer Motion for scroll animations. Contact form via Server Action + Resend (or fallback to mailto).

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind CSS 4, Framer Motion, Vercel

---

## File Structure

```
joombricks/
  src/
    app/
      layout.tsx          -- Root layout: fonts, metadata, global styles
      page.tsx            -- Homepage: assembles all sections
      products/
        [slug]/
          page.tsx        -- Product detail page (dynamic route, generateStaticParams)
      api/
        contact/
          route.ts        -- Contact form API endpoint
    components/
      navbar.tsx          -- Fixed top navigation
      hero.tsx            -- Hero section with animated subtitle
      divisions.tsx       -- AI + Commerce division cards
      product-grid.tsx    -- Products grid for homepage
      product-card.tsx    -- Individual product card
      about.tsx           -- About section (company + founder)
      tech-stack.tsx      -- Tech stack grid
      contact-form.tsx    -- Contact form with validation
      footer.tsx          -- Site footer
      scroll-reveal.tsx   -- Framer Motion scroll animation wrapper
      status-badge.tsx    -- Live/Building/Coming Soon badge
    data/
      products.ts         -- Static product data array
    lib/
      fonts.ts            -- Font configuration (Inter)
  tailwind.config.ts      -- Custom colors, extend theme
  public/
    favicon.ico
    og-image.png          -- Placeholder OG image
```

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `tailwind.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/lib/fonts.ts`, `.gitignore`

- [ ] **Step 1: Create Next.js project**

```bash
cd /Users/muratkahraman/projects/joombricks
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias --turbopack
```

Select defaults when prompted. This creates the full Next.js scaffold.

- [ ] **Step 2: Install dependencies**

```bash
npm install framer-motion
```

- [ ] **Step 3: Configure Tailwind theme with custom colors**

Replace `tailwind.config.ts` with:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0a0a0a",
          card: "#141414",
        },
        gold: {
          DEFAULT: "#d4af37",
          hover: "#e5c343",
        },
        text: {
          primary: "#f5f5f5",
          secondary: "#a0a0a0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 4: Set up font configuration**

Create `src/lib/fonts.ts`:

```typescript
import { Inter } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
```

- [ ] **Step 5: Set up root layout**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { inter } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joombricks - AI Products & E-Commerce",
  description:
    "We build AI products that solve real business problems. AI startup studio and e-commerce operation based in McLean, VA.",
  openGraph: {
    title: "Joombricks - AI Products & E-Commerce",
    description: "We build AI products that solve real business problems.",
    url: "https://joombricks.com",
    siteName: "Joombricks",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-text-primary font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Set up global CSS**

Replace `src/app/globals.css` with:

```css
@import "tailwindcss";

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0a0a0a;
}
```

- [ ] **Step 7: Create placeholder homepage**

Replace `src/app/page.tsx` with:

```tsx
export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <h1 className="text-4xl font-bold text-gold">Joombricks</h1>
    </main>
  );
}
```

- [ ] **Step 8: Verify dev server starts**

```bash
npm run dev
```

Expected: Server starts on localhost:3000, shows gold "Joombricks" text on dark background.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js project with Tailwind dark+gold theme"
```

---

### Task 2: Product Data & Shared Components

**Files:**
- Create: `src/data/products.ts`, `src/components/status-badge.tsx`, `src/components/scroll-reveal.tsx`, `src/components/navbar.tsx`, `src/components/footer.tsx`

- [ ] **Step 1: Create product data**

Create `src/data/products.ts`:

```typescript
export type Product = {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  status: "live" | "building" | "coming-soon";
  features: string[];
  externalUrl?: string;
  icon: string;
};

export const products: Product[] = [
  {
    name: "AgentIdeas",
    slug: "agentideas",
    tagline: "AI business idea generator",
    description:
      "Generate validated AI business ideas tailored to your skills, market, and budget. Powered by market research and competitive analysis.",
    problem:
      "Aspiring entrepreneurs waste months researching ideas that turn out to be unviable or already saturated.",
    solution:
      "AgentIdeas analyzes your background, target market, and competition to generate actionable business ideas with validation scores and go-to-market strategies.",
    status: "live",
    features: [
      "Personalized idea generation based on your skills and interests",
      "Market viability scoring with competitive analysis",
      "Go-to-market strategy for each idea",
      "Export business plans as PDF",
    ],
    externalUrl: "https://agentideas.app",
    icon: "🤖",
  },
  {
    name: "Prelegal",
    slug: "prelegal",
    tagline: "AI legal documents",
    description:
      "Generate professional legal documents -- NDAs, contracts, terms of service -- in minutes instead of hours.",
    problem:
      "Small businesses and freelancers pay hundreds per document or use generic templates that don't fit their needs.",
    solution:
      "Prelegal uses AI to draft customized legal documents based on your specific situation, jurisdiction, and requirements.",
    status: "building",
    features: [
      "NDA, contract, and ToS generation",
      "Jurisdiction-aware legal language",
      "Plain-English explanations of clauses",
      "Export as PDF or Word",
    ],
    icon: "⚖️",
  },
  {
    name: "FinAlly",
    slug: "finally",
    tagline: "AI trading assistant",
    description:
      "Real-time market analysis and trading signals powered by AI. Track portfolios, analyze trends, and make informed decisions.",
    problem:
      "Retail traders lack the tools and data analysis capabilities that institutional traders take for granted.",
    solution:
      "FinAlly provides AI-powered market analysis, pattern recognition, and portfolio tracking in a simple interface designed for individual traders.",
    status: "building",
    features: [
      "Real-time market analysis and signals",
      "AI-powered pattern recognition",
      "Portfolio tracking and performance metrics",
      "Custom alert configuration",
    ],
    icon: "📈",
  },
  {
    name: "MediNotes Pro",
    slug: "medinotes-pro",
    tagline: "AI healthcare assistant",
    description:
      "Streamline clinical documentation with AI-powered note generation, coding suggestions, and patient summary tools.",
    problem:
      "Healthcare providers spend hours on documentation instead of patient care, leading to burnout and reduced quality.",
    solution:
      "MediNotes Pro listens to patient encounters and generates structured clinical notes, suggests billing codes, and creates patient summaries automatically.",
    status: "building",
    features: [
      "AI-generated clinical notes from encounters",
      "ICD-10 and CPT code suggestions",
      "Patient summary generation",
      "HIPAA-compliant data handling",
    ],
    icon: "🏥",
  },
  {
    name: "FlipEngineBot",
    slug: "flipenginebot",
    tagline: "AI arbitrage sourcing agent",
    description:
      "Automated deal finder that monitors Amazon, Walmart, and other retailers for profitable resale opportunities on eBay and Facebook Marketplace.",
    problem:
      "Resellers spend hours manually scanning deals across multiple platforms and often miss time-sensitive opportunities.",
    solution:
      "FlipEngineBot continuously monitors retailer prices, calculates profit margins after fees, and sends Telegram alerts for deals that meet your criteria.",
    status: "building",
    features: [
      "Multi-retailer price monitoring",
      "Automatic profit margin calculation",
      "Telegram instant alerts",
      "Customizable deal filters and thresholds",
    ],
    icon: "🔄",
  },
];
```

- [ ] **Step 2: Create status badge component**

Create `src/components/status-badge.tsx`:

```tsx
type StatusBadgeProps = {
  status: "live" | "building" | "coming-soon";
};

const statusConfig = {
  live: { label: "Live", className: "bg-green-500/20 text-green-400 border-green-500/30" },
  building: { label: "Building", className: "bg-gold/20 text-gold border-gold/30" },
  "coming-soon": { label: "Coming Soon", className: "bg-text-secondary/20 text-text-secondary border-text-secondary/30" },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${config.className}`}>
      {config.label}
    </span>
  );
}
```

- [ ] **Step 3: Create scroll reveal wrapper**

Create `src/components/scroll-reveal.tsx`:

```tsx
"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 4: Create navbar**

Create `src/components/navbar.tsx`:

```tsx
"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#products", label: "Products" },
  { href: "#about", label: "About" },
  { href: "#tech", label: "Tech Stack" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gold">
          Joombricks
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-secondary hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-text-secondary"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-bg/95 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-6 py-3 text-text-secondary hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 5: Create footer**

Create `src/components/footer.tsx`:

```tsx
export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-text-secondary text-sm">
          &copy; {new Date().getFullYear()} Joombricks. All rights reserved.
        </p>
        <p className="text-text-secondary text-sm">
          McLean, VA
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 6: Commit**

```bash
git add src/data/ src/components/status-badge.tsx src/components/scroll-reveal.tsx src/components/navbar.tsx src/components/footer.tsx
git commit -m "feat: add product data, navbar, footer, and shared components"
```

---

### Task 3: Hero Section

**Files:**
- Create: `src/components/hero.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create hero component**

Create `src/components/hero.tsx`:

```tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";

const productNames = products.map((p) => p.name);

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % productNames.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl leading-tight"
      >
        We build AI products that solve{" "}
        <span className="text-gold">real business problems</span>
      </motion.h1>

      <div className="h-12 mt-6 flex items-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="text-xl md:text-2xl text-text-secondary"
          >
            {productNames[currentIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      <motion.a
        href="#products"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-10 px-8 py-3 bg-gold text-bg font-semibold rounded-lg hover:bg-gold-hover transition-colors"
      >
        View Our Products
      </motion.a>
    </section>
  );
}
```

- [ ] **Step 2: Wire hero into homepage**

Replace `src/app/page.tsx` with:

```tsx
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Verify in browser**

Run `npm run dev`, check localhost:3000. Expected: dark background, gold heading, animated cycling product names, gold CTA button, navbar, footer.

- [ ] **Step 4: Commit**

```bash
git add src/components/hero.tsx src/app/page.tsx
git commit -m "feat: add hero section with animated product name cycling"
```

---

### Task 4: Divisions Section

**Files:**
- Create: `src/components/divisions.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create divisions component**

Create `src/components/divisions.tsx`:

```tsx
import { ScrollReveal } from "@/components/scroll-reveal";

const divisions = [
  {
    title: "Joombricks AI",
    icon: "🤖",
    items: [
      "AI product development",
      "SaaS products",
      "Data engineering consulting",
      "AI agent development",
    ],
  },
  {
    title: "Joombricks Commerce",
    icon: "🛍️",
    items: [
      "eBay reselling",
      "Amazon arbitrage",
      "Facebook Marketplace",
      "Product sourcing",
    ],
  },
];

export function Divisions() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Two Divisions, <span className="text-gold">One Mission</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {divisions.map((div, i) => (
            <ScrollReveal key={div.title} delay={i * 0.15}>
              <div className="bg-bg-card border border-white/5 rounded-xl p-8 h-full">
                <div className="text-4xl mb-4">{div.icon}</div>
                <h3 className="text-xl font-bold mb-4">{div.title}</h3>
                <ul className="space-y-2">
                  {div.items.map((item) => (
                    <li key={item} className="text-text-secondary flex items-center gap-2">
                      <span className="text-gold text-sm">&#9654;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add divisions to homepage**

In `src/app/page.tsx`, add the import and component after Hero:

```tsx
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Divisions } from "@/components/divisions";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Divisions />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Verify in browser**

Scroll below hero. Expected: two side-by-side cards (stacked on mobile) with AI and Commerce divisions.

- [ ] **Step 4: Commit**

```bash
git add src/components/divisions.tsx src/app/page.tsx
git commit -m "feat: add divisions section (AI + Commerce)"
```

---

### Task 5: Products Grid

**Files:**
- Create: `src/components/product-card.tsx`, `src/components/product-grid.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create product card component**

Create `src/components/product-card.tsx`:

```tsx
import Link from "next/link";
import type { Product } from "@/data/products";
import { StatusBadge } from "@/components/status-badge";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-bg-card border border-white/5 rounded-xl p-6 hover:border-gold/30 transition-all duration-300 hover:-translate-y-1 block"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{product.icon}</span>
        <StatusBadge status={product.status} />
      </div>
      <h3 className="text-lg font-bold mb-1 group-hover:text-gold transition-colors">
        {product.name}
      </h3>
      <p className="text-text-secondary text-sm">{product.tagline}</p>
    </Link>
  );
}
```

- [ ] **Step 2: Create product grid component**

Create `src/components/product-grid.tsx`:

```tsx
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { ScrollReveal } from "@/components/scroll-reveal";

export function ProductGrid() {
  return (
    <section id="products" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Our <span className="text-gold">Products</span>
          </h2>
          <p className="text-text-secondary text-center mb-12 max-w-2xl mx-auto">
            AI-powered tools solving real problems across industries
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <ScrollReveal key={product.slug} delay={i * 0.1}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add product grid to homepage**

Update `src/app/page.tsx`:

```tsx
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Divisions } from "@/components/divisions";
import { ProductGrid } from "@/components/product-grid";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Divisions />
        <ProductGrid />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 4: Verify in browser**

Scroll to products section. Expected: 2x3 grid of product cards with icons, names, taglines, status badges. Cards link to `/products/[slug]`. Hover shows gold border and lift.

- [ ] **Step 5: Commit**

```bash
git add src/components/product-card.tsx src/components/product-grid.tsx src/app/page.tsx
git commit -m "feat: add products grid section with status badges"
```

---

### Task 6: About Section

**Files:**
- Create: `src/components/about.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create about component**

Create `src/components/about.tsx`:

```tsx
import { ScrollReveal } from "@/components/scroll-reveal";

export function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About <span className="text-gold">Joombricks</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Company */}
          <ScrollReveal>
            <div className="bg-bg-card border border-white/5 rounded-xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gold">The Company</h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                Joombricks is an AI startup studio and e-commerce operation based in McLean, Virginia.
                We build production AI SaaS products that solve real business problems across healthcare,
                legal, finance, and retail.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Our approach is simple: identify painful, repetitive problems and build AI-powered
                tools that eliminate them. One company, multiple products, each focused on a specific
                industry need.
              </p>
            </div>
          </ScrollReveal>

          {/* Founder */}
          <ScrollReveal delay={0.15}>
            <div className="bg-bg-card border border-white/5 rounded-xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gold">The Founder</h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                Data engineer and AI product builder with experience in building production
                data pipelines, machine learning systems, and full-stack SaaS applications.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {["Data Engineering", "AI/ML", "Full-Stack", "Python", "TypeScript", "Cloud Architecture"].map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full border border-gold/30 text-gold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add about to homepage**

Update `src/app/page.tsx` imports and add `<About />` after `<ProductGrid />`:

```tsx
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Divisions } from "@/components/divisions";
import { ProductGrid } from "@/components/product-grid";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Divisions />
        <ProductGrid />
        <About />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/about.tsx src/app/page.tsx
git commit -m "feat: add about section with company and founder info"
```

---

### Task 7: Tech Stack Section

**Files:**
- Create: `src/components/tech-stack.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create tech stack component**

Create `src/components/tech-stack.tsx`:

```tsx
import { ScrollReveal } from "@/components/scroll-reveal";

const techItems = [
  { name: "Python", icon: "🐍" },
  { name: "TypeScript", icon: "📘" },
  { name: "Next.js", icon: "▲" },
  { name: "React", icon: "⚛️" },
  { name: "FastAPI", icon: "⚡" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "OpenAI", icon: "🧠" },
  { name: "LangChain", icon: "🔗" },
  { name: "Vercel", icon: "▲" },
  { name: "Docker", icon: "🐳" },
  { name: "Redis", icon: "🔴" },
  { name: "Tailwind CSS", icon: "🎨" },
];

export function TechStack() {
  return (
    <section id="tech" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Tech <span className="text-gold">Stack</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {techItems.map((tech, i) => (
            <ScrollReveal key={tech.name} delay={i * 0.05}>
              <div className="bg-bg-card border border-white/5 rounded-lg p-4 text-center hover:border-gold/30 transition-colors">
                <div className="text-2xl mb-2">{tech.icon}</div>
                <p className="text-xs text-text-secondary">{tech.name}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add tech stack to homepage**

Update `src/app/page.tsx` -- add import and `<TechStack />` after `<About />`:

```tsx
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Divisions } from "@/components/divisions";
import { ProductGrid } from "@/components/product-grid";
import { About } from "@/components/about";
import { TechStack } from "@/components/tech-stack";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Divisions />
        <ProductGrid />
        <About />
        <TechStack />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/tech-stack.tsx src/app/page.tsx
git commit -m "feat: add tech stack grid section"
```

---

### Task 8: Contact Form

**Files:**
- Create: `src/components/contact-form.tsx`, `src/app/api/contact/route.ts`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create contact form component**

Create `src/components/contact-form.tsx`:

```tsx
"use client";

import { useState, type FormEvent } from "react";
import { ScrollReveal } from "@/components/scroll-reveal";

type FormState = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to send");
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Get in <span className="text-gold">Touch</span>
          </h2>
          <p className="text-text-secondary text-center mb-8">
            Have a project in mind? Let&apos;s talk.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm text-text-secondary mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full bg-bg-card border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-text-secondary mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full bg-bg-card border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-text-secondary mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full bg-bg-card border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={state === "sending"}
              className="w-full bg-gold text-bg font-semibold py-3 rounded-lg hover:bg-gold-hover transition-colors disabled:opacity-50"
            >
              {state === "sending" ? "Sending..." : "Send Message"}
            </button>

            {state === "sent" && (
              <p className="text-green-400 text-center text-sm">Message sent! I&apos;ll get back to you soon.</p>
            )}
            {state === "error" && (
              <p className="text-red-400 text-center text-sm">Something went wrong. Try emailing directly.</p>
            )}
          </form>

          <p className="text-text-secondary text-center text-sm mt-6">
            Or email directly:{" "}
            <a href="mailto:hello@joombricks.com" className="text-gold hover:text-gold-hover transition-colors">
              hello@joombricks.com
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create contact API route**

Create `src/app/api/contact/route.ts`:

```typescript
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }

    // For now, log to server console. Replace with Resend/email service later.
    console.log("Contact form submission:", { name, email, message });

    // TODO: integrate Resend or similar email service
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'Joombricks <noreply@joombricks.com>',
    //   to: 'hello@joombricks.com',
    //   subject: `Contact from ${name}`,
    //   text: `From: ${name} (${email})\n\n${message}`,
    // });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
```

- [ ] **Step 3: Add contact form to homepage**

Update `src/app/page.tsx` -- add import and `<ContactForm />` after `<TechStack />`:

```tsx
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Divisions } from "@/components/divisions";
import { ProductGrid } from "@/components/product-grid";
import { About } from "@/components/about";
import { TechStack } from "@/components/tech-stack";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Divisions />
        <ProductGrid />
        <About />
        <TechStack />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 4: Verify form renders and submits**

Dev server should show contact form at bottom. Fill in test values, submit. Check terminal console for log output. Form should show success state.

- [ ] **Step 5: Commit**

```bash
git add src/components/contact-form.tsx src/app/api/contact/route.ts src/app/page.tsx
git commit -m "feat: add contact form with API route"
```

---

### Task 9: Product Detail Pages

**Files:**
- Create: `src/app/products/[slug]/page.tsx`

- [ ] **Step 1: Create dynamic product page**

Create `src/app/products/[slug]/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { StatusBadge } from "@/components/status-badge";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return {};

  return {
    title: `${product.name} - Joombricks`,
    description: product.tagline,
    openGraph: {
      title: `${product.name} - Joombricks`,
      description: product.tagline,
    },
  };
}

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Back link */}
          <Link
            href="/#products"
            className="text-text-secondary hover:text-gold transition-colors text-sm mb-8 inline-block"
          >
            &larr; Back to all products
          </Link>

          {/* Hero */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">{product.icon}</span>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
                <StatusBadge status={product.status} />
              </div>
              <p className="text-text-secondary text-lg mt-1">{product.tagline}</p>
            </div>
          </div>

          {/* Problem */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gold mb-3">The Problem</h2>
            <p className="text-text-secondary leading-relaxed">{product.problem}</p>
          </section>

          {/* Solution */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gold mb-3">The Solution</h2>
            <p className="text-text-secondary leading-relaxed">{product.solution}</p>
          </section>

          {/* Features */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gold mb-3">Key Features</h2>
            <ul className="space-y-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-text-secondary">
                  <span className="text-gold mt-1">&#9654;</span>
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {/* Screenshot placeholder */}
          <section className="mb-8">
            <div className="bg-bg-card border border-white/5 rounded-xl h-64 flex items-center justify-center">
              <p className="text-text-secondary text-sm">Product screenshot coming soon</p>
            </div>
          </section>

          {/* CTA */}
          {product.externalUrl ? (
            <a
              href={product.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-bg font-semibold px-8 py-3 rounded-lg hover:bg-gold-hover transition-colors"
            >
              Try {product.name} &rarr;
            </a>
          ) : (
            <div className="bg-bg-card border border-gold/20 rounded-xl p-6 text-center">
              <p className="text-text-secondary mb-2">
                {product.name} is currently being built.
              </p>
              <p className="text-sm text-text-secondary">
                Interested?{" "}
                <Link href="/#contact" className="text-gold hover:text-gold-hover transition-colors">
                  Get in touch
                </Link>{" "}
                to learn more or join the waitlist.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Verify product pages**

Navigate to `localhost:3000/products/agentideas`. Expected: product detail page with name, icon, status badge, problem/solution, features, and "Try AgentIdeas" CTA linking to external URL.

Navigate to `localhost:3000/products/prelegal`. Expected: same layout but with "currently being built" CTA and link to contact form.

- [ ] **Step 3: Commit**

```bash
git add src/app/products/
git commit -m "feat: add product detail pages with dynamic routing"
```

---

### Task 10: SEO & Final Polish

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`
- Modify: `src/app/layout.tsx` (structured data)

- [ ] **Step 1: Create sitemap**

Create `src/app/sitemap.ts`:

```typescript
import type { MetadataRoute } from "next";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const productPages = products.map((p) => ({
    url: `https://joombricks.com/products/${p.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: "https://joombricks.com",
      lastModified: new Date(),
    },
    ...productPages,
  ];
}
```

- [ ] **Step 2: Create robots.txt**

Create `src/app/robots.ts`:

```typescript
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://joombricks.com/sitemap.xml",
  };
}
```

- [ ] **Step 3: Add structured data to layout**

In `src/app/layout.tsx`, add a `<script>` tag with Organization schema inside the `<body>`, before `{children}`:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Joombricks",
      url: "https://joombricks.com",
      description: "AI startup studio and e-commerce operation",
      foundingLocation: {
        "@type": "Place",
        address: "McLean, VA",
      },
    }),
  }}
/>
```

- [ ] **Step 4: Run production build to verify SSG**

```bash
npm run build
```

Expected: all pages statically generated (shown as circles in build output). No build errors.

- [ ] **Step 5: Commit**

```bash
git add src/app/sitemap.ts src/app/robots.ts src/app/layout.tsx
git commit -m "feat: add sitemap, robots.txt, and structured data for SEO"
```

---

### Task 11: Deploy to Vercel

**Files:** None (infrastructure only)

- [ ] **Step 1: Create GitHub repo**

```bash
gh repo create joombricks --public --source=. --push
```

- [ ] **Step 2: Deploy to Vercel**

```bash
npx vercel --prod
```

Follow prompts to link project. Expected: deployment URL returned.

- [ ] **Step 3: Add custom domain**

In Vercel dashboard or CLI: add `joombricks.com` as custom domain.

In GoDaddy DNS:
- Delete existing A records for @ (root domain)
- Add A record: `@` -> `76.76.21.21`
- Add CNAME: `www` -> `cname.vercel-dns.com`

- [ ] **Step 4: Verify live site**

Wait for DNS propagation (can be instant to 24 hours). Check `https://joombricks.com`.

- [ ] **Step 5: Commit any Vercel config changes**

```bash
git add -A
git commit -m "chore: add Vercel project configuration"
git push
```
