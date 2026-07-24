// One-time helper: compress the supplied flavour renders into web-sized WebP.
// Source images live outside the repo; run `npm run images` after dropping
// originals into scripts/originals/.
import sharp from "sharp";
import { mkdirSync, existsSync } from "node:fs";
import path from "node:path";

const SOURCES = [
  { in: "blueberry", out: "blueberry" },
  { in: "double-dark-chocolate", out: "double-dark-chocolate" },
  { in: "vanilla", out: "vanilla" },
  { in: "cookies-and-cream", out: "cookies-and-cream" },
];

const srcDir = process.argv[2] ?? "scripts/originals";
const outDir = "public/shakes";
mkdirSync(outDir, { recursive: true });

for (const { in: name, out } of SOURCES) {
  const candidates = [`${name}.png`, `${name}.jpeg`, `${name}.jpg`].map((f) =>
    path.join(srcDir, f),
  );
  const src = candidates.find(existsSync);
  if (!src) {
    console.warn(`skip ${name}: no source found in ${srcDir}`);
    continue;
  }
  const dest = path.join(outDir, `${out}.webp`);
  await sharp(src)
    .resize({ width: 900, height: 900, fit: "cover", position: "attention" })
    .webp({ quality: 78 })
    .toFile(dest);
  console.log(`wrote ${dest}`);
}
