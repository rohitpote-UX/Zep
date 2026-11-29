# ZEP Construction — Codebase i18n Audit (`zep-i18n-audit.md`)

**Audit Date:** 2026-11-29  
**Scope:** Complete read-only audit of `src/` prior to introducing `next-intl` internationalization (`en` default without `/en` prefix, `mr` secondary via `/mr` prefix).

---

## 1. Technical Inventory Summary

- **Framework & Router:** Next.js `16.4.6` (Turbopack, **App Router** under `src/app/`), React `19.3.1`, TypeScript `5.9.3`.
- **Styling & Tokens:** Tailwind CSS `^4.3.5` (`@tailwindcss/postcss`), design tokens in `src/styles/tokens.css`, typography/theme utilities in `src/app/globals.css`. No CSS-generated user-visible text strings exist (`content: ""` only for preloader backdrop).
- **Fonts:** `Instrument_Serif` (`weight: "400"`, `subsets: ["latin"]`, `--font-display`) and `Manrope` (`weight: ["400", "500", "600", "700"]`, `subsets: ["latin"]`, `--font-body`) in `src/app/layout.tsx`. Neither Google font declares a Devanagari subset today; Marathi characters render via system Devanagari fallback while Latin typography remains `Instrument_Serif` / `Manrope`.
- **Animations (GSAP & Framer Motion):**
  - `src/lib/motion.ts` registers GSAP `ScrollTrigger` once.
  - `RevealText.tsx`, `HeroSection.tsx`, `ImageReveal.tsx`, `ApproachSection.tsx`, `AchievementsSection.tsx`, `Preloader.tsx`, `CustomCursor.tsx`, and `PageTransition.tsx` animate whole element containers (`y`, `opacity`, `clipPath`, numeric counter). Zero DOM character/word text splitting (`SplitText`) is used, so Marathi Devanagari ligatures/conjuncts cannot be split.
- **Current Route Structure (`src/app/`):**
  - Pages: `/`, `/about`, `/services`, `/projects`, `/projects/[slug]`, `/gallery`, `/blog`, `/blog/[slug]`, `/contact`, `/careers`, `/privacy-policy`, `/terms`
  - System / Special files: `layout.tsx`, `loading.tsx`, `not-found.tsx`, `projects/loading.tsx`, `robots.ts`, `sitemap.ts`
  - API Routes: `/api/contact` (`src/app/api/contact/route.ts`), `/api/revalidate` (`src/app/api/revalidate/route.ts`)
- **Existing Partial Bilingual Plumbing:**
  - `src/data/zep.ts` already defines `ZepLocale` (`"en" | "mr"`), `resolveZepLocale`, preserved mission/services/strengths/process copy, and per-page EN/MR SEO copy, currently read via `?lang=mr` query parameter across several `src/app/**/page.tsx` routes.
- **Library Compatibility Result:**
  - `next-intl` latest registry version `4.16.2` lists `"next": "^12.0.0 || ^13.0.0 || ^14.0.0 || ^15.0.0 || ^16.0.0"` and `"react": "^19.0.0"` — natively compatible with Next `16.4.6` & React `19.3.1`.
  - Next.js 16 uses `src/proxy.ts` (replacing `middleware.ts`) to run `next-intl/middleware`.

---

## 2. User-Visible String Inventory Table

