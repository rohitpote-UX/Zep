# ZEP Construction

Official web platform for **ZEP Construction** (Maharashtra, India) — built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **next-intl** (English & Marathi), and a **Laravel** backend API in `/backend`.

---

## Tech Stack

- **Frontend:** Next.js `16.4.6` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9`
- **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/postcss`), `Instrument Serif`, `Manrope`, `Noto Sans Devanagari`
- **Motion & Interaction:** GSAP `3.15` + ScrollTrigger, Framer Motion, Lenis smooth scroll
- **Internationalization:** `next-intl` (`en` default at `/`, `mr` Marathi at `/mr`)
- **Validation & Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Backend CMS & API:** Laravel + Filament Admin (`/backend`)
- **Testing & QA:** Playwright E2E, ESLint, TypeScript, custom i18n key parity validator

---

## Key Pages & Features

| Route | Description |
|---|---|
| `/` & `/mr` | Home page with 3s architectural preloader, video hero, animated HeroStats, Company Intro 3-frame collage, Featured & Ongoing Projects, Services, Catalan Vault & Sustainable Masonry showcase, Gallery Preview, Testimonials, and deferred-video Final CTA |
| `/about` | Company story, Vision & Mission, Core Values, architectural **Founder** spotlight, Leadership & Team, Achievements, and Credentials |
| `/projects` | Filterable project directory + **Architectural Design Dossiers** (inline PDF preview & full-screen PDF viewer for working drawings & 3D concept models) |
| `/services` | Residential, commercial, turnkey, structural, renovation, and supervision service details + FAQs |
| `/gallery` | Filterable visual archive + Awwwards-inspired staggered GSAP curtain-reveal showcase & lightbox |
| `/videos` | Dedicated **Films & Reviews** screening room featuring client testimonials, site execution reels, and project walkthroughs |
| `/blog` | Construction journal & technical articles |
| `/contact` | Inquiry form, WhatsApp & phone actions, and office details |
| `/careers` | Open positions & application form |

---

## Getting Started (Local Development)

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (English) or [http://localhost:3000/mr](http://localhost:3000/mr) (Marathi).

### 3. Available Scripts

```bash
npm run dev            # Start Next.js dev server
npm run build          # Create production build
npm run start          # Start production server
npm run typecheck      # Run TypeScript check (tsc --noEmit)
npm run lint           # Run ESLint
npm run validate:i18n  # Verify English & Marathi translation key parity
npm run test:e2e       # Run Playwright end-to-end tests
```

---

## Environment Variables

Create `.env.local` for local overrides or configure these in **Vercel → Settings → Environment Variables**:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (e.g. `https://zepconstruction.com`) |
| `NEXT_PUBLIC_API_URL` | Base URL for the Laravel REST API (`/api/v1`) |
| `NEXT_PUBLIC_MEDIA_ORIGIN` | Optional external media origin for `next/image` `remotePatterns` |
| `REVALIDATE_SECRET` | Secret header (`x-zep-revalidate-secret`) for `/api/revalidate` |

> In local development without `NEXT_PUBLIC_API_URL`, the app safely falls back to verified local data in `src/data/`.

---

## Deploying to Vercel

1. Push your changes to GitHub (`rohitpote-UX/Zep`).
2. In **Vercel**, select **Add New → Project** and import **`rohitpote-UX/Zep`**.
3. Keep **Framework Preset** as **Next.js** and **Root Directory** as `./`.
4. Add your production environment variables (if connecting a hosted Laravel backend).
5. Click **Deploy**.

---

## Project Structure

```text
├── backend/                  # Laravel API + Filament Admin Panel
├── messages/                 # next-intl translation files (en.json, mr.json)
├── public/
│   ├── documents/projects/   # Project design PDF dossiers
│   ├── images/               # Optimized images, founder portrait, gallery, Catalan vault
│   └── videos/               # Hero, footer CTA, and showcase video reels
├── scripts/                  # i18n parity validation script
├── src/
│   ├── app/[locale]/         # App Router pages (EN & MR) and API routes
│   ├── components/           # Layout, motion, UI primitives, and page sections
│   ├── data/                 # Configs, media manifests, and fallback datasets
│   ├── hooks/                # Custom React & GSAP animation hooks
│   ├── i18n/                 # Routing, navigation, and message mappings
│   └── lib/                  # API client, serializers, constants, SEO helpers
└── next.config.ts            # Next.js config, image formats, security & cache headers
```
