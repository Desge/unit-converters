#!/usr/bin/env node

/**
 * Generate per-blog-article OG SVG images for UnitConvert
 * 
 * Design: Purple gradient (#8b5cf6 → #7c3aed), white foreground
 * Size: 1200×630 (standard OG image)
 * 
 * Usage: node scripts/generate-blog-og.mjs
 * Output: public/og/blog-{slug}.svg
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT, 'public', 'og');

// ──── Blog Articles (mirror of src/lib/blog-data.ts) ────

const BLOG_ARTICLES = [
  {
    slug: 'temperature-guide',
    title: 'The Complete Guide to Temperature Conversion: Celsius, Fahrenheit, Kelvin',
    icon: '🌡️',
  },
  {
    slug: 'length-units',
    title: 'Length Unit Conversion: How Far Apart Are Miles, Kilometers, and Nautical Miles?',
    icon: '📏',
  },
  {
    slug: 'kitchen-conversions',
    title: 'Kitchen & Baking Unit Conversions: Cups, Spoons, Grams, Milliliters Made Simple',
    icon: '🍳',
  },
  {
    slug: 'pressure-units',
    title: 'Engineers Must Know: MPa, Bar, PSI Pressure Unit Conversion Quick Reference',
    icon: '💨',
  },
  {
    slug: 'speed-units',
    title: 'Speed Unit Conversion: How to Convert Between km/h, mph, m/s, and Knots',
    icon: '🚀',
  },
  {
    slug: 'data-storage',
    title: 'Data Storage Units: The Complete Guide to KB, MB, GB, TB, PB Conversion',
    icon: '💾',
  },
  {
    slug: 'weight-mass',
    title: 'Weight & Mass Conversion: kg, lb, oz, g — Never Second-Guess Again',
    icon: '⚖️',
  },
  {
    slug: 'area-units',
    title: 'Area Unit Conversion: Hectares, Acres, Square Meters, Square Feet Explained',
    icon: '📐',
  },
  {
    slug: 'volume-units',
    title: 'Volume Unit Conversion: Liters, Gallons, Milliliters, Cubic Meters Explained',
    icon: '🧪',
  },
  {
    slug: 'currency-exchange',
    title: 'Currency Exchange Rate Basics and Common Misconceptions',
    icon: '💱',
  },
  {
    slug: 'metric-vs-imperial',
    title: 'Metric vs Imperial: The History and Future of Two Measurement Systems',
    icon: '📊',
  },
  {
    slug: 'time-units',
    title: 'Time Unit Conversion: The Precise Relationship Between Seconds, Minutes, Hours, Days, and Years',
    icon: '⏱️',
  },
  {
    slug: 'cooking-metric',
    title: 'Global Cooking Measurement Differences: US Cup System vs Metric Weighing',
    icon: '🥘',
  },
  {
    slug: 'construction-units',
    title: 'Construction Industry Unit Conversions: Feet, Inches, Millimeters, and Meters',
    icon: '🏗️',
  },
  {
    slug: 'fuel-consumption',
    title: 'Fuel Consumption Unit Conversion: How to Convert L/100km and MPG',
    icon: '⛽',
  },
];

const SITE = {
  name: 'UnitConvert',
  domain: 'unit.toolconv.com',
};

/**
 * Escape text for safe XML embedding
 */
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/—/g, '\u2014');
}

/**
 * Wrap long title text — split at a natural break point
 * Returns [line1, line2]
 */
function wrapTitle(title, maxChars = 42) {
  if (title.length <= maxChars) return [title, ''];
  
  // Try to split at colon first
  const colonIdx = title.indexOf(':');
  if (colonIdx > 0 && colonIdx <= maxChars) {
    const afterColon = title.slice(colonIdx + 1).trim();
    return [title.slice(0, colonIdx + 1), afterColon];
  }
  
  // Try to split at question mark
  const qIdx = title.indexOf('?');
  if (qIdx > 0 && qIdx <= maxChars) {
    return [title.slice(0, qIdx + 1), title.slice(qIdx + 1).trim()];
  }
  
  // Try to split at " — " or em dash
  const mdashIdx = title.indexOf('—');
  if (mdashIdx > 0 && mdashIdx <= maxChars) {
    return [title.slice(0, mdashIdx).trim(), '—' + title.slice(mdashIdx + 1).trim()];
  }
  
  // Fall back to splitting at last space before maxChars
  const breakIdx = title.lastIndexOf(' ', maxChars);
  if (breakIdx > 0) {
    return [title.slice(0, breakIdx), title.slice(breakIdx + 1)];
  }
  
  return [title, ''];
}