| Current text | File | Component | Page/section | String type | Proposed translation key |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Skip to main content | `src/app/layout.tsx` | `RootLayout` | Global Accessibility | Link / Skip link | `accessibility.skipToContent` |
| ZEP Construction | `src/app/layout.tsx` | `RootLayout` (`generateMetadata`) | Global Metadata | Fallback brand name | `common.brandName` |
| ZEP Construction \| Residential & Commercial Construction in Maharashtra | `src/data/zep.ts` / `src/app/layout.tsx` | `generateMetadata` | Global Default Metadata | Page title | `metadata.defaultTitle` |
| Explore ZEP Construction's residential construction, commercial projects, turnkey solutions, home renovation and construction management services in Maharashtra. | `src/data/zep.ts` / `src/app/layout.tsx` | `generateMetadata` | Global Default Metadata | Meta description | `metadata.defaultDescription` |
| Home | `src/lib/constants.ts` | `PRIMARY_NAV_ITEMS` | Header / Footer / MobileMenu | Navigation | `navigation.home` |
| About | `src/lib/constants.ts` | `PRIMARY_NAV_ITEMS` | Header / Footer / MobileMenu | Navigation | `navigation.about` |
| Projects | `src/lib/constants.ts` | `PRIMARY_NAV_ITEMS` | Header / Footer / MobileMenu | Navigation | `navigation.projects` |
| Services | `src/lib/constants.ts` | `PRIMARY_NAV_ITEMS` | Header / Footer / MobileMenu | Navigation | `navigation.services` |
| Gallery | `src/lib/constants.ts` | `PRIMARY_NAV_ITEMS` | Header / Footer / MobileMenu | Navigation | `navigation.gallery` |
| Blog | `src/lib/constants.ts` | `PRIMARY_NAV_ITEMS` | Header / Footer / MobileMenu | Navigation | `navigation.blog` |
| Contact | `src/lib/constants.ts` | `PRIMARY_NAV_ITEMS` | Header / Footer / MobileMenu | Navigation | `navigation.contact` |
| Careers | `src/lib/constants.ts` | `FOOTER_LEGAL_ITEMS` | Footer Legal Links | Navigation | `navigation.careers` |
| Privacy Policy | `src/lib/constants.ts` | `FOOTER_LEGAL_ITEMS` | Footer Legal Links | Navigation | `navigation.privacyPolicy` |
| Terms & Conditions | `src/lib/constants.ts` | `FOOTER_LEGAL_ITEMS` | Footer Legal Links | Navigation | `navigation.terms` |
| ZEP | `src/components/layout/Header.tsx` | `Header` | Global Header Brand | Brand short mark | `common.brandShort` |
| Construction | `src/components/layout/Header.tsx` | `Header` | Global Header Brand | Brand sub-label | `common.brandSuffix` |
| `{brandName}` — Return to homepage | `src/components/layout/Header.tsx` | `Header` | Global Header Logo Link | `aria-label` | `accessibility.returnHome` |
| Primary navigation | `src/components/layout/Header.tsx` | `Header` | Global Header `<nav>` | `aria-label` | `accessibility.primaryNav` |
| Inquire | `src/components/layout/Header.tsx` | `Header` | Global Header CTA | Button | `navigation.inquireCta` |
| Open navigation menu | `src/components/layout/Header.tsx` | `Header` | Mobile Trigger | `aria-label` | `accessibility.openMenu` |
| Site navigation | `src/components/layout/MobileMenu.tsx` | `MobileMenu` | Drawer Dialog | `aria-label` | `accessibility.mobileMenuDialog` |
| `{companyName}` home | `src/components/layout/MobileMenu.tsx` | `MobileMenu` | Drawer Brand Link | `aria-label` | `accessibility.mobileHomeLink` |
| Close navigation menu | `src/components/layout/MobileMenu.tsx` | `MobileMenu` | Drawer Close Button | `aria-label` | `accessibility.closeMenu` |
| Mobile primary navigation | `src/components/layout/MobileMenu.tsx` | `MobileMenu` | Drawer `<nav>` | `aria-label` | `accessibility.mobileNav` |
| Discuss a Commission | `src/components/layout/MobileMenu.tsx` | `MobileMenu` | Drawer CTA | Button | `navigation.discussCommission` |
| Studio | `src/components/layout/MobileMenu.tsx` | `MobileMenu` | Drawer Studio Label | Eyebrow / Label | `footer.studioLabel` |
| Direct | `src/components/layout/MobileMenu.tsx` | `MobileMenu` | Drawer Direct Label | Eyebrow / Label | `footer.directLabel` |
| Commission & Consultation | `src/components/layout/Footer.tsx` | `Footer` | Global Footer CTA | Eyebrow | `footer.ctaEyebrow` |
| Let's build something enduring together. | `src/components/layout/Footer.tsx` | `Footer` | Global Footer CTA | Heading | `footer.ctaHeading` |
| Start a Conversation | `src/components/layout/Footer.tsx` | `Footer` | Global Footer CTA | Button | `footer.ctaButton` |
| Head Office | `src/components/layout/Footer.tsx` | `Footer` | Global Footer Address | Heading / Label | `footer.headOffice` |
| Contact | `src/components/layout/Footer.tsx` | `Footer` | Global Footer Contact Col | Heading | `footer.contactHeading` |
| Telephone | `src/components/layout/Footer.tsx` | `Footer` | Global Footer Contact | Label (`<dt>`) | `common.telephone` |
| Email | `src/components/layout/Footer.tsx` | `Footer` | Global Footer Contact | Label (`<dt>`) | `common.email` |
| WhatsApp | `src/components/layout/Footer.tsx` | `Footer` | Global Footer Contact | Label (`<dt>`) | `common.whatsapp` |
| Primary | `src/components/layout/Footer.tsx` / `MobileMenu.tsx` / `zep.ts` | `Footer` / `MobileMenu` | Contact fallback label | Label | `contact.phoneLabels.primary` |
| Secondary | `src/data/zep.ts` | `zepContact` | Contact secondary label | Label | `contact.phoneLabels.secondary` |
| Contact details will populate once connected to the CMS. | `src/components/layout/Footer.tsx` | `Footer` | Global Footer Empty State | Paragraph | `footer.contactUnavailable` |
| Explore | `src/components/layout/Footer.tsx` | `Footer` | Global Footer Nav Col | Heading | `footer.exploreHeading` |
| Channels | `src/components/layout/Footer.tsx` | `Footer` | Global Footer Social Col | Heading | `footer.channelsHeading` |
| © {currentYear} {brandName}. All rights reserved. | `src/components/layout/Footer.tsx` | `Footer` | Global Footer Bottom | Legal / Copyright | `footer.copyright` |
| Back to Top | `src/components/layout/BackToTop.tsx` | `BackToTop` | Global Footer | Button | `footer.backToTop` |
| Back to top of page | `src/components/layout/BackToTop.tsx` | `BackToTop` | Global Footer | `aria-label` | `accessibility.backToTop` |
| Quick mobile contact | `src/components/layout/FloatingContact.tsx` | `FloatingContact` | Mobile Floating Bar | `aria-label` | `accessibility.quickMobileContact` |
| Hello `{brandName}`, I would like to discuss a construction inquiry. | `src/components/layout/FloatingContact.tsx` | `FloatingContact` | WhatsApp Prefill | Prefill Message | `contact.whatsappPrefill` |
| Message `{brandName}` on WhatsApp (`{resolvedWhatsappDisplay}`) | `src/components/layout/FloatingContact.tsx` | `FloatingContact` | WhatsApp Action | `aria-label` | `accessibility.messageWhatsapp` |
| Open contact inquiry page | `src/components/layout/FloatingContact.tsx` | `FloatingContact` | Inquiry Link Fallback | `aria-label` | `accessibility.openContactPage` |
| Call `{brandName}` at `{resolvedPhoneDisplay}` | `src/components/layout/FloatingContact.tsx` | `FloatingContact` | Phone Action | `aria-label` | `accessibility.callPhone` |
| Call | `src/components/layout/FloatingContact.tsx` | `FloatingContact` | Mobile Call Button | Button | `common.call` |
| Contact `{brandName}` | `src/components/layout/FloatingContact.tsx` | `FloatingContact` | Contact Fallback | `aria-label` | `accessibility.contactBrand` |
| View | `src/components/layout/CustomCursor.tsx` | `CustomCursor` | Desktop Cursor Indicator | Label | `common.view` |
| Maharashtra, India | `src/components/layout/Preloader.tsx` | `Preloader` | Initial Preloader Top | Location label | `common.regionFallback` |
| Architecture · Craft · Structure | `src/components/layout/Preloader.tsx` | `Preloader` | Initial Preloader Tagline | Eyebrow | `common.preloaderTagline` |
| Initialising Atelier | `src/components/layout/Preloader.tsx` | `Preloader` | Initial Preloader Status | Status label | `common.preloaderStatus` |
| Home | `src/components/sections/PageBanner.tsx` | `PageBanner` | Inner Pages Breadcrumb | Link / Breadcrumb | `navigation.home` |
| Breadcrumb | `src/components/sections/PageBanner.tsx` | `PageBanner` | Inner Pages Breadcrumb | `aria-label` | `accessibility.breadcrumb` |
| Live records are temporarily unavailable from the content server. | `src/components/ui/ApiStatusNotice.tsx` | `ApiStatusNotice` | Shared API Fallback | Status / Error | `errors.apiUnavailableTitle` |
| Please refresh shortly or contact our studio directly for up-to-date project documentation. | `src/components/ui/ApiStatusNotice.tsx` | `ApiStatusNotice` | Shared API Fallback | Paragraph | `errors.apiUnavailableBody` |
| Contact Studio | `src/components/ui/ApiStatusNotice.tsx` / `careers/page.tsx` | `ApiStatusNotice` / `CareersPage` | API Fallback / Careers | Button | `common.contactStudio` |
| Loading page content | `src/app/loading.tsx` | `Loading` | App Loading Skeleton | `aria-label` | `accessibility.loadingPage` |
| Loading projects | `src/app/projects/loading.tsx` | `ProjectsLoading` | Projects Loading | `aria-label` | `accessibility.loadingProjects` |
| CONSTRUCTION \| QUALITY \| TRUST | `src/data/zep.ts` / `src/app/page.tsx` | `HeroSection` | Home Hero | Eyebrow | `home.hero.eyebrow` |
| Building Strong Foundations. | `src/data/zep.ts` / `src/app/page.tsx` | `HeroSection` | Home Hero | Heading (`<h1>` line 1) | `home.hero.headlineLine1` |
| Creating Lasting Spaces. | `src/data/zep.ts` / `src/app/page.tsx` | `HeroSection` | Home Hero | Heading (`<h1>` line 2) | `home.hero.headlineLine2` |
| From residential homes to commercial developments, we bring together quality materials, skilled manpower and modern construction practices to deliver strong, safe and durable spaces. | `src/data/zep.ts` / `src/app/page.tsx` | `HeroSection` | Home Hero | Paragraph | `home.hero.description` |
| Discuss Your Project | `src/data/zep.ts` / `src/app/page.tsx` | `HeroSection` | Home Hero | Button (Primary CTA) | `home.hero.primaryCta` |
| Explore Our Services | `src/data/zep.ts` / `src/app/page.tsx` | `HeroSection` | Home Hero | Button (Secondary CTA) | `home.hero.secondaryCta` |
| ZEP Construction · Maharashtra, India | `src/data/zep.ts` / `src/app/page.tsx` | `HeroSection` | Home Hero | Caption | `home.hero.caption` |
| `{companyName}` construction showcase | `src/app/page.tsx` | `HeroSection` | Home Hero Desktop Image | `alt` | `media.heroDesktopAlt` |
| Nighttime architectural lighting across dressed natural stone wall and exposed coffered porch ceiling | `src/data/zep-media.ts` / `src/app/page.tsx` | `HeroSection` | Home Hero Mobile Image | `alt` | `media.mobileHeroAlt` |
| Scroll to company introduction | `src/components/sections/home/HeroSection.tsx` | `HeroSection` | Home Hero Scroll Link | `aria-label` | `accessibility.scrollToIntro` |
| Scroll | `src/components/sections/home/HeroSection.tsx` | `HeroSection` | Home Hero Scroll Link | Label | `home.hero.scroll` |
| ABOUT ZEP | `src/data/zep.ts` / `CompanyIntroSection.tsx` | `CompanyIntroSection` | Home Intro | Eyebrow | `home.intro.eyebrow` |
| Building with Purpose. | `src/data/zep.ts` / `CompanyIntroSection.tsx` | `CompanyIntroSection` | Home Intro | Heading (`<h2>` line 1) | `home.intro.headingLine1` |
| Delivering with Trust. | `src/data/zep.ts` / `CompanyIntroSection.tsx` | `CompanyIntroSection` | Home Intro | Heading (`<h2>` line 2) | `home.intro.headingLine2` |
| ZEP Construction focuses on delivering dependable construction solutions through quality materials, skilled manpower and modern building practices. Our approach is built around careful planning, transparent dealings and a commitment to customer satisfaction. | `src/data/zep.ts` / `src/app/page.tsx` | `CompanyIntroSection` | Home Intro | Paragraph (Lead) | `home.intro.lead` |
| We work closely with homeowners and business owners across residential, commercial, structural, renovation, and turnkey mandates. | `src/data/zep.ts` / `src/app/page.tsx` | `CompanyIntroSection` | Home Intro | Paragraph (Supporting) | `home.intro.body` |
| About ZEP | `src/data/zep.ts` / `CompanyIntroSection.tsx` | `CompanyIntroSection` | Home Intro | Button | `home.intro.cta` |
| Two ZEP Construction engineers verifying foundation grid dimensions with measuring tape | `src/data/zep-media.ts` / `src/app/page.tsx` / `src/app/about/page.tsx` | `CompanyIntroSection` / `AboutPage` | Home & About Intro Image | `alt` | `media.companyIntroAlt` |
| Verified Practice Metrics | `src/components/sections/home/AchievementsSection.tsx` | `AchievementsSection` | Home / About Metrics | Eyebrow | `home.achievements.eyebrow` |
| Audited delivery records managed in Filament | `src/components/sections/home/AchievementsSection.tsx` | `AchievementsSection` | Home / About Metrics | Heading | `home.achievements.heading` |
| Verified experience counters publish here automatically once audited metrics are marked verified in the Achievements admin panel. Unverified metrics are omitted. | `src/components/sections/home/AchievementsSection.tsx` | `AchievementsSection` | Home / About Metrics | Paragraph | `home.achievements.emptyDescription` |
| Projects Completed | `src/data/site-content.ts` | `COMPANY_ACHIEVEMENTS` | Home / About Metrics | Label | `home.achievements.labels.completed` |
| Years of Experience | `src/data/site-content.ts` | `COMPANY_ACHIEVEMENTS` | Home / About Metrics | Label | `home.achievements.labels.years` |
| Satisfied Clients | `src/data/site-content.ts` | `COMPANY_ACHIEVEMENTS` | Home / About Metrics | Label | `home.achievements.labels.clients` |
| Ongoing Projects | `src/data/site-content.ts` | `COMPANY_ACHIEVEMENTS` | Home / About Metrics | Label | `home.achievements.labels.ongoing` |
| Selected Works | `src/components/sections/home/FeaturedProjectsSection.tsx` | `FeaturedProjectsSection` | Home Featured Projects | Eyebrow | `home.featuredProjects.eyebrow` |
| Selected structures across residential and commercial construction. | `src/components/sections/home/FeaturedProjectsSection.tsx` | `FeaturedProjectsSection` | Home Featured Projects | Heading | `home.featuredProjects.title` |
| Verified projects and site developments undertaken by ZEP Construction. | `src/components/sections/home/FeaturedProjectsSection.tsx` | `FeaturedProjectsSection` | Home Featured Projects | Description | `home.featuredProjects.description` |
| Our project portfolio will be updated soon. | `src/data/zep.ts` / `FeaturedProjectsSection.tsx` | `FeaturedProjectsSection` | Home / Projects Empty State | Empty State | `projects.emptyState` |
| Featured projects | `src/components/sections/home/FeaturedProjectsSection.tsx` | `FeaturedProjectsSection` | ApiStatusNotice context | Label | `home.featuredProjects.noticeContext` |
| Location | `src/components/sections/home/FeaturedProjectsSection.tsx` | `FeaturedProjectsSection` | Project Card Specs | Label (`<dt>`) | `projects.labels.location` |
| Year | `src/components/sections/home/FeaturedProjectsSection.tsx` | `FeaturedProjectsSection` | Project Card Specs | Label (`<dt>`) | `projects.labels.year` |
| Explore Project | `src/components/sections/home/FeaturedProjectsSection.tsx` | `FeaturedProjectsSection` | Featured Project Card | Button | `projects.actions.exploreProject` |
| View All Projects | `src/components/sections/home/FeaturedProjectsSection.tsx` | `FeaturedProjectsSection` | Featured Projects Footer | Button | `projects.actions.viewAllProjects` |
| OUR SERVICES | `src/components/sections/home/ServicesSection.tsx` / `src/app/page.tsx` | `ServicesSection` | Home Services | Eyebrow | `services.section.eyebrow` |
| Our Services | `src/data/zep.ts` / `ServicesSection.tsx` | `ServicesSection` | Home / Services Page | Heading | `services.section.title` |
| Comprehensive construction solutions designed to meet residential and commercial requirements. | `src/data/zep.ts` / `ServicesSection.tsx` | `ServicesSection` | Home / Services Page | Description | `services.section.description` |
| Service capabilities | `src/components/sections/home/ServicesSection.tsx` | `ServicesSection` | ApiStatusNotice context | Label | `services.section.noticeContext` |
| Service details will be updated soon. | `src/components/sections/home/ServicesSection.tsx` / `src/app/services/page.tsx` | `ServicesSection` / `ServicesPage` | Empty State | Empty State | `services.section.emptyState` |
| Explore Service | `src/components/sections/home/ServicesSection.tsx` | `ServicesSection` | Service Row Action | Link / Button | `services.actions.exploreService` |
| OUR PROCESS | `src/data/zep.ts` | `ApproachSection` | Home / Services Approach | Eyebrow | `process.section.eyebrow` |
| How We Work | `src/data/zep.ts` | `ApproachSection` | Home / Services Approach | Heading | `process.section.title` |
| Five clear stages from initial consultation through quality checks and final handover. | `src/data/zep.ts` | `ApproachSection` | Home / Services Approach | Description | `process.section.description` |
| CONSULTATION / सल्लामसलत + desc/detail | `src/data/zep.ts` | `zepProcessStages` (`approach-01`) | Home / Services Approach | Stage copy | `process.stages.consultation.{title,description,detail}` |
| PLANNING / नियोजन + desc/detail | `src/data/zep.ts` | `zepProcessStages` (`approach-02`) | Home / Services Approach | Stage copy | `process.stages.planning.{title,description,detail}` |
| EXECUTION / अंमलबजावणी + desc/detail | `src/data/zep.ts` | `zepProcessStages` (`approach-03`) | Home / Services Approach | Stage copy | `process.stages.execution.{title,description,detail}` |
| QUALITY CHECKS / गुणवत्ता तपासणी + desc/detail | `src/data/zep.ts` | `zepProcessStages` (`approach-04`) | Home / Services Approach | Stage copy | `process.stages.qualityChecks.{title,description,detail}` |
| HANDOVER / हस्तांतरण + desc/detail | `src/data/zep.ts` | `zepProcessStages` (`approach-05`) | Home / Services Approach | Stage copy | `process.stages.handover.{title,description,detail}` |
| Active Sites | `src/components/sections/home/OngoingProjectsSection.tsx` | `OngoingProjectsSection` | Home Ongoing Works | Eyebrow | `home.ongoing.eyebrow` |
| Ongoing works in active structural and facade execution. | `src/components/sections/home/OngoingProjectsSection.tsx` | `OngoingProjectsSection` | Home Ongoing Works | Heading | `home.ongoing.title` |
| Live construction status, current site stage, and field documentation updated strictly from verified engineering logs. | `src/components/sections/home/OngoingProjectsSection.tsx` | `OngoingProjectsSection` | Home Ongoing Works | Description | `home.ongoing.description` |
| Ongoing | `src/components/sections/home/OngoingProjectsSection.tsx` | `OngoingProjectsSection` | Ongoing Badge | Badge | `projects.status.ongoing` |
| Current Stage | `src/components/sections/home/OngoingProjectsSection.tsx` | `OngoingProjectsSection` | Ongoing Card | Label (`<dt>`) | `projects.labels.currentStage` |
| Active Construction | `src/components/sections/home/OngoingProjectsSection.tsx` | `OngoingProjectsSection` | Ongoing Stage Fallback | Fallback text | `projects.labels.activeConstructionFallback` |
| Verified Progress | `src/components/sections/home/OngoingProjectsSection.tsx` / `projects/[slug]/page.tsx` | `OngoingProjectsSection` / `ProjectDetailPage` | Ongoing / Detail | Label | `projects.labels.verifiedProgress` |
| Last Update | `src/components/sections/home/OngoingProjectsSection.tsx` | `OngoingProjectsSection` | Ongoing Card | Label (`<dt>`) | `projects.labels.lastUpdate` |
| View Project | `src/components/sections/home/OngoingProjectsSection.tsx` / `GalleryLightbox.tsx` | `OngoingProjectsSection` / `GalleryLightbox` | Card / Lightbox Action | Button | `projects.actions.viewProject` |
| OUR STRENGTHS | `src/data/zep.ts` | `WhyZepSection` | Home Strengths | Eyebrow | `strengths.section.eyebrow` |
| Why Choose ZEP? | `src/data/zep.ts` | `WhyZepSection` | Home Strengths | Heading | `strengths.section.title` |
| Guided by quality materials, careful planning, and transparent client communication across every project stage. | `src/data/zep.ts` | `WhyZepSection` | Home Strengths | Description | `strengths.section.description` |
| 1. Quality Work Guarantee / दर्जेदार कामाची हमी (+ desc) | `src/data/zep.ts` | `zepStrengths` (`strength-01`) | Home Strengths | Preserved item | `strengths.items.qualityGuarantee.{title,description}` |
| 2. Proper Time Planning / वेळेचे योग्य नियोजन (+ desc) | `src/data/zep.ts` | `zepStrengths` (`strength-02`) | Home Strengths | Preserved item | `strengths.items.timePlanning.{title,description}` |
| 3. Transparent Dealings / पारदर्शक व्यवहार (+ desc) | `src/data/zep.ts` | `zepStrengths` (`strength-03`) | Home Strengths | Preserved item | `strengths.items.transparentDealings.{title,description}` |
| 4. Excellent Build Quality / उत्कृष्ट बांधकाम गुणवत्ता (+ desc) | `src/data/zep.ts` | `zepStrengths` (`strength-04`) | Home Strengths | Preserved item | `strengths.items.buildQuality.{title,description}` |
| 5. Customer Trust & Satisfaction / ग्राहकांचा विश्वास आणि समाधान (+ desc) | `src/data/zep.ts` | `zepStrengths` (`strength-05`) | Home Strengths | Preserved item | `strengths.items.customerTrust.{title,description}` |
| Geometric arrangement of hollow terracotta clay pots placed within structural steel slab reinforcement for passive thermal cooling | `src/data/zep-media.ts` / `page.tsx` / `not-found.tsx` | `WhyZepSection` / `NotFound` | Studio Detail Image | `alt` | `media.whyZepStudioAlt` |
| Visual Archive | `src/components/sections/home/GalleryPreviewSection.tsx` / `gallery/page.tsx` | `GalleryPreviewSection` / `GalleryPage` | Home Gallery / Gallery Page | Eyebrow | `gallery.eyebrow` |
| Photography from active formwork through completed spaces. | `src/components/sections/home/GalleryPreviewSection.tsx` | `GalleryPreviewSection` | Home Gallery Preview | Heading | `gallery.preview.title` |
| Curated architectural compositions, interior finishes, construction methodology, and video-ready project records. | `src/components/sections/home/GalleryPreviewSection.tsx` | `GalleryPreviewSection` | Home Gallery Preview | Description | `gallery.preview.description` |
| Open in gallery lightbox | `src/components/sections/home/GalleryPreviewSection.tsx` | `GalleryPreviewSection` | Home Gallery Tile | Screen-reader button text | `accessibility.openInLightbox` |
| Open Full Gallery | `src/components/sections/home/GalleryPreviewSection.tsx` | `GalleryPreviewSection` | Home Gallery Action | Button | `gallery.preview.cta` |
| Client Perspective | `src/components/sections/home/TestimonialsSection.tsx` | `TestimonialsSection` | Home Testimonials | Eyebrow | `home.testimonials.eyebrow` |
| Trusted by homeowners, architects, and institutional partners. | `src/components/sections/home/TestimonialsSection.tsx` | `TestimonialsSection` | Home Testimonials | Heading | `home.testimonials.title` |
| Verified remarks from commissioned clients and collaborating architectural practices. | `src/components/sections/home/TestimonialsSection.tsx` | `TestimonialsSection` | Home Testimonials | Description (non-empty) | `home.testimonials.descriptionPublished` |
| Client endorsements publish here only after explicit client sign-off. | `src/components/sections/home/TestimonialsSection.tsx` | `TestimonialsSection` | Home Testimonials | Description (empty) | `home.testimonials.descriptionPending` |
| Client References | `src/components/sections/home/TestimonialsSection.tsx` | `TestimonialsSection` | Home Testimonials Empty Card | Eyebrow | `home.testimonials.emptyEyebrow` |
| Verified client testimonials publish once approved in Filament Admin. Direct private references can be requested during initial project consultation. | `src/components/sections/home/TestimonialsSection.tsx` | `TestimonialsSection` | Home Testimonials Empty Card | Paragraph | `home.testimonials.emptyBody` |
| Request References | `src/components/sections/home/TestimonialsSection.tsx` | `TestimonialsSection` | Home Testimonials Empty CTA | Button | `home.testimonials.requestReferences` |
| START A CONVERSATION | `src/data/zep.ts` / `FinalCtaSection.tsx` | `FinalCtaSection` | Global Pre-Footer CTA | Eyebrow | `home.finalCta.eyebrow` |
| Planning Your Next Project? | `src/data/zep.ts` / `FinalCtaSection.tsx` | `FinalCtaSection` | Global Pre-Footer CTA | Heading | `home.finalCta.heading` |
| Let's discuss your construction requirements and explore the right approach for your project. | `src/data/zep.ts` / `FinalCtaSection.tsx` | `FinalCtaSection` | Global Pre-Footer CTA | Paragraph | `home.finalCta.description` |
| Contact Us | `src/data/zep.ts` / `FinalCtaSection.tsx` | `FinalCtaSection` | Global Pre-Footer CTA | Primary Button | `home.finalCta.primaryButton` |
| WhatsApp Enquiry | `src/data/zep.ts` / `FinalCtaSection.tsx` / `contact/page.tsx` | `FinalCtaSection` / `ContactPage` | Pre-Footer CTA / Contact | Button / Label | `contact.whatsappEnquiry` |
| Completed two-story contemporary home at twilight with textured charcoal upper mass and illuminated staircase foyer | `src/data/zep-media.ts` / `FinalCtaSection.tsx` | `FinalCtaSection` | Final CTA Background | `alt` | `media.finalCtaAlt` |
| Company Overview | `src/app/about/page.tsx` | `AboutPage` | About Page Intro | Eyebrow | `about.overview.eyebrow` |
| Rooted in `{city}, {country}.` / Built by `{brandName}`. | `src/app/about/page.tsx` | `AboutPage` | About Page Intro | Heading (`<h2>`) | `about.overview.heading` |
| Vision | `src/app/about/page.tsx` | `AboutPage` | About Vision & Mission | Eyebrow | `about.vision.eyebrow` |
| Delivering practical, lasting structures built with sound materials, skilled workmanship, and transparent client collaboration. | `src/data/site-content.ts` | `COMPANY_STORY_CONTENT.vision` | About Vision & Mission | Heading / Statement | `about.vision.statement` |
| Our Mission + exact EN & MR strings | `src/data/zep.ts` / `src/app/about/page.tsx` | `zepMission` / `AboutPage` | About Vision & Mission | Eyebrow & Exact Mission | `mission.heading`, `mission.statement` |
| Core Values | `src/app/about/page.tsx` | `AboutPage` | About Values Section | Eyebrow | `about.values.eyebrow` |
| Principles guiding every drawing, pour, and handover. | `src/app/about/page.tsx` | `AboutPage` | About Values Section | Heading | `about.values.title` |
| Quality Materials / Skilled Manpower / Transparent Dealings / Client Satisfaction (+ descriptions) | `src/data/site-content.ts` | `COMPANY_STORY_CONTENT.values` | About Values Grid | Cards | `about.values.items.{qualityMaterials,skilledManpower,transparentDealings,clientSatisfaction}.{title,description}` |
| Portrait Pending Upload | `src/app/about/page.tsx` | `AboutPage` | About Owner Block | Badge | `about.leadership.portraitPending` |
| Founding Perspective / Practice Leadership / Leadership & Team / Meet the architects and engineers steering every detail. | `src/app/about/page.tsx` (team lines 250-276) | `AboutPage` | About Leadership & Team | Eyebrow & Headings | `about.leadership.*` |
| No team member profiles have been published yet. Add verified profiles and authentic photos under Team Members in Filament Admin. | `src/app/about/page.tsx` | `AboutPage` | About Team Empty State | Paragraph | `about.team.empty` |
| Team profiles | `src/app/about/page.tsx` | `AboutPage` | ApiStatusNotice context | Label | `about.team.noticeContext` |
| Company profile details | `src/app/about/page.tsx` | `AboutPage` | ApiStatusNotice context | Label | `about.overview.noticeContext` |
| Credentials & Governance | `src/app/about/page.tsx` | `AboutPage` | About Certifications | Eyebrow | `about.credentials.eyebrow` |
| Registrations, safety compliance, and verified accreditations. | `src/app/about/page.tsx` | `AboutPage` | About Certifications | Heading | `about.credentials.title` |
| Statutory Notice | `src/app/about/page.tsx` | `AboutPage` | About Certifications Empty | Eyebrow | `about.credentials.statutoryEyebrow` |
| Verified certifications and accreditations publish here only once explicitly verified in Company Settings inside Filament Admin. | `src/app/about/page.tsx` | `AboutPage` | About Certifications Empty | Paragraph | `about.credentials.empty` |
| About ZEP Construction \| Purpose, Mission & Principles | `src/data/zep.ts` | `generateMetadata` | About Page | Page title | `metadata.about.title` |
| Learn about ZEP Construction's mission, transparent dealings, skilled manpower and focus on strong, safe and durable construction. | `src/data/zep.ts` | `generateMetadata` | About Page | Meta description | `metadata.about.description` |
| Construction Services in Maharashtra \| ZEP Construction | `src/data/zep.ts` | `generateMetadata` | Services Page | Page title | `metadata.services.title` |
| Residential construction, commercial construction, turnkey projects, home renovation, structural construction, supervision and complete construction with material. | `src/data/zep.ts` | `generateMetadata` | Services Page | Meta description | `metadata.services.description` |
| Capabilities | `src/app/services/page.tsx` | `ServicesPage` | Services Page Banner | Eyebrow | `services.page.eyebrow` |
| Services | `src/app/services/page.tsx` | `ServicesPage` | ApiStatusNotice / Breadcrumb | Label | `navigation.services` |
| Core Deliverables | `src/app/services/page.tsx` | `ServicesPage` | Service Detail Item | Eyebrow | `services.labels.coreDeliverables` |
| Supporting Project References | `src/app/services/page.tsx` | `ServicesPage` | Service Detail Item | Eyebrow | `services.labels.supportingProjects` |
| Discuss `{serviceTitle}` | `src/app/services/page.tsx` | `ServicesPage` | Service Detail CTA | Button | `services.actions.discussService` |
| SERVICE FAQ / Frequently Asked Questions | `src/data/zep.ts` / `src/app/services/page.tsx` | `ServicesPage` | Services FAQ | Eyebrow & Heading | `services.faq.eyebrow`, `services.faq.title` |
| 01–07 Preserved Service Titles, Eyebrows, Descriptions, Overviews, Deliverables, FAQs (EN & MR) | `src/data/zep.ts` | `zepServices` | Home & Services Page | Service catalog data | `services.items.{residential,commercial,turnkey,renovation,structural,supervision,completeMaterial}.*` |
| Projects Portfolio \| ZEP Construction | `src/data/zep.ts` | `generateMetadata` | Projects Page | Page title | `metadata.projects.title` |
| View residential and commercial construction project updates shared by ZEP Construction. | `src/data/zep.ts` | `generateMetadata` | Projects Page | Meta description | `metadata.projects.description` |
| Residential, commercial, and construction developments. | `src/app/projects/page.tsx` | `ProjectsPage` | Projects Banner | Heading (`<h1>`) | `projects.page.title` |
| Explore verified residential and commercial construction works by ZEP Construction. | `src/app/projects/page.tsx` | `ProjectsPage` | Projects Banner | Description | `projects.page.description` |
| Portfolio / Project portfolio | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Projects Directory | Labels | `projects.directory.eyebrow`, `projects.directory.noticeContext` |
| Project Category | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Category Filter Legend | Legend | `projects.filters.categoryLegend` |
| All | `src/components/sections/projects/ProjectsDirectory.tsx` / `GalleryDirectory.tsx` / `BlogDirectory.tsx` | Directory components | Filter Chips / Options | Filter label | `common.all` |
| Search | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Search Field Label | Label | `projects.filters.searchLabel` |
| Search title, typology, or location... | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Search Input | Placeholder | `projects.filters.searchPlaceholder` |
| Status / All Statuses | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Status Select | Label & Option | `projects.filters.statusLabel`, `projects.filters.allStatuses` |
| Location / All Locations | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Location Select | Label & Option | `projects.filters.locationLabel`, `projects.filters.allLocations` |
| Year / All Years | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Year Select | Label & Option | `projects.filters.yearLabel`, `projects.filters.allYears` |
| Sort / Latest First / Oldest First | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Sort Select | Label & Options | `projects.filters.sortLabel`, `projects.filters.sortLatest`, `projects.filters.sortOldest` |
| Updating portfolio... / `{count}` commission(s) shown | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Results Live Counter | Status text | `projects.directory.updating`, `projects.directory.countShown` |
| Category | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Active Filter Chip | Label | `projects.filters.chipCategory` |
| Reset Filters / Reset All Filters | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Filter Controls | Buttons | `projects.filters.reset`, `projects.filters.resetAll` |
| ZEP Construction च्या कामांची माहिती लवकरच येथे अद्ययावत केली जाईल. / Verified residential and commercial works... | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Empty Portfolio Subtext | Paragraph | `projects.directory.emptySubtext` |
| No Matching Projects | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Filtered Empty State | Eyebrow | `projects.directory.noMatchesEyebrow` |
| No commissions match the selected filter combination. | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Filtered Empty State | Heading | `projects.directory.noMatchesTitle` |
| Adjust your search terms or reset active filters to view all works. | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Filtered Empty State | Paragraph | `projects.directory.noMatchesBody` |
| Load More Projects (`{remaining}` remaining) | `src/components/sections/projects/ProjectsDirectory.tsx` | `ProjectsDirectory` | Pagination CTA | Button | `projects.directory.loadMore` |
| Architectural Commission / Commissioned | `src/components/ui/ProjectCard.tsx` | `ProjectCard` | Card Fallbacks | Fallback Labels | `projects.card.defaultTitle`, `projects.card.defaultStatus` |
| Residential Construction / Commercial Construction / Turnkey Projects / Home Renovation / Structural Construction | `src/data/mock/projects.ts` | `PROJECT_CATEGORIES` | Projects Filter Categories | Category Labels | `projects.categories.{residential,commercial,turnkey,renovation,structural}` |
| Project 01–04 titles, summaries, overviews, approaches, `[CONFIRM WITH CLIENT]` tokens, currentStage | `src/data/mock/projects.ts` | `MOCK_PROJECT_DETAILS` | Projects Showcase | Data Copy | `projects.items.{p01,p02,p03,p04}.*` |
| Project Not Found / Requested project commission was not found. | `src/app/projects/[slug]/page.tsx` | `ProjectDetailPage` (`generateMetadata`) | Project Detail 404 | Meta Title / Description | `errors.projectNotFoundTitle`, `errors.projectNotFoundDescription` |
| All Projects | `src/app/projects/[slug]/page.tsx` | `ProjectDetailPage` | Project Detail Top Nav | Back link | `projects.detail.allProjects` |
| 01 · Project Overview / 02 · Site & Structural Challenges / Execution Approach | `src/app/projects/[slug]/page.tsx` | `ProjectDetailPage` | Project Detail Body | Section Labels | `projects.detail.overviewHeading`, `projects.detail.challengesHeading`, `projects.detail.executionHeading` |
| Specifications / Project Type / Built-Up Area / Location / Completion Year / Scope of Work / Architect / Construction Stage | `src/app/projects/[slug]/page.tsx` | `ProjectDetailPage` | Project Specifications Card | Labels (`<dt>`) | `projects.specs.{title,projectType,builtUpArea,location,completionYear,scopeOfWork,architect,constructionStage}` |
| Enquire About Similar Scope | `src/app/projects/[slug]/page.tsx` | `ProjectDetailPage` | Project Detail Sidebar CTA | Button | `projects.detail.enquireScope` |
| Construction Log / Phased execution timeline. | `src/app/projects/[slug]/page.tsx` | `ProjectDetailPage` | Progress Timeline Section | Eyebrow & Heading | `projects.detail.logEyebrow`, `projects.detail.logTitle` |
| Project Gallery / Architectural plates & site details. | `src/app/projects/[slug]/page.tsx` | `ProjectDetailPage` | Detail Gallery Section | Eyebrow & Heading | `projects.detail.galleryEyebrow`, `projects.detail.galleryTitle` |
| Site Film / Motion & walkthrough documentation. | `src/app/projects/[slug]/page.tsx` | `ProjectDetailPage` | Detail Video Section | Eyebrow & Heading | `projects.detail.filmEyebrow`, `projects.detail.filmTitle` |
| Related Commissions / Continue exploring ZEP Construction. | `src/app/projects/[slug]/page.tsx` | `ProjectDetailPage` | Related Section | Eyebrow & Heading | `projects.detail.relatedEyebrow`, `projects.detail.relatedTitle` |
| Inspect `{alt}` in full gallery viewer | `src/components/sections/projects/ProjectDetailGallery.tsx` | `ProjectDetailGallery` | Image Trigger | `aria-label` | `accessibility.inspectImage` |
| Construction Gallery & Visual References \| ZEP Construction | `src/data/zep.ts` | `generateMetadata` | Gallery Page | Page title | `metadata.gallery.title` |
| Architectural, interior, structural framing and finish study photography curated by ZEP Construction. | `src/data/zep.ts` | `generateMetadata` | Gallery Page | Meta description | `metadata.gallery.description` |
| Built light, formwork stages, and finished architecture. | `src/app/gallery/page.tsx` | `GalleryPage` | Gallery Banner | Heading (`<h1>`) | `gallery.page.title` |
| Filter across completed works, active structural stages, interiors, and site reels. Select any frame for full-screen inspection. | `src/app/gallery/page.tsx` | `GalleryPage` | Gallery Banner | Description | `gallery.page.description` |
| Gallery category filter | `src/components/sections/gallery/GalleryDirectory.tsx` | `GalleryDirectory` | Filter Tablist | `aria-label` | `accessibility.galleryFilterTabs` |
| Completed projects / Ongoing projects / Construction process / Architecture / Interior / Video | `src/components/sections/gallery/GalleryDirectory.tsx` | `GalleryDirectory` | Gallery Filter Tabs | Tab labels | `gallery.filters.{completed,ongoing,process,architecture,interior,video}` |
| Visual archive | `src/components/sections/gallery/GalleryDirectory.tsx` | `GalleryDirectory` | ApiStatusNotice context | Label | `gallery.noticeContext` |
| No visual items match this category yet. Upload project media marked "Include in Public Gallery" in Filament Admin. | `src/components/sections/gallery/GalleryDirectory.tsx` | `GalleryDirectory` | Gallery Empty State | Empty text | `gallery.emptyState` |
| Gallery viewer: `{title}` | `src/components/ui/GalleryLightbox.tsx` | `GalleryLightbox` | Lightbox Dialog | `aria-label` | `accessibility.galleryViewerDialog` |
| Close gallery viewer | `src/components/ui/GalleryLightbox.tsx` | `GalleryLightbox` | Close Button | `aria-label` | `accessibility.closeGalleryViewer` |
| Previous image / Next image | `src/components/ui/GalleryLightbox.tsx` | `GalleryLightbox` | Navigation Arrows | `aria-label` | `accessibility.previousImage`, `accessibility.nextImage` |
| Video slot awaiting asset | `src/components/ui/GalleryLightbox.tsx` | `GalleryLightbox` | Video Placeholder Badge | Label | `gallery.lightbox.videoAwaiting` |
| `gal-zep-01..25` & `gal-01..08` titles, captions & 3D Architectural Concept Render designations | `src/data/site-content.ts` / `src/data/zep-media.ts` | `GALLERY_ITEMS` / `ZEP_MEDIA_BY_ID` | Gallery Archive & Previews | Titles / Captions / Alt text | `gallery.items.*`, `media.items.*` |
| Construction Journal & Updates \| ZEP Construction | `src/data/zep.ts` | `generateMetadata` | Blog Page | Page title | `metadata.blog.title` |
| Published articles and construction notes from ZEP Construction. | `src/data/zep.ts` | `generateMetadata` | Blog Page | Meta description | `metadata.blog.description` |
| Journal & Monographs / Field notes on materials, tolerances, and structural execution. / Company-approved editorial perspectives... | `src/app/blog/page.tsx` | `BlogPage` | Blog Banner | Eyebrow / Title / Desc | `blog.page.{eyebrow,title,description}` |
| Journal articles / Editorial Archive / No published journal articles yet. / Published articles and field monographs appear here... / Explore Portfolio Instead | `src/components/sections/blog/BlogDirectory.tsx` | `BlogDirectory` | Blog Directory Empty | Empty / CTA | `blog.directory.*` |
| Featured / min read / min / Read Article | `src/components/sections/blog/BlogDirectory.tsx` | `BlogDirectory` | Blog List Cards | Labels / Button | `blog.card.*` |
| Article Not Found / Requested journal article was not found. | `src/app/blog/[slug]/page.tsx` | `BlogDetailPage` (`generateMetadata`) | Blog Detail 404 | Metadata | `errors.articleNotFoundTitle`, `errors.articleNotFoundDescription` |
| Back to Journal / Contents / Commission Inquiry / Have a project in mind? / Speak directly with our technical leadership team at `{name}`. / Related Articles | `src/app/blog/[slug]/page.tsx` | `BlogDetailPage` | Blog Detail Body | UI Copy | `blog.detail.*` |
| Contact ZEP Construction \| 7057897434 & 9763799777 | `src/data/zep.ts` | `generateMetadata` | Contact Page | Page title | `metadata.contact.title` |
| Connect with ZEP Construction via phone, WhatsApp or enquiry form to discuss residential or commercial construction requirements. | `src/data/zep.ts` | `generateMetadata` | Contact Page | Meta description | `metadata.contact.description` |
| Let's build your next structure with clarity. | `src/app/contact/page.tsx` | `ContactPage` | Contact Banner | Heading (`<h1>`) | `contact.page.title` |
| Reach `{brandName}` to discuss residential, commercial, or technical advisory scopes. | `src/app/contact/page.tsx` | `ContactPage` | Contact Banner | Description | `contact.page.description` |
| Message our team directly on WhatsApp or call to discuss your construction project. / तुमच्या प्रोजेक्टबद्दल माहिती देण्यासाठी WhatsApp किंवा फोनद्वारे थेट संपर्क साधा. | `src/app/contact/page.tsx` | `ContactPage` | Contact Direct Info | Helper text | `contact.directWhatsappHint` |
| Studio Hours / `{brandName}` office location map / Open Location in Google Maps / Location map links activate automatically... | `src/app/contact/page.tsx` | `ContactPage` | Contact Info & Map | Labels / Tooltip / Notice | `contact.studioHours`, `accessibility.officeMap`, `contact.openGoogleMaps`, `contact.mapPlaceholderNotice` |
| General Consultation / Inquiry regarding scope similar to `{project}`: | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Inquiry Defaults | Prefill text | `forms.contact.defaultService`, `forms.contact.projectPrefill` |
| Website (honeypot label) | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Hidden Trap Input | Label | `forms.honeypotLabel` |
| Full Name / Your full name | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Name Input | Label & Placeholder | `contact.form.nameLabel`, `contact.form.namePlaceholder` |
| Phone Number / Include country / area code | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Phone Input | Label & Placeholder | `contact.form.phoneLabel`, `contact.form.phonePlaceholder` |
| Email Address / name@domain.com | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Email Input | Label & Placeholder | `contact.form.emailLabel`, `contact.form.emailPlaceholder` |
| Project Location / City, district, or site address | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Location Input | Label & Placeholder | `contact.form.locationLabel`, `contact.form.locationPlaceholder` |
| Interested Service | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Service Select | Label | `contact.form.serviceLabel` |
| Message & Project Outline / Share approximate built-up scale, design stage, and target schedule. | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Message Textarea | Label & Placeholder | `contact.form.messageLabel`, `contact.form.messagePlaceholder` |
| I consent to `{companyName}` reviewing this inquiry solely to respond regarding my project request. | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Consent Checkbox | Label | `contact.form.consentLabel` |
| Direct correspondence: `{contactEmail}` / WhatsApp enquiry: | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Form Footer Hint | Paragraph | `contact.form.directCorrespondence`, `contact.form.whatsappFooter` |
| Send Inquiry / Submitting... | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Submit Button | Button | `contact.form.submit`, `forms.states.submitting` |
| Inquiry Recorded / Thank you — your project inquiry is confirmed. / Reference: `{code}` / Thank you. Your inquiry has been saved and routed to our team. / Send Another Inquiry | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Form Success State | Status / Toast / Heading / Button | `forms.contact.successEyebrow`, `forms.contact.successHeading`, `forms.referencePrefix`, `forms.contact.successDefaultMessage`, `forms.contact.sendAnother` |
| Existing reference: `{code}` / We could not confirm delivery of your inquiry. Please reach our studio directly. / Network error while sending your inquiry. Please retry or contact us directly. | `src/components/forms/ContactInquiryForm.tsx` | `ContactInquiryForm` | Form Error Alerts | Alert / Error | `forms.existingReference`, `forms.contact.deliveryError`, `forms.contact.networkError` |
| Please provide your full name (at least 2 characters). / Please enter a valid contact phone number. / Phone number is too long. / Please enter a valid email address. / Please select an interested service. / Please indicate the city or site location. / Please share at least 20 characters describing your scope. / Please confirm consent so our team may respond to your inquiry. | `src/lib/validation/contact.ts` | `contactInquirySchema` | Contact Form Validation | Zod validation messages | `forms.validation.nameMin`, `forms.validation.phoneMin`, `forms.validation.phoneMax`, `forms.validation.emailInvalid`, `forms.validation.serviceRequired`, `forms.validation.locationMin`, `forms.validation.messageMin`, `forms.validation.consentRequired` |
| Request body must be valid JSON. / Please review the highlighted fields and try again. / Unable to reach the inquiry backend right now. Please contact our office directly. / Online inquiry routing is not connected yet (NEXT_PUBLIC_API_URL is not configured). Please use the direct contact details listed on this page. | `src/app/api/contact/route.ts` | `POST /api/contact` | Contact Submission API | API Response Messages | `forms.api.invalidJson`, `forms.api.validationError`, `forms.api.backendUnreachable`, `forms.api.notConfigured` |
| Unauthorized revalidation request. | `src/app/api/revalidate/route.ts` | `POST /api/revalidate` | Cache API | Technical JSON error (internal/API only — keep untranslated or neutral) | N/A (Technical route) |
| Careers \| ZEP Construction / Construction, site supervision and engineering career opportunities with ZEP Construction. | `src/data/zep.ts` | `generateMetadata` | Careers Page | Page title & meta desc | `metadata.careers.{title,description}` |
| Build enduring structures with people who respect the craft. / Studio Culture / How we work on site and in pre-construction. | `src/app/careers/page.tsx` | `CareersPage` | Careers Banner & Culture | Eyebrows & Headings | `careers.page.*`, `careers.culture.*` |
| Field-First Rigour / Clear Planning / Safety Without Shortcuts (+ descriptions) | `src/data/site-content.ts` | `CAREERS_CONFIG.culturePoints` | Careers Culture Grid | Cards | `careers.culture.items.*` |
| Career openings / Available Positions / Open disciplines. / Apply Now / Submit your application securely. / Uploaded resumes are stored privately... / Current Openings: 0 / No active openings are currently listed. / `{brandName}` recruits selectively... | `src/app/careers/page.tsx` | `CareersPage` | Careers Openings / Empty | Section & Empty Copy | `careers.openings.*` |
| Responsibilities / Requirements | `src/app/careers/page.tsx` | `CareersPage` | Job Accordion Content | Headings | `careers.openings.responsibilities`, `careers.openings.requirements` |
| Position / Role or engineering discipline / Resume (PDF, DOC, DOCX — Max 5 MB) / Cover Note (Optional) / Submit Application / Uploading... / Application Recorded / Submit Another Application / Career application endpoint is not configured yet... / Please attach your resume in PDF, DOC, or DOCX format. / Unable to submit application... / Network error submitting application... | `src/components/forms/CareerApplicationForm.tsx` | `CareerApplicationForm` | Career Application Form | Labels, Validation, Alerts, Buttons | `forms.careers.*`, `forms.states.uploading` |
| Privacy Policy \| ZEP Construction / Privacy notice and enquiry data handling guidelines... | `src/data/zep.ts` | `generateMetadata` | Privacy Policy Page | Meta title & desc | `metadata.privacy.{title,description}` |
| Legal Governance / Privacy Policy / Data stewardship framework for `{brandName}`. / Draft Framework · Awaiting Legal Counsel Sign-Off / Statutory clauses are maintained cleanly... / 1. Information Collected / 2. Purpose of Processing / 3. Governance & Statutory Notice | `src/app/privacy-policy/page.tsx` & `src/data/site-content.ts` | `PrivacyPolicyPage` / `LEGAL_CONTENT` | Privacy Policy Content | Legal headings & paragraphs | `legal.governanceEyebrow`, `legal.draftBadge`, `legal.privacy.*` |
| Terms & Conditions \| ZEP Construction / Website terms of use... | `src/data/zep.ts` | `generateMetadata` | Terms Page | Meta title & desc | `metadata.terms.{title,description}` |
| Terms & Conditions / Terms governing access to `{brandName}` digital properties. / 1. Informational Scope / 2. Intellectual Property / 3. Approved Contractual Terms | `src/app/terms/page.tsx` & `src/data/site-content.ts` | `TermsPage` / `LEGAL_CONTENT` | Terms Page Content | Legal headings & paragraphs | `legal.terms.*` |
| Error 404 · Route Not Found / Looks like this path wasn't built. / The architectural route or document you requested could not be located. Return to our homepage or browse selected residential and commercial commissions. / Back to Homepage / Explore Projects | `src/app/not-found.tsx` | `NotFound` | 404 Not Found Page | Error copy & buttons | `errors.notFound.{eyebrow,title,description,backHome,exploreProjects}` |
| `{title} \| ZEP Construction` | `src/lib/utils.ts` | `buildPageMetadata` | Shared Metadata Helper | Title template suffix | `metadata.titleTemplate` |
| `Untitled Project` / `ZEP Construction project` / `Project Video` / `Construction Service` / `ZEP Construction service` / `Team member` / `Architectural Construction & Development` | `src/lib/api/serializers.ts` | API Serializers | API Fallback Defaults | Fallback strings / Alt text | `errors.fallbacks.*` / `common.industry` |
| `social.href` tooltip on placeholder links | `src/components/layout/Footer.tsx` | `Footer` | Social Channels List | Tooltip (`title`) | Keep raw placeholder/value (omitted or admin token) |
| Legacy sample image `alt` & `caption` strings (`zep-hero-desktop`, `zep-atrium-headquarters`, `zep-interior-limestone`, fallback JPEGs) | `src/data/asset-manifest.ts` | `ASSET_MANIFEST` | Shared Media Fallbacks | Alt text & captions | `media.fallbacks.*` |
| `alt` & `altMr` across 25 processed assets (`ZEP_MEDIA_BY_ID`) | `src/data/zep-media.ts` | `ZEP_MEDIA_BY_ID` | Verified Media Catalog | Bilingual Alt text | `media.zep.<assetId>.alt` (already EN & MR) |
