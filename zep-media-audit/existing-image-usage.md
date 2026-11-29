# Existing Website Image & Video Usage Audit — ZEP Construction

## 1. Executive Summary
- **Zero files from `public/images/All Images/` are currently used anywhere on the live ZEP website (`src/` or `backend/`).**
- The active site currently uses **10 AI-generated / concept placeholder JPEGs** under `public/images/{hero,company,completed,ongoing,projects,gallery}/` wired centrally via `src/data/asset-manifest.ts` (`isVerifiedCompanyAsset: false`).
- Brand marks in `public/logo/zep-mark.svg`, `public/logo/zep-wordmark.svg`, and `public/icons/favicon.svg` are bespoke vector SVG assets and **must be preserved** cleanly.
- Team photography (`public/images/team/`) and all video folders (`public/videos/hero/`, `public/videos/projects/`, `public/videos/company/`) currently contain **only `.gitkeep` stubs**.
- **Important Technical Finding:** `src/data/asset-manifest.ts` declares nominal pixel dimensions (e.g., `1920x1080`, `1600x1120`, `1200x1500`) that do **not** match the actual pixel dimensions on disk (including two orientation inversions where portrait files on disk are declared landscape in manifest, or vice versa).

---

## 2. Active Media Inventory (`public/` excluding `All Images/`)

| File Path | Bytes | Actual Dimensions | Orientation | Manifest Declared Dim | Manifest ID / `isVerifiedCompanyAsset` | Status |
| :--- | ---: | :--- | :--- | :--- | :--- | :--- |
| `public/images/hero/zep-hero-desktop.jpg` | 798,159 | `1376x768` | Landscape | `1920x1080` *(mismatch)* | `zep-asset-hero-desktop` (`false`) | AI/Concept Placeholder |
| `public/images/hero/zep-hero-mobile.jpg` | 683,521 | `768x1376` | Portrait | `1080x1440` *(mismatch)* | `zep-asset-hero-mobile` (`false`) | AI/Concept Placeholder |
| `public/images/company/zep-company-practice.jpg` | 774,856 | `1264x848` | Landscape | `1600x1120` *(mismatch)* | `zep-asset-company-practice` (`false`) | AI/Concept Placeholder |
| `public/images/company/zep-studio-detail.jpg` | 787,667 | `1200x896` | Landscape | `1200x1500` *(orientation mismatch!)* | `zep-asset-studio-detail` (`false`) | AI/Concept Placeholder |
| `public/images/completed/zep-limestone-courtyard.jpg` | 878,264 | `1264x848` | Landscape | `1600x1120` *(mismatch)* | `zep-asset-completed-courtyard` (`false`) | AI/Concept Placeholder |
| `public/images/completed/zep-ridge-horizon-villas.jpg` | 945,824 | `1376x768` | Landscape | `1600x1120` *(mismatch)* | `zep-asset-completed-ridge` (`false`) | AI/Concept Placeholder |
| `public/images/ongoing/zep-atrium-headquarters.jpg` | 928,493 | `1200x896` | Landscape | `1600x1120` *(mismatch)* | `zep-asset-ongoing-atrium` (`false`) | AI/Concept Placeholder |
| `public/images/projects/zep-heritage-foundry.jpg` | 1,033,854 | `1264x848` | Landscape | `1600x1120` *(mismatch)* | `zep-asset-project-foundry` (`false`) | AI/Concept Placeholder |
| `public/images/gallery/zep-construction-formwork.jpg` | 984,628 | `1264x848` | Landscape | `1600x1120` *(mismatch)* | `zep-asset-gallery-formwork` (`false`) | AI/Concept Placeholder |
| `public/images/gallery/zep-interior-limestone.jpg` | 744,379 | `896x1200` | Portrait | `1600x1120` *(orientation mismatch!)* | `zep-asset-gallery-interior` (`false`) | AI/Concept Placeholder |
| `public/icons/favicon.svg` | 332 | Vector SVG | Square | n/a | Layout icon | **Keep (Official Vector)** |
| `public/logo/zep-mark.svg` | 277 | Vector SVG | Square | n/a | `markSvg` | **Keep (Official Vector)** |
| `public/logo/zep-wordmark.svg` | 543 | Vector SVG | Horizontal | n/a | `primarySvg` | **Keep (Official Vector)** |
| `public/images/team/.gitkeep` | 73 | Stub | n/a | Empty slot | No verified team portraits | Empty |
| `public/videos/.gitkeep`, `hero/`, `projects/`, `company/` | 53–158 | Stubs | n/a | `VIDEO_MANIFEST` (`null`) | Video feature ready but empty | Empty |

