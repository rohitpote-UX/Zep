export type ProjectCategoryKey =
  | "residential"
  | "commercial"
  | "turnkey"
  | "renovation"
  | "structural";

export const PROJECT_CATEGORY_KEY_MAP: Record<string, ProjectCategoryKey> = {
  "Residential Construction": "residential",
  "Commercial Construction": "commercial",
  "Turnkey Projects": "turnkey",
  "Home Renovation": "renovation",
  "Structural Construction": "structural",
};

export type ProjectStatusKey = "completed" | "ongoing" | "upcoming";

export const PROJECT_STATUS_KEY_MAP: Record<string, ProjectStatusKey> = {
  Completed: "completed",
  Ongoing: "ongoing",
  Upcoming: "upcoming",
};

export type GalleryFilterKey =
  | "all"
  | "completed"
  | "ongoing"
  | "process"
  | "architecture"
  | "interior"
  | "video";

export const GALLERY_FILTER_KEY_MAP: Record<string, GalleryFilterKey> = {
  All: "all",
  "Completed projects": "completed",
  "Ongoing projects": "ongoing",
  "Construction process": "process",
  Architecture: "architecture",
  Interior: "interior",
  Video: "video",
};

export type ZepProjectKey =
  | "zep-proj-01"
  | "zep-proj-02"
  | "zep-proj-03"
  | "zep-proj-04";

export const ZEP_PROJECT_IDS = new Set<string>([
  "zep-proj-01",
  "zep-proj-02",
  "zep-proj-03",
  "zep-proj-04",
]);

export type ZepServiceKey =
  | "residential-construction"
  | "commercial-construction"
  | "turnkey-projects"
  | "home-renovation"
  | "structural-construction"
  | "construction-supervision-management"
  | "complete-construction-with-material";

export const ZEP_SERVICE_SLUGS = new Set<string>([
  "residential-construction",
  "commercial-construction",
  "turnkey-projects",
  "home-renovation",
  "structural-construction",
  "construction-supervision-management",
  "complete-construction-with-material",
]);

export type GalleryItemTitleKey =
  | "gal-zep-26"
  | "gal-zep-27"
  | "gal-zep-28"
  | "gal-zep-29"
  | "gal-zep-30"
  | "gal-zep-31"
  | "gal-zep-32"
  | "gal-zep-33"
  | "gal-zep-34"
  | "gal-zep-01"
  | "gal-zep-02"
  | "gal-zep-03"
  | "gal-zep-04"
  | "gal-zep-05"
  | "gal-zep-06"
  | "gal-zep-07"
  | "gal-zep-08"
  | "gal-zep-09"
  | "gal-zep-10"
  | "gal-zep-11"
  | "gal-zep-12"
  | "gal-zep-13"
  | "gal-zep-14"
  | "gal-zep-15"
  | "gal-zep-16"
  | "gal-zep-17"
  | "gal-zep-18"
  | "gal-zep-19"
  | "gal-zep-20"
  | "gal-zep-21"
  | "gal-zep-22"
  | "gal-zep-23"
  | "gal-zep-24"
  | "gal-zep-25"
  | "gal-01"
  | "gal-02"
  | "gal-03"
  | "gal-04"
  | "gal-05"
  | "gal-06"
  | "gal-07"
  | "gal-08";

export const GALLERY_TITLE_IDS = new Set<string>([
  "gal-zep-26",
  "gal-zep-27",
  "gal-zep-28",
  "gal-zep-29",
  "gal-zep-30",
  "gal-zep-31",
  "gal-zep-32",
  "gal-zep-33",
  "gal-zep-34",
  "gal-zep-01",
  "gal-zep-02",
  "gal-zep-03",
  "gal-zep-04",
  "gal-zep-05",
  "gal-zep-06",
  "gal-zep-07",
  "gal-zep-08",
  "gal-zep-09",
  "gal-zep-10",
  "gal-zep-11",
  "gal-zep-12",
  "gal-zep-13",
  "gal-zep-14",
  "gal-zep-15",
  "gal-zep-16",
  "gal-zep-17",
  "gal-zep-18",
  "gal-zep-19",
  "gal-zep-20",
  "gal-zep-21",
  "gal-zep-22",
  "gal-zep-23",
  "gal-zep-24",
  "gal-zep-25",
  "gal-01",
  "gal-02",
  "gal-03",
  "gal-04",
  "gal-05",
  "gal-06",
  "gal-07",
  "gal-08",
]);

export type LegacyGalleryIdKey =
  | "gal-01"
  | "gal-02"
  | "gal-03"
  | "gal-04"
  | "gal-05"
  | "gal-06"
  | "gal-07"
  | "gal-08";

