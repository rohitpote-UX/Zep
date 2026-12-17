/**
 * Joins conditional class names cleanly without external runtime dependencies.
 */
export function cn(...inputs) {
  const classes = [];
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
export function isPlaceholderValue(value) {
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
export function buildSafeTelHref(rawPhone) {
  if (!rawPhone || isPlaceholderValue(rawPhone)) {
    return undefined;
  }
  const normalized = rawPhone.replace(/[^\d+]/g, "");
  return normalized.length >= 7 ? `tel:${normalized}` : undefined;
}

/**
 * Builds a valid mailto: URI only when a real email address has been configured.
 */
export function buildSafeMailtoHref(email) {
  if (!email || isPlaceholderValue(email)) {
    return undefined;
  }
  const trimmed = email.trim();
  return trimmed.includes("@") ? `mailto:${trimmed}` : undefined;
}

/**
 * Builds a valid WhatsApp link only when a real WhatsApp number has been configured.
 */
export function buildSafeWhatsAppHref(whatsappNumber, prefillMessage) {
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
export function isRouteActive(pathname, href) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
