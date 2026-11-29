import type { AssetManifestEntry } from "@/lib/api/types";

/**
 * Central asset manifest mapping every image and video slot across the ZEP
 * Construction website. Replace entries and mark isVerifiedCompanyAsset: true
 * once official client-supplied photography and footage are uploaded.
 */
export const ASSET_MANIFEST = {
  heroDesktop: {
    id: "zep-asset-hero-desktop",
    src: "/images/hero/zep-hero-desktop.jpg",
    alt: "Architectural residence crafted in warm limestone, board-formed concrete, and bronze framing",
    width: 1920,
    height: 1080,
    category: "hero",
    caption: "Architectural Study — Warm Limestone & Structural Concrete",
    isVerifiedCompanyAsset: false,
  },
  heroMobile: {
    id: "zep-asset-hero-mobile",
    src: "/images/hero/zep-hero-mobile.jpg",
    alt: "Vertical dusk architectural facade study in limestone, concrete, and anodized bronze",
    width: 1080,
    height: 1440,
    category: "hero",
    caption: "Dusk Facade Composition — Vertical Mobile Edition",
    isVerifiedCompanyAsset: false,
  },
  companyPractice: {
    id: "zep-asset-company-practice",
    src: "/images/company/zep-company-practice.jpg",
    alt: "Architectural elevation blueprints, limestone samples, and bronze framing profiles in studio light",
    width: 1600,
    height: 1120,
    category: "company",
    caption: "Pre-construction material governance and structural coordination",
    isVerifiedCompanyAsset: false,
  },
  studioDetail: {
    id: "zep-asset-studio-detail",
    src: "/images/company/zep-studio-detail.jpg",
    alt: "Close material junction of honed limestone, dark architectural concrete, and anodized bronze shadow reveal",
    width: 1200,
    height: 1500,
    category: "company",
    caption: "Material Junction Study — Stone, Concrete & Bronze",
    isVerifiedCompanyAsset: false,
  },
  courtyardResidence: {
    id: "zep-asset-completed-courtyard",
    src: "/images/completed/zep-limestone-courtyard.jpg",
    alt: "Minimalist concrete and limestone courtyard residence with cantilevered terrace slab",
    width: 1600,
    height: 1120,
    category: "completed",
    caption: "The Limestone Courtyard Residence — Completed Architectural Concept",
    isVerifiedCompanyAsset: false,
  },
  ridgeHorizonVillas: {
    id: "zep-asset-completed-ridge",
    src: "/images/completed/zep-ridge-horizon-villas.jpg",
    alt: "Stepped hillside minimalist residences in warm ivory limestone and charred timber",
    width: 1600,
    height: 1120,
    category: "completed",
    caption: "Ridge Horizon Terraced Villas — Hillside Typology Study",
    isVerifiedCompanyAsset: false,
  },
  atriumHeadquarters: {
    id: "zep-asset-ongoing-atrium",
    src: "/images/ongoing/zep-atrium-headquarters.jpg",
    alt: "Triple-height commercial atrium structure with exposed concrete columns and bronze louvers",
    width: 1600,
    height: 1120,
    category: "ongoing",
    caption: "Atrium Commercial Headquarters — Active Core & Shell Study",
    isVerifiedCompanyAsset: false,
  },
  heritageFoundry: {
    id: "zep-asset-project-foundry",
    src: "/images/projects/zep-heritage-foundry.jpg",
    alt: "Restored masonry heritage building interior with dark structural steel trusses",
    width: 1600,
    height: 1120,
    category: "projects",
    caption: "The Heritage Foundry Lofts — Adaptive Reuse Envelope",
    isVerifiedCompanyAsset: false,
  },
  constructionFormwork: {
    id: "zep-asset-gallery-formwork",
    src: "/images/gallery/zep-construction-formwork.jpg",
    alt: "Precision structural reinforcement and timber board-formed concrete formwork on site",
    width: 1600,
    height: 1120,
    category: "gallery",
    caption: "Site Execution — Board-Formed Concrete Formwork & Rebar",
    isVerifiedCompanyAsset: false,
  },
  interiorLimestone: {
    id: "zep-asset-gallery-interior",
    src: "/images/gallery/zep-interior-limestone.jpg",
    alt: "Double-height sunlit architectural interior gallery with limestone walls and oak slats",
    width: 1600,
    height: 1120,
    category: "gallery",
    caption: "Completed Interior — Travertine, Honed Limestone & Oak Joinery",
    isVerifiedCompanyAsset: false,
  },
} as const satisfies Record<string, AssetManifestEntry>;

export const VIDEO_MANIFEST = {
  heroDesktop: {
    path: null as string | null,
    expectedFolder: "/videos/hero/",
    token: "[ZEP_HERO_VIDEO]",
  },
  projects: {
    expectedFolder: "/videos/projects/",
    token: "[ZEP_PROJECT_VIDEOS]",
  },
  company: {
    expectedFolder: "/videos/company/",
    token: "[ZEP_COMPANY_VIDEO]",
  },
} as const;
