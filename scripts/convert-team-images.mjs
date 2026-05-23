// One-off script: convert public/Team/ raw images to optimized WebP.
// Run with: node scripts/convert-team-images.mjs
import sharp from "sharp";
import { readdirSync, statSync } from "node:fs";
import { join, parse } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEAM_DIR = resolve(__dirname, "../public/Team");

const files = readdirSync(TEAM_DIR).filter((f) =>
  /\.(png|jpe?g|jfif)$/i.test(f)
);

console.log(`Found ${files.length} source images in ${TEAM_DIR}\n`);

for (const file of files) {
  const src = join(TEAM_DIR, file);
  const { name } = parse(file);
  const dest = join(TEAM_DIR, `${name}.webp`);

  const srcStat = statSync(src);
  const meta = await sharp(src).metadata();

  // Cap to 800px on the longer side (team avatars don't need bigger)
  // and use quality 82 — visually lossless for portraits.
  await sharp(src)
    .resize({
      width: 800,
      height: 800,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82, effort: 5 })
    .toFile(dest);

  const destStat = statSync(dest);
  const srcKB = (srcStat.size / 1024).toFixed(1);
  const destKB = (destStat.size / 1024).toFixed(1);
  const saved = (
    (1 - destStat.size / srcStat.size) *
    100
  ).toFixed(1);

  console.log(
    `${file.padEnd(20)} ${meta.width}x${meta.height}  ${srcKB} KB → ${destKB} KB  (-${saved}%)`
  );
}

console.log("\n✅ Done");
