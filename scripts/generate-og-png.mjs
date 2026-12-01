#!/usr/bin/env node

/**
 * Generate PNG versions of all OG images from SVG sources.
 * 
 * Social platforms (Facebook, Twitter, LinkedIn) do not support SVG as og:image,
 * so we convert all SVGs to 1200×630 PNG files using sharp.
 * 
 * On macOS, Pango crashes when processing SVG emoji characters, so we strip
 * emoji characters before passing to sharp.
 * 
 * Usage: node scripts/generate-og-png.mjs
 * Input:  public/og/*.svg
 * Output: public/og/*.png (same filenames, .png extension)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OG_DIR = path.join(ROOT, 'public', 'og');

/**
 * Strip emoji characters from SVG content.
 * On macOS, Pango crashes when trying to render emoji via librsvg/sharp.
 * The emoji in our OG images are decorative icons (📏, ⚖️, etc.) — removing them
 * still leaves the text content intact for social sharing previews.
 */
function stripEmoji(svgContent) {
  // Match common emoji ranges and variation selectors
  return svgContent.replace(
    /[\u{1F000}-\u{1FFFF}]|[\u{2600}-\u{27BF}]|[\u{FE00}-\u{FE0F}]|[\u{200D}]|[\u{2702}-\u{27B0}]|[\u{24C2}-\u{1F251}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]|[\u{1F300}-\u{1F5FF}]|[\u{1F900}-\u{1F9FF}]|[\u{2934}-\u{2935}]|[\u{25AA}-\u{25AB}]|[\u{2B05}-\u{2B55}]|[\u{3030}]|[\u{303D}]|[\u{3297}]|[\u{3299}]|[\u{231A}-\u{231B}]|[\u{23E9}-\u{23F3}]|[\u{23F8}-\u{23FA}]/gu,
    ''
  );
}

async function main() {
  // Ensure output directory exists
  if (!fs.existsSync(OG_DIR)) {
    console.error(`OG directory not found: ${OG_DIR}`);
    process.exit(1);
  }

  // Read all SVG files
  const files = fs.readdirSync(OG_DIR).filter(f => f.endsWith('.svg'));
  console.log(`Found ${files.length} SVG files in ${OG_DIR}`);

  let converted = 0;
  let skipped = 0;
  let failed = 0;

  for (const file of files) {
    const svgPath = path.join(OG_DIR, file);
    const pngFile = file.replace(/\.svg$/i, '.png');
    const pngPath = path.join(OG_DIR, pngFile);

    // Skip if PNG already exists and is newer than SVG
    if (fs.existsSync(pngPath)) {
      const svgMtime = fs.statSync(svgPath).mtimeMs;
      const pngMtime = fs.statSync(pngPath).mtimeMs;
      if (pngMtime >= svgMtime) {
        skipped++;
        continue;
      }
    }

    try {
      let svgContent = fs.readFileSync(svgPath, 'utf-8');

      // Validate SVG has proper closing tag
      if (!svgContent.includes('</svg>')) {
        console.warn(`  WARNING: ${file} has no closing </svg> tag, will fail`);
        failed++;
        continue;
      }

      // Strip emoji to avoid Pango crash on macOS
      svgContent = stripEmoji(svgContent);

      await sharp(Buffer.from(svgContent, 'utf-8'))
        .resize(1200, 630, {
          fit: 'fill',
          withoutEnlargement: false,
        })
        .png()
        .toFile(pngPath);

      converted++;
      if (converted % 50 === 0) {
        console.log(`  Converted ${converted}/${files.length}...`);
      }
    } catch (err) {
      console.error(`  ERROR converting ${file}: ${err.message}`);
      failed++;
    }
  }

  console.log(`\n✅ Done! ${converted} converted, ${skipped} skipped (up-to-date), ${failed} failed`);
  
  // Verify
  const pngFiles = fs.readdirSync(OG_DIR).filter(f => f.endsWith('.png'));
  console.log(`Total PNG files: ${pngFiles.length}`);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
