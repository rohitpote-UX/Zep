# ZEP Construction — Website Enhancement Prompt (Colour, Imagery & Rural-Friendly UX)

> Copy everything below the line into your AI coding agent. It is written for **this exact codebase** (Next.js 16 App Router + Tailwind v4 + GSAP/Framer/Lenis + next-intl EN/MR + Laravel/Filament backend). It enhances the site; it does **not** rebuild it.

---

## ROLE

Act as a Senior UI/UX Designer and Senior Full-Stack (Next.js/React/Tailwind) Engineer with 20+ years of experience building premium, trustworthy websites for Indian construction and real-estate businesses that serve both urban and rural customers in Maharashtra.

## MISSION

Make the existing **ZEP Construction** website more **colourful, warm, attractive and alive** and fill it with **real ZEP project photographs from `public/images/All Images/`**, while keeping its identity (premium, editorial, architectural, calm), all existing functionality, and the full English + Marathi (`/mr`) experience.

The result must impress a modern city client **and** feel familiar, simple and trustworthy to a rural customer from a village in Maharashtra who is reading in Marathi on a budget Android phone.

**Do not build a new website. Do not change the stack. Do not add new npm dependencies.**

---

## PHASE 0 — READ BEFORE YOU TOUCH ANYTHING (mandatory)

Read and understand these files first; summarise what you learned before editing:

| Area | Files |
|---|---|
| Design tokens | `src/styles/tokens.css`, `src/app/globals.css` (Tailwind v4 `@theme inline`) |
| Home page composition | `src/app/[locale]/(site)/page.tsx` and every file in `src/components/sections/home/` |
| Other pages | `src/app/[locale]/(site)/{about,projects,services,gallery,videos,blog,contact,careers}/page.tsx` |
| UI primitives | `src/components/ui/*` (Button, Card, Badge, SectionHeading, ProjectCard, ImageReveal, Marquee, GalleryLightbox) |
| Layout | `src/components/layout/*` (Header, MobileMenu, Footer, FloatingContact, Preloader, LanguageSwitcher) |
| Media catalogue | `src/data/zep-media.ts`, `public/images/zep/media-manifest.json`, `src/data/asset-manifest.ts` |
| Content / fallback data | `src/data/zep.ts`, `src/data/site-content.ts`, `src/data/mock/*` |
| Translations | `messages/en.json`, `messages/mr.json` (validated by `npm run validate:i18n`) |
| **Media privacy audit (binding)** | `zep-media-audit/best-media-picks.md`, `zep-media-audit/rejected-media.md`, `zep-media-audit/privacy-review.md`, `zep-media-audit/audit-summary.md` |
| Open client questions | `req.txt`, `docs/CONTENT_REPLACEMENT_REGISTER.md` |

### Current state you must know (found during review)

1. **Palette is very muted**: Charcoal `#20211F`, Ivory `#F4F1EA`, Stone `#B9B1A3`, Bronze `#997C59`, Grey `#777A73`. Almost every section is ivory or charcoal — this is why the site feels colourless.
2. **Radii are 0–4px**, buttons are uppercase with wide tracking, headings use *Instrument Serif*, body uses *Manrope*, Marathi uses *Noto Sans Devanagari*. These define the identity — keep them.
3. **The hero and many sections still use AI-generated "Mediterranean villa" images** (olive trees, travertine, infinity pools) that are *not ZEP work* and do not look like Maharashtra:
   - `/images/hero/zep-hero-desktop.jpg`, `/images/hero/zep-hero-mobile.jpg`
   - `/images/completed/zep-limestone-courtyard.jpg` (used 10×), `/images/completed/zep-ridge-horizon-villas.jpg`
   - `/images/gallery/zep-interior-limestone.jpg` (used 11×), `/images/gallery/zep-construction-formwork.jpg` (7×)
   - `/images/company/zep-company-practice.jpg`, `/images/company/zep-studio-detail.jpg`
   - `/images/projects/zep-heritage-foundry.jpg`, `/images/ongoing/zep-atrium-headquarters.jpg`
   Rural customers will not relate to these, and they misrepresent the company. **Replacing them with real ZEP photos is the single biggest improvement.**
