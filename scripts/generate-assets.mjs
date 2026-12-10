// Generates favicons, app icons and the Open Graph share image into public/.
// Run with `npm run assets` after changing the brand mark or share-image copy; outputs are committed.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");

import { SPARK_PATH, GRADIENT, renderOgPng } from "./og.mjs";

// Square icon: spark centred on a background, with `inset` padding (fraction of size).
const iconSvg = (size, { bg = "#FFFFFF", inset = 0.12, radius = 0 } = {}) => {
  const pad = size * inset;
  const scale = (size - pad * 2) / 40;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>${GRADIENT}</defs>
  <rect width="${size}" height="${size}" rx="${radius}" fill="${bg}"/>
  <g transform="translate(${pad} ${pad}) scale(${scale})">
    <path d="${SPARK_PATH}" fill="url(#g)"/><circle cx="20" cy="20" r="3" fill="${bg}"/>
  </g>
</svg>`;
};

const png = (svg) => sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

// ICO container holding PNG-encoded images (supported by all modern browsers).
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const write = (name, buf) => {
  fs.writeFileSync(path.join(pub, name), buf);
  console.log(`  public/${name}  (${buf.length.toLocaleString("en-US")} bytes)`);
};

console.log("Generating assets:");
const ico16 = await png(iconSvg(16, { inset: 0.02 }));
const ico32 = await png(iconSvg(32, { inset: 0.04 }));
const ico48 = await png(iconSvg(48, { inset: 0.06 }));
write("favicon.ico", buildIco([{ size: 16, data: ico16 }, { size: 32, data: ico32 }, { size: 48, data: ico48 }]));
write("apple-touch-icon.png", await png(iconSvg(180, { inset: 0.16 })));
write("icon-192.png", await png(iconSvg(192, { inset: 0.12 })));
write("icon-512.png", await png(iconSvg(512, { inset: 0.12 })));
write("icon-512-maskable.png", await png(iconSvg(512, { inset: 0.24 })));
write("og-image.png", await renderOgPng());

// Case-study screenshots: assets/work/*.{png,jpg,jpeg} → public/work/*.webp (max 1600px wide)
const srcDir = path.join(root, "assets", "work");
if (fs.existsSync(srcDir)) {
  fs.mkdirSync(path.join(pub, "work"), { recursive: true });
  for (const f of fs.readdirSync(srcDir).filter((f) => /\.(png|jpe?g)$/i.test(f))) {
    const out = path.join(pub, "work", f.replace(/\.(png|jpe?g)$/i, ".webp"));
    const info = await sharp(path.join(srcDir, f)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
    console.log(`  public/work/${path.basename(out)}  ${info.width}×${info.height}  (${info.size.toLocaleString("en-US")} bytes)`);
  }
}