export const LEGACY_GALLERY_IDS = new Set<string>([
  "gal-01",
  "gal-02",
  "gal-03",
  "gal-04",
  "gal-05",
  "gal-06",
  "gal-07",
  "gal-08",
]);

export type ZepAssetKey =
  | "img-008"
  | "img-014"
  | "img-018"
  | "img-019"
  | "img-020"
  | "img-021"
  | "img-026"
  | "img-027"
  | "img-029"
  | "img-034"
  | "img-037"
  | "img-045"
  | "img-061"
  | "img-065"
  | "img-072"
  | "img-073"
  | "img-080"
  | "img-083"
  | "img-084"
  | "img-086"
  | "img-103"
  | "img-108"
  | "img-109"
  | "img-111"
  | "img-112"
  | "img-063"
  | "img-059"
  | "img-074"
  | "img-033"
  | "img-035"
  | "img-025"
  | "img-036"
  | "img-085"
  | "img-093";

export const GALLERY_ASSET_BY_ID: Record<string, ZepAssetKey> = {
  "gal-zep-01": "img-084",
  "gal-zep-02": "img-034",
  "gal-zep-03": "img-083",
  "gal-zep-04": "img-072",
  "gal-zep-05": "img-019",
  "gal-zep-06": "img-108",
  "gal-zep-07": "img-103",
  "gal-zep-08": "img-111",
  "gal-zep-09": "img-109",
  "gal-zep-10": "img-037",
  "gal-zep-11": "img-065",
  "gal-zep-12": "img-080",
  "gal-zep-13": "img-112",
  "gal-zep-14": "img-029",
  "gal-zep-15": "img-027",
  "gal-zep-16": "img-026",
  "gal-zep-17": "img-045",
  "gal-zep-18": "img-061",
  "gal-zep-19": "img-008",
  "gal-zep-20": "img-014",
  "gal-zep-21": "img-018",
  "gal-zep-22": "img-020",
  "gal-zep-23": "img-021",
  "gal-zep-25": "img-086",
  "gal-zep-26": "img-063",
  "gal-zep-27": "img-059",
  "gal-zep-28": "img-074",
  "gal-zep-29": "img-033",
  "gal-zep-30": "img-035",
  "gal-zep-31": "img-025",
  "gal-zep-32": "img-036",
  "gal-zep-33": "img-085",
  "gal-zep-34": "img-093",
};

export const ASSET_KEY_BY_SRC: Record<string, ZepAssetKey> = {
  "/images/zep/services/supervision/supervision-masonry-alignment-vest-1280.webp": "img-008",
  "/images/zep/about/zep-site-layout-measurement-1280.webp": "img-014",
  "/images/zep/process/zep-supervision-vest-inspection-1280.webp": "img-018",
  "/images/zep/process/zep-site-team-walkthrough-1280.webp": "img-019",
  "/images/zep/projects/project-02/project-02-bungalow-concept-render-01-1280.webp": "img-020",
  "/images/zep/projects/project-02/project-02-bungalow-concept-render-02-1280.webp": "img-021",
  "/images/zep/projects/project-04/project-04-brick-coping-wall-1280.webp": "img-026",
  "/images/zep/process/brickwork-column-shuttering-progress-1280.webp": "img-027",
  "/images/zep/services/complete-with-material/complete-material-basalt-brick-masonry-1280.webp": "img-029",
  "/images/zep/projects/project-07/project-07-dusk-facade-upangle-960.webp": "img-034",
  "/images/zep/services/residential/residential-contemporary-dusk-exterior-1280.webp": "img-037",
  "/images/zep/services/structural/structural-plinth-beam-steel-899.webp": "img-045",
  "/images/zep/process/rcc-column-radial-hacking-780.webp": "img-061",
  "/images/zep/process/hillside-brickwork-slab-formwork-1280.webp": "img-065",
  "/images/zep/gallery/foundation-basalt-rubble-soling-1280.webp": "img-072",
  "/images/zep/projects/project-07/project-07-concept-render-elevation-1280.webp": "img-073",
  "/images/zep/gallery/sustainable-clay-pot-filler-slab-grid-960.webp": "img-080",
  "/images/zep/gallery/sustainable-clay-pot-filler-slab-clean-960.webp": "img-080",
  "/images/zep/projects/project-04/project-04-basalt-stone-shell-1280.webp": "img-083",
  "/images/zep/projects/project-03/project-03-balcony-bedroom-interior-1200.webp": "img-084",
  "/images/zep/gallery/architectural-concept-grey-bungalow-render-1280.webp": "img-086",
  "/images/zep/services/turnkey/turnkey-floating-staircase-interior-1200.webp": "img-103",
  "/images/zep/hero/zep-mobile-hero-stone-porch-dusk-768.webp": "img-108",
  "/images/zep/hero/zep-mobile-hero-stone-porch-clean-768.webp": "img-108",
  "/images/zep/projects/project-04/project-04-claypot-coffer-wall-960.webp": "img-109",
  "/images/zep/projects/project-04/project-04-claypot-coffer-wall-clean-787.webp": "img-109",
  "/images/zep/projects/project-04/project-04-claypot-coffer-ceiling-1280.webp": "img-111",
  "/images/zep/projects/project-04/project-04-claypot-conduit-slab-1200.webp": "img-112",
  "/images/zep/gallery/site/site-column-rebar-grid-panorama-1280.webp": "img-063",
  "/images/zep/gallery/site/site-footing-rebar-grid-wide-1280.webp": "img-059",
  "/images/zep/gallery/site/site-rcc-columns-plinth-formwork-1280.webp": "img-074",
  "/images/zep/gallery/site/site-brickwork-rcc-column-junction-1280.webp": "img-033",
  "/images/zep/gallery/site/site-brick-boundary-wall-1280.webp": "img-035",
  "/images/zep/gallery/site/site-basalt-stone-tree-planter-1280.webp": "img-025",
  "/images/zep/gallery/completed/project-07-dusk-elevation-vertical-960.webp": "img-036",
  "/images/zep/gallery/interiors/project-03-staircase-landing-window-1200.webp": "img-085",
  "/images/zep/gallery/interiors/project-03-finished-room-doorway-1280.webp": "img-093",
};