4. Only **~25 of ~110 photos** in `public/images/All Images/` are optimised into `public/images/zep/…`. Many good real photos are unused.
5. `public/images/All Images/` sits inside `public/`, so raw client-named files and private PDFs are publicly downloadable at `/images/All%20Images/…`.

---

## NON-NEGOTIABLE RULES (identity & safety)

1. **Keep the identity**: same logo, typography families, layout grid (`--container-width`, 8px rhythm), editorial heading style, section order, navigation, page routes, and tone. Colour is *added*, not swapped.
2. **Charcoal + Ivory + Bronze stay the base.** New colours are *accents and section tints*, never a full re-theme. Roughly: 60% ivory/neutral, 25% charcoal/deep tones, 15% colour accents.
3. **All colours go through tokens** in `src/styles/tokens.css` and are exposed through `@theme inline` in `globals.css`. No hard-coded hex values inside components (the existing `hover:text-[#20211F]` pattern may stay).
4. **Every new user-facing string goes in both `messages/en.json` and `messages/mr.json`.** `npm run validate:i18n` must pass. Write Marathi that a village customer understands — simple everyday words, not literal translation of technical English.
5. **Media privacy is binding.** Only use photos marked `CLEAR` in `zep-media-audit/`. Never use files marked `BLOCKED`. Files marked `REVIEW` only after the client confirms consent (list them in your report instead).
   - Never put raw filenames (e.g. `MR PAWAR`, `YADAV DAIRY`, `OMKAR SAHEB`, `saurabh sir`) into any public path, alt text, caption or JSON.
   - Never present the third-party Catalan-vault workshop photos (`1.00.15`–`1.00.26 AM`) as ZEP work.
   - 3D renders must be labelled **"3D Concept Design / ३डी संकल्पना आराखडा"**, never as built photography.
6. **Preserve all working functionality**: forms (React Hook Form + Zod + `/api/contact`), language switcher, PDF dossier viewer, lightbox, filters, preloader, Lenis smooth scroll, API fallback to `src/data/`, SEO/JSON-LD, sitemap, Filament-driven content.
7. **No new dependencies.** Use the existing GSAP, Framer Motion, Lenis, lucide-react, Tailwind v4.
8. Respect `prefers-reduced-motion` (`src/hooks/useReducedMotion.ts`) for every new animation.
9. No dummy content, no "Lorem ipsum", no fake numbers, no fake testimonials, no broken links. If a real value is missing, keep the existing placeholder mechanism (`isPlaceholderValue`, `[XX]` tokens) and list it in the report.

---

## PHASE 1 — COLOUR SYSTEM UPGRADE ("Maharashtra Earth & Dusk" palette)

The new colours are taken **from ZEP's own photos**: red brick and terracotta clay-pot ceilings, black basalt stone, green farmland and hills, the deep-blue dusk sky of the finished homes, and the marigold warmth of Indian homes. This keeps the site authentic while making it colourful.

### 1.1 Add these tokens to `:root` in `src/styles/tokens.css` (keep all existing tokens)

```css
/* Extended Brand Palette — "Maharashtra Earth & Dusk" */
--color-terracotta: #b5562f;        /* brick / clay-pot — primary colour accent */
--color-terracotta-ink: #9a4424;    /* AA text on ivory (≈5.8:1) */
--color-terracotta-tint: #f6e3d6;   /* soft section background */

--color-marigold: #e0a12b;          /* warm highlight — stats, badges, stars */
--color-marigold-tint: #fbefd3;     /* soft highlight background */

--color-basalt-green: #2f5d50;      /* farmland / trust — deep section bg (ivory text ≈6.6:1) */
--color-sage-tint: #e3ebe4;         /* soft green background */

--color-dusk: #2b3557;              /* dusk sky from finished-home photos — cinematic dark sections */
--color-dusk-tint: #e4e7f0;

--color-whatsapp: #25d366;          /* only for WhatsApp buttons */

/* Gradients */
--gradient-warm: linear-gradient(135deg, #b5562f 0%, #e0a12b 100%);
--gradient-dusk: linear-gradient(160deg, #2b3557 0%, #20211f 100%);
--gradient-earth: linear-gradient(135deg, #2f5d50 0%, #20211f 100%);
```