---

## 3. Component & Route Reference Map (`src/` and `backend/`)

### Next.js Configuration (`next.config.ts`)
- Configured with `images.formats: ["image/avif", "image/webp"]`, `unoptimized: process.env.NODE_ENV === "development"`, and dynamic `remotePatterns` covering `localhost`, `127.0.0.1`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_API_BASE_URL`, and `NEXT_PUBLIC_MEDIA_ORIGIN`.

### Frontend Slot Usage
1. **Metadata, Favicon & Open Graph (`src/app/layout.tsx`, `src/lib/utils.ts`)**
   - `favicon`: `raw?.favicon || "/icons/favicon.svg"` -> **Keep SVG**.
   - `openGraph.images`: `raw?.seo?.image || "/images/hero/zep-hero-desktop.jpg"` (`src/app/layout.tsx:62`, `src/lib/utils.ts:98`).
2. **Hero Section (`src/app/page.tsx`, `src/components/sections/home/HeroSection.tsx`, `src/data/site-content.ts`)**
   - Uses `getImageProps` + `<picture>` with `<source media="(min-width: 640px)" srcSet={desktopSrcSet}>` falling back to `mobileImgProps` on `<img>`, plus optional `<video>` when `desktopVideoSrc` is provided.
   - Desktop fallback: `/images/hero/zep-hero-desktop.jpg`; Mobile fallback: `/images/hero/zep-hero-mobile.jpg`.
3. **Company / Practice Intro & Studio Detail (`src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/not-found.tsx`, `src/data/mock/team.ts`)**
   - Intro section: `raw?.intro_image || "/images/company/zep-company-practice.jpg"` (`ASSET_MANIFEST.companyPractice`).
   - Studio / services detail: `raw?.studio_detail_image || "/images/company/zep-studio-detail.jpg"` (`ASSET_MANIFEST.studioDetail`, also used on `not-found.tsx` and placeholder team cards with `isPlaceholderProfile: true`).
4. **Services Section (`src/components/sections/home/ServicesSection.tsx`, `src/data/zep.ts`)**
   - Service cards pull `ASSET_MANIFEST` entries (`courtyardResidence`, `atriumHeadquarters`, `companyPractice`, `interiorLimestone`, `constructionFormwork`, `studioDetail`, `ridgeHorizonVillas`).
5. **Completed / Ongoing / Project Cards & Final CTA (`src/components/ui/ProjectCard.tsx`, `src/components/sections/home/FinalCtaSection.tsx`, `src/lib/api/serializers.ts`, `src/data/mock/projects.ts`)**
   - Hardcoded fallback image across serializers and `ProjectCard`: `/images/completed/zep-limestone-courtyard.jpg`.
   - `FinalCtaSection.tsx` default prop: `/images/completed/zep-limestone-courtyard.jpg`.
   - API Serializer fallbacks (`src/lib/api/serializers.ts`):
     - Service fallback: `/images/company/zep-company-practice.jpg`
     - Team profile fallback: `/images/company/zep-studio-detail.jpg` (sets `isPlaceholderProfile: true` when `profile_image` is null)
     - Gallery video poster fallback: `/images/hero/zep-hero-desktop.jpg`; gallery image fallback: `/images/completed/zep-limestone-courtyard.jpg`
     - News/article fallback: `/images/company/zep-company-practice.jpg`
6. **Gallery Components (`src/components/sections/gallery/GalleryDirectory.tsx`, `GalleryPreviewSection.tsx`, `ProjectDetailGallery.tsx`, `GalleryLightbox.tsx`, `ImageReveal.tsx`)**
   - All render via `next/image` (`<Image>`), consuming `site-content.ts` gallery items (`7` items mapped to `ASSET_MANIFEST`) or live Laravel API data.

### Laravel Backend Seeder (`backend/database/seeders/E2eVerificationSeeder.php`) & Image Service (`backend/app/Services/ImageOptimizerService.php`)
- `E2eVerificationSeeder.php` seeds `hero_image`, `hero_mobile_image`, `intro_image`, `studio_detail_image`, project images, and service images pointing to the exact `/images/...` concept placeholder files in `public/`.
- `ImageOptimizerService.php` generates `.webp` thumbnails (`thumbs/*-thumb.webp`) for uploaded media in Laravel storage.

---

## 4. Replacement Readiness & Gap Analysis
| Current Placeholder Slot | Best Real `CLEAR` Candidate from Audit | Honest Verdict |
| :--- | :--- | :--- |
| `heroDesktop` (`Landscape 16:9`) | `1.00.04 AM.jpeg` (`1280x960`, `project-07` dusk) | **Conditional / Modest Res (`1280x960`, 4:3)**. Genuine atmospheric dusk build photo, but too low-res for a 1920px hero banner without high-res dusk shoot or upscale check. Keep current `zep-hero-desktop.jpg` OR request higher-res architectural shoot of `project-07`/`project-04`. |
| `heroMobile` (`Portrait`) | `12.59.53 AM.jpeg` (`1200x1600`, `project-04` lit porch) or `12.59.36 AM.jpeg` (`1200x1600`, `project-03` stairs) | **Strong match!** `12.59.53 AM.jpeg` (with bottom/right rubble ladder edge lightly cropped) or `12.59.36 AM.jpeg` have rich `1200x1600` portrait dark-zone contrast ideal for mobile hero text legibility. |
| `companyPractice` (Engineering/Site) | `8.44.03 PM (1).jpeg` (`3024x4032`, ZEP vests & steel tape) / `8.43.59 PM.jpeg` (`3024x4032`) | **Excellent real upgrade** — crisp 12MP real ZEP branded site supervision photos (note: portrait `3:4` orientation; adjust card container crop or compose carefully). |
| `studioDetail` (Material Junction) | `1.00.01 AM (1).jpeg` (`1599x899` basalt+brick) or `1.00.42 AM.jpeg` (`960x1280` clay pots + rebar) or `12.59.56 AM.jpeg` (`1280x960` coffered ceiling) | **Genuine ZEP craftsmanship match!** |
| `completed` (`courtyard` / `ridge`) | `1.00.04 AM.jpeg` (`1280x960`), `1.00.03 AM (2).jpeg` (`960x1280`), `12.59.53 AM.jpeg` (`1200x1600`) | Real built projects (`project-07` & `project-04`). Do **NOT** use 3D renders without explicit "3D Concept Render" labeling. |
| `constructionFormwork` (Gallery) | `12.59.57 AM.jpeg` (`1200x1600`), `1.00.42 AM.jpeg` (`960x1280`), `1.00.36 AM (2).jpeg` (`1280x960`), `1.00.12 AM.jpeg` (`899x1599`) | **Immediate genuine upgrade!** Replace synthetic formwork stock/concept with real ZEP terracotta filler-slab, basalt soling, and plinth steel photos. |
| `interiorLimestone` (Gallery) | `12.59.36 AM.jpeg` (`1200x1600`), `12.59.56 AM.jpeg` (`1280x960`), `12.59.55 AM.jpeg` (`960x1280`) | **Immediate genuine upgrade!** Floating wood/steel staircase + sustainable clay-pot coffered ceiling. |
| `team/` portraits | **GAP (`0 CLEAR` portrait photos)** | Team photos `1.00.41 AM.jpeg` & `8.44.04 PM (1).jpeg` require written model release (`BLOCKED` until consented). |
| `videos/` slots | **GAP (`0` usable desktop videos)** | Only `1` video (`12.59.24 AM.mp4`, `480x864` portrait) is `CLEAR`, too low-res for site hero/showcase. Keep `VIDEO_MANIFEST` empty (`null`). |