export const STRENGTH_KEY_BY_ID: Record<
  string,
  "strength01" | "strength02" | "strength03" | "strength04" | "strength05"
> = {
  "strength-01": "strength01",
  "strength-02": "strength02",
  "strength-03": "strength03",
  "strength-04": "strength04",
  "strength-05": "strength05",
};

export const PROCESS_KEY_BY_ID: Record<
  string,
  "approach01" | "approach02" | "approach03" | "approach04" | "approach05"
> = {
  "approach-01": "approach01",
  "approach-02": "approach02",
  "approach-03": "approach03",
  "approach-04": "approach04",
  "approach-05": "approach05",
};

export const VALUE_KEY_BY_ID: Record<
  string,
  "val01" | "val02" | "val03" | "val04"
> = {
  "val-01": "val01",
  "val-02": "val02",
  "val-03": "val03",
  "val-04": "val04",
};

export const CULTURE_KEY_BY_ID: Record<
  string,
  "cult01" | "cult02" | "cult03"
> = {
  "cult-01": "cult01",
  "cult-02": "cult02",
  "cult-03": "cult03",
};

export const METRIC_KEY_BY_ID: Record<
  string,
  "completed" | "years" | "clients" | "ongoing"
> = {
  "metric-completed": "completed",
  "metric-years": "years",
  "metric-clients": "clients",
  "metric-ongoing": "ongoing",
};

/**
 * Resolves localized title, caption, and category for a GalleryItem when matching
 * built-in catalog keys exist, falling back cleanly to live CMS strings otherwise.
 */
export function resolveGalleryItemCopy(
  item: {
    readonly id: string;
    readonly title: string;
    readonly caption: string;
    readonly category: string;
  },
  tGallery: {
    (key: `items.${GalleryItemTitleKey}.title`): string;
    (key: `items.${LegacyGalleryIdKey}.caption`): string;
    (key: `items.gal-zep-24.caption`): string;
    (key: `filters.${GalleryFilterKey}`): string;
  },
  tMedia: (key: `altByAssetId.${ZepAssetKey}`) => string
): { title: string; caption: string; category: string } {
  const title = GALLERY_TITLE_IDS.has(item.id)
    ? tGallery(`items.${item.id as GalleryItemTitleKey}.title`)
    : item.title;

  let caption = item.caption;
  if (item.id === "gal-zep-24") {
    caption = tGallery("items.gal-zep-24.caption");
  } else if (LEGACY_GALLERY_IDS.has(item.id)) {
    caption = tGallery(`items.${item.id as LegacyGalleryIdKey}.caption`);
  } else {
    const assetKey = GALLERY_ASSET_BY_ID[item.id];
    if (assetKey) {
      caption = tMedia(`altByAssetId.${assetKey}`);
    }
  }

  const catKey = GALLERY_FILTER_KEY_MAP[item.category];
  const category = catKey ? tGallery(`filters.${catKey}`) : item.category;

  return { title, caption, category };
}