Register them in `@theme inline` in `globals.css` so Tailwind classes like `bg-terracotta`, `text-terracotta-ink`, `bg-sage-tint` work. Add matching overrides inside the existing `[data-theme="dark"]` block where needed (e.g. a lighter terracotta `#d9825a` for text on dark).

Add two new theme scopes next to the existing dark theme, following the same pattern:
- `[data-theme="earth"]` → background `--color-basalt-green`, ivory text.
- `[data-theme="dusk"]` → background `--color-dusk`, ivory text.

### 1.2 Contrast rules (must verify)
- Body text: ≥ 4.5:1. Large headings / UI icons: ≥ 3:1.
- `--color-terracotta` (#B5562F) on ivory is ~4.3:1 → use only for large headings, icons, borders, fills. For small text use `--color-terracotta-ink`.
- Marigold is a **background/fill** colour; text on it is always charcoal.
- Report a contrast table for every new text/background pair you use.

### 1.3 Where to apply colour (section by section)

| Section / component | Current | Colour enhancement |
|---|---|---|
| **Header** | ivory/charcoal | Keep. Add a 2px terracotta→marigold gradient underline on active nav item; "Contact / Call" CTA becomes terracotta fill. |
| **Hero** (`HeroSection`) | AI villa image, neutral overlay | Real ZEP photo (see Phase 2). Warm dusk overlay (`--gradient-dusk` at 55–70%) for legibility. Eyebrow in marigold. Primary CTA terracotta, secondary outline ivory. |
| **HeroStats / AchievementsSection** | plain numbers | Numbers in terracotta (light bg) or marigold (dark bg); each stat in a soft tinted tile (terracotta-tint / sage-tint / marigold-tint / dusk-tint) with a lucide icon. |
| **CompanyIntroSection** | ivory | Keep ivory; add a terracotta vertical accent bar beside the heading and a small marigold "Since / वर्षांचा अनुभव" badge on the collage. |
| **FeaturedProjectsSection / ProjectCard** | neutral cards | Status badge colours: Completed = basalt-green, Ongoing = marigold (charcoal text), 3D Design = dusk. Hover: image zoom 1.04 + terracotta bottom border slide-in. |
| **ServicesSection** | neutral list | Each service gets its own soft tint background + coloured icon circle (rotate through terracotta / green / marigold / dusk). Keep layout. |
| **ApproachSection** (process) | neutral | Numbered steps on a `sage-tint` band; step numbers in large terracotta serif; connecting line uses `--gradient-warm`. |
| **OngoingProjectsSection** | `data-theme="dark"` charcoal | Switch to `data-theme="dusk"` (deep blue) to break the charcoal monotony. Progress bars use `--gradient-warm`. |
| **WhyZepSection** | ivory | `terracotta-tint` background; check-icons in basalt-green. |
| **CatalanVaultSection** (sustainable masonry) | neutral | `data-theme="earth"` (basalt green) — tells the "eco / cool house" story visually. Clay-pot photos glow against green. |
| **GalleryPreviewSection** | ivory | Keep ivory; add a colourful filter-chip row (chips use the four tints). |
| **TestimonialsSection** | neutral | `marigold-tint` background, marigold stars, large terracotta quote mark. |
| **FinalCtaSection** | dark video | Keep video; overlay `--gradient-warm` at ~35% over the dark scrim for a warm, inviting finish. Big WhatsApp (green) + Call (terracotta) buttons. |
| **Footer** | charcoal | Keep charcoal; add 4px `--gradient-warm` strip at the top, social icons hover to marigold. |
| **PageBanner** (inner pages) | neutral | Real photo background + `--gradient-dusk` overlay; breadcrumb in marigold. Each page gets a different real photo. |
| **Buttons** (`Button.tsx`) | charcoal primary | Add a `variant="accent"` (terracotta fill, ivory text, hover → terracotta-ink) and `variant="whatsapp"`. Do not remove existing variants. |
| **Badge.tsx** | neutral | Add `tone` prop: `terracotta | green | marigold | dusk | neutral`. |
| **Focus ring / selection** | bronze | Keep bronze focus ring (identity); selection may use marigold. |

**Rhythm rule:** never put two strongly coloured sections next to each other. Alternate: ivory → tint → ivory → deep (dusk/earth/charcoal) → ivory…

---

## PHASE 2 — REAL PHOTOGRAPHY FROM `public/images/All Images/`

### 2.1 Process (follow the existing pipeline pattern)
1. Use only `CLEAR` photos listed in `zep-media-audit/best-media-picks.md`.
2. For each new photo create optimised derivatives exactly like the existing ones: `public/images/zep/<category>/<neutral-name>-<480|768|1280|1920>.{webp,avif}` (never upscale beyond the source width), strip metadata, keep aspect ratio (`crop_mode: strict_uncropped`, apply only the small crops the audit recommends).
3. Register every asset in `public/images/zep/media-manifest.json` **and** `src/data/zep-media.ts` (`ZEP_MEDIA_BY_ID`) with `alt`, `altMr`, `width`, `height`, `blurDataURL`, `isArchitecturalRender`, `fallbackSrc`.
4. Always render through `next/image` with correct `sizes`, `placeholder="blur"`, `priority` only for the hero/LCP image, lazy for the rest.
5. Use neutral names (e.g. `project-07-dusk-home-front`), never source filenames.

### 2.2 Image placement plan (source → section)

| Section | Use this real photo (source in `All Images/`) | Replaces |
|---|---|---|
| **Desktop hero** | `WhatsApp Image 2026-11-26 at 1.00.04 AM.jpeg` — finished two-storey home at dusk, warm-lit entry, terracotta cladding (1280×960; use with dusk overlay + subtle Ken-Burns zoom so softness is not noticed). Keep `/videos/hero-desktop.mp4` only if it shows real ZEP work; otherwise use this photo. | `zep-hero-desktop.jpg` |
| **Mobile hero** | Already-processed `zep-mobile-hero-stone-porch-dusk-768.webp` (from `12.59.53 AM.jpeg`, lit stone porch + clay-pot ceiling) | `zep-hero-mobile.jpg` |
| **Company intro collage** (3 frames) | `8.43.59 PM.jpeg` (ZEP-vest engineer aligning string), `12.59.56 AM.jpeg` (clay-pot coffered ceiling), `1.00.03 AM (2).jpeg` (dusk façade up-angle) | `zep-company-practice.jpg` & build-p images if they are not ZEP work |
| **Why ZEP** | `8.44.05 PM (1).jpeg` (engineer in orange ZEP vest overlooking site) | `zep-studio-detail.jpg` |
| **Featured / Completed projects** | Project 07: `1.00.04 AM.jpeg` + concept render `1.00.36 AM.jpeg` (**"Design → Built" before/after slider** — high wow factor); Project 04: `12.59.53 AM.jpeg`, `12.59.56 AM.jpeg`; Project 03: `12.59.36 AM.jpeg` (floating timber staircase) | `zep-limestone-courtyard.jpg`, `zep-ridge-horizon-villas.jpg`, `zep-heritage-foundry.jpg` |
| **Ongoing projects** | `12.59.24 AM.jpeg` (stone shell with coconut trees), `1.00.00 AM (1).jpeg` (brick wall + coping, farmland), `1.00.31 AM.jpeg` (hillside brickwork + green hills) | `zep-atrium-headquarters.jpg` |
| **Services** — Residential | `1.00.04 AM.jpeg` / dusk exterior |  |
| **Services** — Structural | `1.00.12 AM.jpeg` (plinth beam steel), `1.00.29 AM (1).jpeg` (hacked RCC column) |  |
| **Services** — Turnkey / Interiors | `12.59.36 AM.jpeg` (staircase), `12.59.25 AM (1).jpeg` (marble room with green view) | `zep-interior-limestone.jpg` |
| **Services** — Supervision | `8.43.59 PM.jpeg`, `8.44.03 PM (1).jpeg` (tape measurement) |  |
| **Services** — Complete with material | `1.00.01 AM (1).jpeg` (basalt + brick masonry) |  |
| **Approach / process steps** | Foundation `1.00.36 AM (2).jpeg` → Plinth `1.00.12 AM.jpeg` → Masonry `1.00.01 AM (1).jpeg` → Slab `1.00.42 AM.jpeg` / `12.59.57 AM.jpeg` → Finished `12.59.53 AM.jpeg` (a real "how we build your home" photo timeline — very effective for rural customers) | `zep-construction-formwork.jpg` |
| **Catalan / sustainable section** | ZEP's own clay-pot photos: `12.59.56 AM.jpeg`, `12.59.55 AM.jpeg`, `1.00.42 AM.jpeg`, `12.59.57 AM.jpeg` (verify `/images/catalan-vault/cal-*.jpg` and `All Images/cal*.jpeg` are ZEP's own work, not the third-party workshop) |  |
| **3D design capability** (projects page) | `8.44.07 PM (1).jpeg`, `8.44.07 PM.jpeg`, `12.59.25 AM.jpeg` — labelled "3D Concept Design" |  |
| **Gallery** | All `CLEAR` photos above, filterable by *Completed / Ongoing / Interiors / Structure / Sustainable / 3D Design* | `archive-0x.jpg` if not ZEP work |
| **About — founder** | `All Images/Founder.jpeg` (already at `/images/about/founder.jpg`) — present with a terracotta frame offset |  |
| **Page banners** | About: `8.44.05 PM.jpeg` · Projects: `1.00.04 AM.jpeg` · Services: `1.00.01 AM (1).jpeg` · Gallery: `12.59.56 AM.jpeg` · Contact: `12.59.53 AM.jpeg` · Careers: `8.44.03 PM (1).jpeg` | generic images |

