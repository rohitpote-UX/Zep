import type { Metadata } from "next";

/**
 * Joins conditional class names cleanly without external runtime dependencies.
 */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  const classes: string[] = [];
  for (const input of inputs) {
    if (typeof input === "string") {
      const trimmed = input.trim();
      if (trimmed.length > 0) {
        classes.push(trimmed);
      }
    }
  }
  return classes.join(" ");
}

/**
 * Checks whether a configured string is still an unresolved bracket placeholder token
 * (such as [ZEP_*], [CITY, MAHARASHTRA], [FULL_COMPANY_ADDRESS], [OFFICIAL_EMAIL], or [XX]+ ...).
 */
export function isPlaceholderValue(value: string | undefined | null): boolean {
  if (!value) {
    return true;
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return true;
  }
  return /^\[[^\]]+\]$/.test(trimmed) || /^\[XX\]/i.test(trimmed);
}

/**
 * Builds a valid tel: URI only when a real phone number has been configured.
 */
export function buildSafeTelHref(rawPhone: string | undefined): string | undefined {
  if (!rawPhone || isPlaceholderValue(rawPhone)) {
    return undefined;
  }
  const normalized = rawPhone.replace(/[^\d+]/g, "");
  return normalized.length >= 7 ? `tel:${normalized}` : undefined;
}

/**
 * Builds a valid mailto: URI only when a real email address has been configured.
 */
export function buildSafeMailtoHref(email: string | undefined): string | undefined {
  if (!email || isPlaceholderValue(email)) {
    return undefined;
  }
  const trimmed = email.trim();
  return trimmed.includes("@") ? `mailto:${trimmed}` : undefined;
}

/**
 * Builds a valid WhatsApp link only when a real WhatsApp number has been configured.
 */
export function buildSafeWhatsAppHref(
  whatsappNumber: string | undefined,
  prefillMessage?: string
): string | undefined {
  if (!whatsappNumber || isPlaceholderValue(whatsappNumber)) {
    return undefined;
  }
  const digitsOnly = whatsappNumber.replace(/\D/g, "");
  if (digitsOnly.length < 7) {
    return undefined;
  }
  const baseUrl = `https://wa.me/${digitsOnly}`;
  if (!prefillMessage) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(prefillMessage)}`;
}

/**
 * Checks whether a route path should be treated as active for a given nav href.
 */
export function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Consistent page metadata helper for ZEP Construction routes including
 * canonical URLs, Open Graph, Twitter cards, and robots directives.
 */
export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  robots?: string;
}): Metadata {
  const ogImage =
    options.image ||
    "/images/zep/services/residential/residential-contemporary-dusk-exterior-1280.webp";
  const hasBrandSuffix = options.title.includes("ZEP Construction");
  const fullTitle = hasBrandSuffix
    ? options.title
    : `${options.title} | ZEP Construction`;

  return {
    title: hasBrandSuffix ? { absolute: options.title } : options.title,
    description: options.description,
    alternates: {
      canonical: options.path,
    },
    robots: options.robots ?? "index, follow",
    openGraph: {
      title: fullTitle,
      description: options.description,
      url: options.path,
      type: "website",
      images: [{ url: ogImage, alt: options.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: options.description,
      images: [ogImage],
    },
  };
}
