import variants from "@/data/image-variants.json";

/**
 * srcset for an image in public/images, or undefined when it has no smaller
 * versions. The list is produced by `npm run images`.
 */
export function getSrcSet(src) {
  const entry = variants[src];
  if (!entry) return undefined;
  const base = src.replace(/^\/images\//, "/images/responsive/");
  return [
    ...entry.widths.map((w) => `${encodeURI(`${base}-${w}.webp`)} ${w}w`),
    `${encodeURI(src)} ${entry.width}w`,
  ].join(", ");
}
