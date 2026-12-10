// Generates favicons, app icons and the Open Graph share image into public/.
// Run with `npm run assets` after changing the brand mark or share-image copy; outputs are committed.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");

import { renderOgPng } from "./og.mjs";

// Square icon: the lightning-bolt mark cut from public/logo.png (left 135px of the 577×216 logo),
// centred with `inset` padding (fraction of size) on `bg`.
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };
const bolt = await sharp(path.join(pub, "logo.png")).extract({ left: 0, top: 0, width: 135, height: 216 }).png().toBuffer();
const icon = async (size, { inset = 0.1, bg = "#FFFFFF" } = {}) => {
  const inner = Math.round(size * (1 - inset * 2));
  const mark = await sharp(bolt).resize(inner, inner, { fit: "contain", background: TRANSPARENT }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: mark, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toBuffer();
};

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
const ico16 = await icon(16, { inset: 0.02, bg: TRANSPARENT });
const ico32 = await icon(32, { inset: 0.02, bg: TRANSPARENT });
const ico48 = await icon(48, { inset: 0.02, bg: TRANSPARENT });
write("favicon.ico", buildIco([{ size: 16, data: ico16 }, { size: 32, data: ico32 }, { size: 48, data: ico48 }]));
write("apple-touch-icon.png", await icon(180, { inset: 0.12 }));
write("icon-192.png", await icon(192));
write("icon-512.png", await icon(512));
write("icon-512-maskable.png", await icon(512, { inset: 0.22 }));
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
