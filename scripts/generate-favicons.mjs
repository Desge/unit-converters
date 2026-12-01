/**
 * Generate favicon series from SVG design.
 * Brand color: #7c3aed (purple), white "UC" text.
 * Outputs to public/:
 *   favicon.ico (32x32 ICO)
 *   favicon-16x16.png (16x16 PNG)
 *   favicon-32x32.png (32x32 PNG)
 *   apple-touch-icon.png (180x180 PNG)
 *   favicon-192x192.png (192x192 PNG)
 */

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

// Ensure public directory exists
if (!fs.existsSync(PUBLIC_DIR)) {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
}

// SVG template for the favicon
function createFaviconSVG(size) {
  const fontSize = Math.round(size * 0.55);
  const borderRadius = Math.round(size * 0.18);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8b5cf6"/>
      <stop offset="100%" style="stop-color:#7c3aed"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="1" stdDeviation="${Math.round(size * 0.04)}" flood-color="#5b21b6" flood-opacity="0.4"/>
    </filter>
  </defs>
  <rect width="${size}" height="${size}" rx="${borderRadius}" ry="${borderRadius}" fill="url(#bg)"/>
  <text x="50%" y="52%" dominant-baseline="central" text-anchor="middle"
        font-family="system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
        font-weight="700" font-size="${fontSize}" fill="#ffffff" filter="url(#shadow)">
    UC
  </text>
</svg>`;
}

async function generatePNG(svgContent, outputPath, size) {
  const buffer = await sharp(Buffer.from(svgContent))
    .resize(size, size)
    .png()
    .toBuffer();
  fs.writeFileSync(outputPath, buffer);
  console.log(`  ✓ ${path.basename(outputPath)} (${size}x${size}, ${(buffer.length / 1024).toFixed(1)} KB)`);
  return buffer;
}

/**
 * Create ICO file from a single PNG buffer.
 * ICO format: 6-byte header + 16-byte directory entry + PNG data.
 */
function createICO(pngBuffer) {
  // ICO header
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);  // reserved
  header.writeUInt16LE(1, 2);  // ICO type (1 = icon)
  header.writeUInt16LE(1, 4);  // count (1 image)

  // Read PNG dimensions from the PNG header (IHDR chunk)
  // PNG: 8-byte signature, then IHDR chunk: 4-byte length (big-endian), 4-byte "IHDR", 4-byte width (big-endian), 4-byte height (big-endian)
  const width = pngBuffer.readUInt32BE(16);
  const height = pngBuffer.readUInt32BE(20);

  const bpp = 32; // PNG is 32-bit RGBA

  // Directory entry (16 bytes)
  const entry = Buffer.alloc(16);
  entry.writeUInt8(width === 256 ? 0 : width, 0);   // width (0 = 256)
  entry.writeUInt8(height === 256 ? 0 : height, 1);  // height (0 = 256)
  entry.writeUInt8(0, 2);  // colors (0 = no palette)
  entry.writeUInt8(0, 3);  // reserved
  entry.writeUInt16LE(1, 4);  // color planes
  entry.writeUInt16LE(bpp, 6); // bits per pixel
  entry.writeUInt32LE(pngBuffer.length, 8);  // image size
  entry.writeUInt32LE(22, 12);  // offset (header 6 + entry 16 = 22)

  return Buffer.concat([header, entry, pngBuffer]);
}

console.log('🎯 Generating favicon series...\n');

// 1. Generate 16x16 PNG
console.log('1️⃣  favicon-16x16.png');
const svg16 = createFaviconSVG(16);
const png16 = await generatePNG(svg16, path.join(PUBLIC_DIR, 'favicon-16x16.png'), 16);

// 2. Generate 32x32 PNG
console.log('2️⃣  favicon-32x32.png');
const svg32 = createFaviconSVG(32);
const png32 = await generatePNG(svg32, path.join(PUBLIC_DIR, 'favicon-32x32.png'), 32);

// 3. Generate 180x180 PNG (apple-touch-icon)
console.log('3️⃣  apple-touch-icon.png');
const svg180 = createFaviconSVG(180);
const png180 = await generatePNG(svg180, path.join(PUBLIC_DIR, 'apple-touch-icon.png'), 180);

// 4. Generate 192x192 PNG
console.log('4️⃣  favicon-192x192.png');
const svg192 = createFaviconSVG(192);
const png192 = await generatePNG(svg192, path.join(PUBLIC_DIR, 'favicon-192x192.png'), 192);

// 5. Generate favicon.ico (ICO wrapping 32x32 PNG)
console.log('5️⃣  favicon.ico');
const icoBuffer = createICO(png32);
fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.ico'), icoBuffer);
console.log(`  ✓ favicon.ico (32x32 ICO, ${(icoBuffer.length / 1024).toFixed(1)} KB)`);

console.log('\n✅ All favicon files generated successfully!');
