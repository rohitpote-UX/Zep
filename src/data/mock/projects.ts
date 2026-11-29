import { ASSET_MANIFEST } from "@/data/asset-manifest";
import { zepContact } from "@/data/zep";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import type { ProjectDetail, ProjectSummary } from "@/lib/api/types";

export const PROJECT_CATEGORIES = [
  "Residential Construction",
  "Commercial Construction",
  "Turnkey Projects",
  "Home Renovation",
  "Structural Construction",
] as const;

/**
 * Editable template structure preserved for future verified ZEP project entries.
 * Never rendered publicly as completed client work while real projects are absent.
 */
export const ZEP_PROJECT_PLACEHOLDER_TEMPLATE: ProjectDetail = {
  id: "zep-proj-template",
  slug: "zep-project-template",
  title: "[ZEP_PROJECT_NAME]",
  category: "Residential Construction",
  location: zepContact.city,
  year: "[YYYY]",
  status: "Ongoing",
  areaLabel: "[XX] Sq. Ft.",
  // [SAMPLE] Replace with verified project description.
  summary: "Verified project description to be supplied by ZEP Construction.",
  image: ASSET_MANIFEST.courtyardResidence,
  coverImage: ASSET_MANIFEST.courtyardResidence,
  featured: false,
  isVerifiedCompanyProject: false,
  verifiedProgress: false,
  // [SAMPLE] Replace with verified project overview.
  overview: "Verified project overview to be supplied by ZEP Construction.",
  specifications: {
    projectType: "Residential Construction",
    location: zepContact.city,
  },
  executionApproach: "",
  gallery: [ASSET_MANIFEST.courtyardResidence],
  videos: [],
  relatedSlugs: [],
};