/**
 * Generate a 1200×630 OG image SVG for a blog article.
 * 
 * Design:
 * - Purple gradient background (#8b5cf6 → #7c3aed)
 * - White foreground text
 * - Site name "UnitConvert" in small text at top
 * - Article emoji/icon in a centered circle
 * - Article title (English) in two lines
 * - URL at bottom
 */
function generateBlogOGSVG(article) {
  const [titleLine1, titleLine2] = wrapTitle(article.title);
  const icon = article.icon;

  let svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8b5cf6"/>
      <stop offset="100%" style="stop-color:#7c3aed"/>
    </linearGradient>
    <linearGradient id="bgOverlay" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#a78bfa;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#6d28d9;stop-opacity:0.3"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" style="stop-color:#a78bfa;stop-opacity:0.15"/>
      <stop offset="100%" style="stop-color:#7c3aed;stop-opacity:0"/>
    </radialGradient>
    <!-- Subtle grid/dot pattern -->
    <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.5" fill="rgba(255,255,255,0.06)"/>
    </pattern>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#bgOverlay)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect width="1200" height="630" fill="url(#dots)"/>

  <!-- Top accent line -->
  <rect x="0" y="0" width="1200" height="5" fill="rgba(255,255,255,0.12)"/>

  <!-- Site name -->
  <text x="600" y="75" font-family="system-ui,-apple-system,sans-serif" font-size="20" font-weight="700" fill="rgba(255,255,255,0.7)" text-anchor="middle" letter-spacing="3">${esc(SITE.name.toUpperCase())}</text>

  <!-- Icon circle -->
  <g transform="translate(600, 200)">
    <circle cx="0" cy="0" r="55" fill="rgba(255,255,255,0.1)"/>
    <circle cx="0" cy="0" r="45" fill="rgba(255,255,255,0.15)"/>
    <text x="0" y="18" font-family="system-ui,-apple-system,sans-serif" font-size="48" text-anchor="middle" fill="white">${icon}</text>
  </g>

  <!-- Title (line 1) -->
  <text x="600" y="330" font-family="system-ui,-apple-system,sans-serif" font-size="44" font-weight="800" fill="white" text-anchor="middle" letter-spacing="-0.5">
    ${esc(titleLine1)}
  </text>`;

  // Add second line if present
  if (titleLine2) {
    svg += `
  <!-- Title (line 2) -->
  <text x="600" y="390" font-family="system-ui,-apple-system,sans-serif" font-size="36" font-weight="600" fill="rgba(255,255,255,0.9)" text-anchor="middle" letter-spacing="-0.3">
    ${esc(titleLine2)}
  </text>`;
  }

  svg += `
  <!-- URL -->
  <text x="600" y="540" font-family="system-ui,-apple-system,sans-serif" font-size="22" font-weight="500" fill="rgba(255,255,255,0.5)" text-anchor="middle" letter-spacing="1">
    ${SITE.domain}
  </text>

  <!-- Bottom decorative line -->
  <rect x="480" y="565" width="240" height="3" rx="1.5" fill="rgba(255,255,255,0.1)"/>
</svg>`;

  return svg;
}

// ──── Main ────

function main() {
  // Ensure output directory exists
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log(`Generating ${BLOG_ARTICLES.length} blog OG images...`);
  console.log(`Output: ${OUTPUT_DIR}`);
  console.log('');

  let generated = 0;

  for (const article of BLOG_ARTICLES) {
    const svg = generateBlogOGSVG(article);
    const filename = `blog-${article.slug}.svg`;
    fs.writeFileSync(path.join(OUTPUT_DIR, filename), svg, 'utf-8');
    generated++;
    console.log(`  ✓ ${filename} — "${article.title.slice(0, 50)}..."`);
  }

  console.log('');
  console.log(`✅ Done! Generated ${generated} blog OG images in ${OUTPUT_DIR}`);

  // Verify
  const files = fs.readdirSync(OUTPUT_DIR).filter(f => f.startsWith('blog-') && f.endsWith('.svg'));
  console.log(`   Total blog OG files: ${files.length}`);
}

main();