Do **not** repeat the same image in two adjacent sections. After replacement, the AI villa images should no longer appear anywhere a customer could think they are ZEP projects (keep the files on disk only if still referenced as `fallbackSrc`; prefer switching fallbacks to real photos too).

### 2.3 Do NOT use
- `1 MR PAWAR.jpg.jpeg`, `2 MR PAWAR.jpg.jpeg`, `YADAV DAIRY_*` (client names / signage) — unless the client confirms, and even then rename.
- All PDFs inside `All Images/`.
- Third-party workshop photos (`1.00.15`–`1.00.26 AM`), screen/monitor photos (`1.00.31 AM (1)`, `1.00.33 AM*`, `1.00.34 AM*`), any photo with identifiable faces, kitchens, bedrooms with belongings, pooja rooms.
- Videos marked BLOCKED/REVIEW in `rejected-media.md`. **Flag in your report** that `/videos` currently serves all 9 WhatsApp videos from `public/videos/showcase/` although the audit marks most as BLOCKED/REVIEW — the client must confirm consent (see `req.txt` §5) before launch. Do not add more.

---

## PHASE 3 — RURAL-FRIENDLY UX (simple, clear, Marathi-first where it matters)

1. **Marathi quality pass**: review all of `messages/mr.json` and rewrite stiff/technical phrases into simple spoken Marathi (e.g. prefer "घर बांधणी", "बांधकामाची पाहणी", "साहित्यासह संपूर्ण काम" over literal translations). Keep technical terms in brackets when useful: "स्लॅब (Slab)".
2. **Language switch must be obvious**: in Header and MobileMenu show a clearly visible pill `EN | मराठी` (not just an icon). On first visit show a small, dismissible bilingual prompt "मराठीत पहा? / View in Marathi?" (store choice in `localStorage`; no layout shift).
3. **Big, obvious contact actions** (rural users call or WhatsApp, they rarely fill forms):
   - `FloatingContact`: two large round buttons — WhatsApp (green) and Call (terracotta) — with text labels "WhatsApp" / "कॉल करा" on mobile, min 48×48px touch target, bottom-right, above `BackToTop`.
   - In hero and final CTA: "📞 आत्ताच कॉल करा / Call Now" and "WhatsApp वर बोला / Chat on WhatsApp" buttons using real `tel:` and `https://wa.me/91…` links from existing company settings (do not hard-code new numbers).