export const MOCK_PROJECT_DETAILS: readonly ProjectDetail[] = [
  {
    id: "zep-proj-01",
    slug: "project-01",
    title: "Project 01 — Contemporary Two-Story Residence",
    category: "Residential Construction",
    location: "[CONFIRM WITH CLIENT]",
    year: "[CONFIRM WITH CLIENT]",
    status: "Completed",
    areaLabel: "[CONFIRM WITH CLIENT]",
    summary:
      "Completed two-story contemporary residence featuring textured charcoal upper massing, cantilevered projections, and warm illuminated circulation bays.",
    image: ZEP_MEDIA_BY_ID["img-037"],
    coverImage: ZEP_MEDIA_BY_ID["img-037"],
    featured: true,
    isVerifiedCompanyProject: true,
    verifiedProgress: false,
    overview:
      "Executed by ZEP Construction as a private two-story residence pairing sharp horizontal slabs, vertical window slots, and textured exterior plaster calibrated for evening architectural lighting.",
    specifications: {
      projectType: "Residential Construction",
      location: "[CONFIRM WITH CLIENT]",
    },
    executionApproach:
      "Constructed with disciplined RCC framing, external textured facade finishes, glazed double-height stairwell lighting, and coordinated exterior twilight illumination.",
    gallery: [
      ZEP_MEDIA_BY_ID["img-037"],
      ZEP_MEDIA_BY_ID["img-034"],
      {
        ...ZEP_MEDIA_BY_ID["img-073"],
        alt: "3D Architectural Concept Render: Daytime exterior visualization prepared for Project 01",
      },
    ],
    videos: [],
    relatedSlugs: ["project-02", "project-03"],
  },
  {
    id: "zep-proj-02",
    slug: "project-02",
    title: "Project 02 — Basalt Stone & Filler-Slab Residence",
    category: "Residential Construction",
    location: "[CONFIRM WITH CLIENT]",
    year: "[CONFIRM WITH CLIENT]",
    status: "Completed",
    areaLabel: "[CONFIRM WITH CLIENT]",
    summary:
      "Climate-responsive residential execution combining dressed black basalt plinth masonry, terracotta filler-slab roofing, and recessed coffered ceilings.",
    image: ZEP_MEDIA_BY_ID["img-111"],
    coverImage: ZEP_MEDIA_BY_ID["img-111"],
    featured: true,
    isVerifiedCompanyProject: true,
    verifiedProgress: false,
    overview:
      "Built using dressed local black basalt plinth stonework interlocked with clay brick masonry and a thermal terracotta pot filler-slab roof system with concealed lighting conduits.",
    specifications: {
      projectType: "Residential Construction",
      location: "[CONFIRM WITH CLIENT]",
    },
    executionApproach:
      "Detailed structural sequence spanning braced plinth beam reinforcement, machine-hacked RCC columns for plaster bonding, and precision clay-pot coffered slab formwork.",
    gallery: [
      ZEP_MEDIA_BY_ID["img-111"],
      ZEP_MEDIA_BY_ID["img-109"],
      ZEP_MEDIA_BY_ID["img-108"],
      ZEP_MEDIA_BY_ID["img-083"],
      ZEP_MEDIA_BY_ID["img-029"],
      ZEP_MEDIA_BY_ID["img-026"],
      ZEP_MEDIA_BY_ID["img-027"],
      ZEP_MEDIA_BY_ID["img-112"],
      ZEP_MEDIA_BY_ID["img-061"],
      ZEP_MEDIA_BY_ID["img-045"],
    ],
    videos: [],
    relatedSlugs: ["project-01", "project-03"],
  },
  {
    id: "zep-proj-03",
    slug: "project-03",
    title: "Project 03 — Turnkey Interior & Cantilevered Staircase",
    category: "Turnkey Projects",
    location: "[CONFIRM WITH CLIENT]",
    year: "[CONFIRM WITH CLIENT]",
    status: "Completed",
    areaLabel: "[CONFIRM WITH CLIENT]",
    summary:
      "Turnkey interior finishing featuring a cantilevered timber-tread staircase with warm ambient backlighting and seamless marble-vein stone suites.",
    image: ZEP_MEDIA_BY_ID["img-103"],
    coverImage: ZEP_MEDIA_BY_ID["img-103"],
    featured: true,
    isVerifiedCompanyProject: true,
    verifiedProgress: false,
    overview:
      "Finished residential interiors uniting precision metal-and-timber staircase detailing, warm amber concealed wall washing, large-format marble flooring, and garden-facing bedroom openings.",
    specifications: {
      projectType: "Turnkey Projects",
      location: "[CONFIRM WITH CLIENT]",
    },
    executionApproach:
      "Coordinated interior carpentry, concealed lighting integration, stone laying, and glazing delivery under single-point turnkey supervision.",
    gallery: [ZEP_MEDIA_BY_ID["img-103"], ZEP_MEDIA_BY_ID["img-084"]],
    videos: [],
    relatedSlugs: ["project-01", "project-02"],
  },
  {
    id: "zep-proj-04",
    slug: "project-04",
    title: "Project 04 — Hillside Brick & RCC Frame Residence",
    category: "Structural Construction",
    location: "[CONFIRM WITH CLIENT]",
    year: "[CONFIRM WITH CLIENT]",
    status: "Ongoing",
    areaLabel: "[CONFIRM WITH CLIENT]",
    summary:
      "Active superstructure execution combining reinforced concrete framing, multi-level clay brickwork, and timber slab shuttering beside surrounding green hills.",
    image: {
      ...ZEP_MEDIA_BY_ID["img-065"],
      src: "/images/projects/project-04-pawar.jpg",
      fallbackSrc: "/images/projects/project-04-pawar.jpg",
      alt: "Modern RCC frame residence architectural view with stilt columns and louvered facade",
    },
    coverImage: {
      ...ZEP_MEDIA_BY_ID["img-065"],
      src: "/images/projects/project-04-pawar.jpg",
      fallbackSrc: "/images/projects/project-04-pawar.jpg",
      alt: "Modern RCC frame residence architectural view with stilt columns and louvered facade",
    },
    featured: false,
    isVerifiedCompanyProject: true,
    verifiedProgress: false,
    currentStage: "Superstructure brickwork & slab formwork",
    overview:
      "Currently under construction with reinforced structural columns, clay-brick infill walls, and upper slab shuttering staged ahead of plastering and facade completion.",
    specifications: {
      projectType: "Structural Construction",
      location: "[CONFIRM WITH CLIENT]",
    },
    executionApproach:
      "Systematic RCC column casting, plumbed brick masonry execution, and active formwork staging inspected for structural accuracy.",
    gallery: [ZEP_MEDIA_BY_ID["img-065"]],
    videos: [],
    relatedSlugs: ["project-01", "project-02"],
  },
];

export const MOCK_PROJECTS: readonly ProjectSummary[] = MOCK_PROJECT_DETAILS;

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return MOCK_PROJECT_DETAILS.find((project) => project.slug === slug);
}
