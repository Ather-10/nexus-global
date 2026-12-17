// scripts/optimize-images.mjs
import fs from "fs";
import path from "path";
import sharp from "sharp";

const TARGET_DIR = path.join(process.cwd(), "public", "images", "articles");
const MAX_WIDTH = 1200; // Ideal width for news lead images & OpenGraph
const WEBP_QUALITY = 80; // Good balance between visual clarity and small file size
const DELETE_ORIGINAL = false; // Set to true if you want to remove original JPG/PNG after converting

const SUPPORTED_EXTS = new Set([".jpg", ".jpeg", ".png", ".tiff", ".avif"]);

async function optimizeImages() {
  if (!fs.existsSync(TARGET_DIR)) {
    console.log(`Directory not found: ${TARGET_DIR}`);
    return;
  }

  const files = fs.readdirSync(TARGET_DIR);
  const targets = files.filter((file) =>
    SUPPORTED_EXTS.has(path.extname(file).toLowerCase())
  );

  if (targets.length === 0) {
    console.log("No JPG/PNG images found to convert in public/images/articles.");
    return;
  }

  console.log(`Found ${targets.length} image(s) to convert...\n`);

  for (const file of targets) {
    const inputPath = path.join(TARGET_DIR, file);
    const baseName = path.basename(file, path.extname(file));
    const outputPath = path.join(TARGET_DIR, `${baseName}.webp`);

    const originalSize = fs.statSync(inputPath).size;

    await sharp(inputPath)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY, effort: 4 })
      .toFile(outputPath);

    const newSize = fs.statSync(outputPath).size;
    const savedPct = (((originalSize - newSize) / originalSize) * 100).toFixed(1);

    console.log(
      `✓ ${file} -> ${baseName}.webp (${(originalSize / 1024).toFixed(0)} KB -> ${(newSize / 1024).toFixed(0)} KB, saved ${savedPct}%)`
    );

    if (DELETE_ORIGINAL) {
      fs.unlinkSync(inputPath);
    }
  }

  console.log("\nDone! Update your paths in src/data/articles.ts to .webp.");
}

optimizeImages().catch((err) => {
  console.error("Image optimization failed:", err);
  process.exit(1);
});
