/**
 * Capture deterministic 1200×750 hero screenshots of every project URL and
 * save them as optimised WebP into `public/projects/`.
 *
 * Why this script lives in the repo (rather than using a 3rd-party service):
 *   - No watermark, no cold-start latency, no privacy concerns.
 *   - Re-runnable any time a project's design changes — `npm run shots`.
 *   - Output is committed alongside code, so production builds don't need
 *     network access at deploy time.
 *
 * Usage (manual, not part of `next build`):
 *   node scripts/capture-project-screenshots.mjs
 *
 * Dependencies: playwright (chromium), sharp.
 */

import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = join(__dirname, "..");
const OUT_DIR = join(PROJECT_ROOT, "public", "projects");

// Single source of truth for slug ↔ URL. Card data in Projects.tsx must
// reference the same slug — keep these in sync if you add/remove projects.
const PROJECTS = [
  { slug: "codex",   url: "https://physical-humanoid-robots-book.vercel.app/" },
  { slug: "stride",  url: "https://marketplace-hackathon-3-one.vercel.app/" },
  { slug: "voltage", url: "https://fuell-cell-stimulation.vercel.app/" },
  { slug: "meyuza",  url: "https://meyuzasdesign.com/" },
  { slug: "forge",   url: "https://construction-material-cost-agent.vercel.app/" },
];

// Capture at 2× retina, then downscale during WebP encode — the result is
// sharper than capturing at the final 1200×750 outright.
const VIEWPORT = { width: 1440, height: 900 };
const FINAL = { width: 1200, height: 750 };

async function capture(page, { slug, url }) {
  console.log(`→ ${slug}  ${url}`);
  await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 }).catch(
    async (err) => {
      // Some Vercel sites never reach "networkidle" because of analytics
      // pings. Fall back to a softer wait so we don't hang the whole script.
      console.warn(`   networkidle missed, falling back to load: ${err.message}`);
      await page.goto(url, { waitUntil: "load", timeout: 45_000 });
    }
  );
  // Give hydration + above-the-fold animations a beat to settle.
  await page.waitForTimeout(2000);

  // Hide cookie banners / chat widgets if any common ones are present —
  // they badly clutter hero shots.
  await page.evaluate(() => {
    const SEL = [
      "[id*='cookie' i]",
      "[class*='cookie' i]",
      "[id*='consent' i]",
      "iframe[title*='chat' i]",
      "iframe[src*='intercom']",
      "iframe[src*='hotjar']",
    ];
    document.querySelectorAll(SEL.join(",")).forEach((el) => el.remove());
  });

  const buf = await page.screenshot({
    type: "png",
    clip: { x: 0, y: 0, ...VIEWPORT },
  });

  const outPath = join(OUT_DIR, `${slug}.webp`);
  await sharp(buf)
    .resize(FINAL.width, FINAL.height, { fit: "cover", position: "top" })
    .webp({ quality: 82, effort: 5 })
    .toFile(outPath);

  console.log(`   ✓ ${outPath}`);
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
    // Modern UA so sites don't downgrade to a "old browser" experience.
    userAgent:
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36",
  });
  const page = await ctx.newPage();

  // Fail loudly per-project, but don't kill the whole batch on one bad URL.
  for (const project of PROJECTS) {
    try {
      await capture(page, project);
    } catch (err) {
      console.error(`   ✗ ${project.slug} failed:`, err.message);
    }
  }

  await browser.close();
  console.log("\nDone. Commit `public/projects/*.webp` and re-run `next build`.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
