export const LOCALES = ["mr", "en"];
export const DEFAULT_LOCALE = "mr";
export const TIME_ZONE = "Asia/Kolkata";

const messageLoaders = {
  en: () => import("../../messages/en.json"),
  mr: () => import("../../messages/mr.json"),
};

export async function loadMessages(locale) {
  return (await messageLoaders[locale]()).default;
}

/** Marathi is the default at "/"; English lives at "/en". */
export function getLocaleFromPath(pathname) {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "mr";
}

export function getBasename(locale) {
  return locale === "en" ? "/en" : "/";
}
