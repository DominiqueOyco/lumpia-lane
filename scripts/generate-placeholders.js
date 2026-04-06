/**
 * Generates simple colored PNG placeholder images for Lumpia Lane menu items.
 * Run: node scripts/generate-placeholders.js
 * Uses only Node.js built-ins (zlib, fs, path, url) — no npm packages required.
 */

import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { deflateSync } from 'zlib';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, '..', 'public', 'images');
mkdirSync(OUT_DIR, { recursive: true });

// ── CRC-32 table ─────────────────────────────────────────────────────────────
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c;
  }
  return t;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (const b of buf) crc = CRC_TABLE[(crc ^ b) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBytes, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBytes, data, crcBuf]);
}

function makePNG(width, height, r, g, b) {
  // PNG signature
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR: width, height, bit depth 8, color type 2 (RGB)
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  // compression, filter, interlace = 0

  // Build raw scanlines: 1 filter byte (0) + R,G,B per pixel
  const rowBytes = 1 + width * 3;
  const raw = Buffer.alloc(rowBytes * height);
  for (let y = 0; y < height; y++) {
    const base = y * rowBytes;
    raw[base] = 0; // filter: None
    for (let x = 0; x < width; x++) {
      raw[base + 1 + x * 3] = r;
      raw[base + 1 + x * 3 + 1] = g;
      raw[base + 1 + x * 3 + 2] = b;
    }
  }

  // Compress with Node's built-in zlib (zlib-wrapped deflate)
  const compressed = deflateSync(raw, { level: 6 });

  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

// ── Image definitions ─────────────────────────────────────────────────────────
const images = [
  { file: 'chicken-egg-rolls.png',    r: 255, g: 220, b: 140 },
  { file: 'pork-egg-rolls.png',       r: 240, g: 170, b: 120 },
  { file: 'beef-egg-rolls.png',       r: 200, g: 120, b: 80  },
  { file: 'vegetarian-egg-rolls.png', r: 160, g: 210, b: 130 },
];

for (const img of images) {
  const png = makePNG(200, 200, img.r, img.g, img.b);
  writeFileSync(join(OUT_DIR, img.file), png);
  console.log(`✓ Created ${img.file}`);
}

console.log('\nAll placeholder images created in public/images/');