4. **"How we build your home" visual timeline** (ApproachSection) using the real step photos from §2.2 with one-line captions in simple language and big step numbers — explains the process without technical jargon.
5. **Icon + text everywhere** in services and features (lucide icons, coloured circles). Short sentences, max ~20 words per line of body copy, 16px minimum body text on mobile, Marathi line-height already handled in `globals.css` — keep it.
6. **Trust strip** under the hero: icons + short text — e.g. "8+ वर्षांचा अनुभव", "15+ पूर्ण प्रकल्प", "साहित्यासह संपूर्ण काम", "साईटवर नियमित पाहणी" — values must come from the existing verified data/placeholders, never invented.
7. **Simplify navigation on mobile**: MobileMenu items as large tappable rows with icons; keep all current routes.
8. **Forms**: keep current fields and validation; add clear Marathi labels and placeholders, a visible "किंवा WhatsApp करा" alternative next to the submit button, and friendly success/error messages.

---

## PHASE 4 — MOTION & POLISH (subtle, meaningful, fast)

Use the existing GSAP/ScrollTrigger + Framer Motion setup and `src/lib/motion.ts` timing tokens.

- Hero: slow Ken-Burns zoom (1.0 → 1.06 over ~12s) on the photo; headline line reveal (existing `RevealText`).
- Stats: count-up when visible (reuse `useHeroStatsAnimation`), tile fades up with 80ms stagger.
- Project cards: image scale 1.04 + coloured bottom border slide on hover/focus.
- "Design → Built" comparison: draggable before/after slider (pure React + pointer events, keyboard accessible with arrow keys, no new library).
- Process timeline: progress line fills with `--gradient-warm` as the user scrolls.
- Section tints: soft background colour transition as sections enter (optional, only if cheap).
- Gallery: keep the existing curtain reveal; add coloured filter chips with animated active pill (Framer `layoutId`).
- Everything disabled/instant under `prefers-reduced-motion`. No animation over 1s except the hero zoom. No scroll-jacking.

