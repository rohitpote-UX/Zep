export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const SITE_ROUTES = {
  home: "/",
  about: "/about",
  projects: "/projects",
  services: "/services",
  gallery: "/gallery",
  videos: "/videos",
  blog: "/blog",
  contact: "/contact",
  careers: "/careers",
  privacyPolicy: "/privacy-policy",
  terms: "/terms",
} as const;

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: SITE_ROUTES.home },
  { label: "About", href: SITE_ROUTES.about },
  { label: "Projects", href: SITE_ROUTES.projects },
  { label: "Services", href: SITE_ROUTES.services },
  { label: "Gallery", href: SITE_ROUTES.gallery },
  { label: "Films & Reviews", href: SITE_ROUTES.videos },
  { label: "Blog", href: SITE_ROUTES.blog },
  { label: "Contact", href: SITE_ROUTES.contact },
] as const;

export const FOOTER_LEGAL_ITEMS: readonly NavItem[] = [
  { label: "Careers", href: SITE_ROUTES.careers },
  { label: "Privacy Policy", href: SITE_ROUTES.privacyPolicy },
  { label: "Terms & Conditions", href: SITE_ROUTES.terms },
] as const;

export const BREAKPOINTS = {
  mobileMax: 639,
  tabletMin: 640,
  tabletMax: 1023,
  desktopMin: 1024,
  desktopMax: 1439,
  largeDesktopMin: 1440,
} as const;

export const HEADER_SCROLL_THRESHOLD = 60;
export const PRELOADER_SESSION_KEY = "zep_preloader_seen_v1";
export const PRELOADER_MAX_DURATION_MS = 2600;
