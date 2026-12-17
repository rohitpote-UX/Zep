/**
 * Creates smaller WebP versions of the images the site uses, in
 * public/images/responsive/, and lists them in src/data/image-variants.json.
 * Run `npm run images` after adding or replacing a photo.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [480, 828, 1280, 1920];
const OUT_DIR = "public/images/responsive";
const MANIFEST = "src/data/image-variants.json";

const sources = new Set();
for (const entry of await fs.readdir("src", { recursive: true })) {
  if (!/\.jsx?$/.test(entry)) continue;
  const code = await fs.readFile(path.join("src", entry), "utf8");
  for (const [, src] of code.matchAll(
    /["'`](\/images\/[^"'`$]+\.(?:webp|jpe?g|png))["'`]/g,
  )) {
    sources.add(src);
  }
}

await fs.rm(OUT_DIR, { recursive: true, force: true });
const manifest = {};
for (const src of [...sources].sort()) {
  const input = path.join("public", src);
  try {
    await fs.access(input);
  } catch {
    console.warn(`Missing: ${src}`);
    continue;
  }
  // rotate() applies the camera orientation stored in the file.
  const { data, info } = await sharp(input)
    .rotate()
    .toBuffer({ resolveWithObject: true });
  const widths = WIDTHS.filter((width) => width < info.width * 0.9);
  if (widths.length === 0) continue;
  for (const width of widths) {
    const output = path.join(
      OUT_DIR,
      `${src.replace("/images/", "")}-${width}.webp`,
    );
    await fs.mkdir(path.dirname(output), { recursive: true });
    await sharp(data).resize({ width }).webp({ quality: 80 }).toFile(output);
  }
  manifest[src] = { width: info.width, widths };
}

await fs.writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(
  `Responsive versions written for ${Object.keys(manifest).length} images`,
);