---

## PHASE 5 — RESPONSIVE, PERFORMANCE & ACCESSIBILITY

- Test at 360, 390, 768, 1024, 1280, 1440, 1920 px widths, in both `/` and `/mr`.
- Marathi text is longer — check that headings, buttons and badges never overflow or get cut.
- LCP image (hero) uses `priority` and correct `sizes`; total home-page image weight on mobile should stay reasonable (use 480/768 derivatives on mobile).
- Lighthouse targets (mobile): Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Every image has meaningful `alt` (EN) and `altMr` (MR). Every icon-only button has `aria-label` in both languages.
- Keyboard: all new interactive elements reachable and visible with the existing bronze focus ring.

---

## PHASE 6 — SECURITY / LAUNCH HYGIENE (do not skip)

- Propose (do not silently do) moving `public/images/All Images/` **out of `public/`** (e.g. to `/media-source/`, git-ignored or private) after the optimised derivatives are generated, because it currently exposes client-named files and private PDFs at public URLs. Ask before moving.
- Confirm with the client (via `req.txt`) whether the PDFs in `public/documents/projects/` and the 9 showcase videos may be public.

---

## EXECUTION ORDER & APPROVAL GATES

1. **Phase 0 audit** → write a short summary of the existing implementation and a list of every file you plan to change. **Stop and wait for my approval.**
2. **Phase 1 (tokens + primitives)** — tokens, `globals.css`, `Button`, `Badge`, `Card`, theme scopes. Show screenshots of a test section.
3. **Phase 2 (images)** — generate derivatives, update manifest + `zep-media.ts`, swap images section by section.
4. **Phase 3 (rural UX + Marathi)** — contact buttons, language pill, timeline, translations.
5. **Phase 4 (motion)**.
6. **Phase 5 (QA)** — run and report output of:
   ```
   npm run typecheck
   npm run lint
   npm run validate:i18n
   npm run build
   npm run test:e2e
   ```
   Fix every failure. Click through every page in EN and MR on mobile and desktop; check every button, link, form, filter, lightbox, PDF viewer and language switch.
7. **Final report** containing:
   - Before/after screenshots of each home section (desktop + mobile, EN + MR).
   - List of files changed and why.
   - Colour-contrast table for all new pairs.
   - Image mapping table (neutral name ↔ source file ↔ where used).
   - Remaining items that need the client (numbers, testimonials, video/PDF consent, `REVIEW` photos, address, map, email — see `req.txt`).

## DEFINITION OF DONE

- The site is visibly more colourful and warm (terracotta, marigold, basalt green, dusk blue) but instantly recognisable as the same ZEP brand.
- No AI-generated villa images are presented as ZEP work; real ZEP photos are used across hero, projects, services, process, gallery and banners.
- A rural visitor on a phone can, within 5 seconds, switch to Marathi, see real houses ZEP built, and call or WhatsApp in one tap.
- All checks pass, nothing is broken, no dummy content, no new dependencies.
