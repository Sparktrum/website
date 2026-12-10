// Open Graph share-card template (1200×630). Used for the default /og-image.png and per-page /og/*.png.

import sharp from "sharp";

export const SPARK_PATH =
  "M20 2 L22.4 14.5 L28.6 5.4 L25.5 17.5 L37 9.2 L29.6 19.6 L40 20 L29.6 20.4 L37 30.8 L25.5 22.5 L28.6 34.6 L22.4 25.5 L20 38 L17.6 25.5 L11.4 34.6 L14.5 22.5 L3 30.8 L10.4 20.4 L0 20 L10.4 19.6 L3 9.2 L14.5 17.5 L11.4 5.4 L17.6 14.5 Z";

export const GRADIENT = `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0%" stop-color="#FFB429"/><stop offset="50%" stop-color="#F26B1F"/><stop offset="100%" stop-color="#E94B22"/>
</linearGradient>`;

const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function wrap(text, maxChars) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && (line + " " + word).length > maxChars) {
      lines.push(line);
      line = word;
    } else line = line ? line + " " + word : word;
  }
  if (line) lines.push(line);
  return lines;
}

// Pick the largest font size whose wrapped heading fits in at most 4 lines.
function fitHeading(text) {
  for (const [size, chars] of [[84, 23], [72, 27], [62, 32], [54, 37]]) {
    const lines = wrap(text, chars);
    if (lines.length <= (size >= 72 ? 3 : 4)) return { size, lines };
  }
  const lines = wrap(text, 37).slice(0, 4);
  lines[3] = lines[3].replace(/\s*\S*$/, "…");
  return { size: 54, lines };
}

/**
 * @param {{ eyebrow?: string, heading?: string, accentWord?: string }} opts
 *   heading defaults to the home tagline (with "drains" highlighted).
 */
export function ogSvg({ eyebrow = "AI automation agency · Atlanta, GA", heading } = {}) {
  let headingSvg;
  if (!heading) {
    headingSvg = `<text font-family="Georgia, 'Times New Roman', serif" font-size="92" fill="#0B1A2E" letter-spacing="-2">
    <tspan x="76" y="318">Automate the work</tspan>
    <tspan x="76" y="420">that <tspan fill="#F26B1F" font-style="italic">drains</tspan> your team.</tspan>
  </text>`;
  } else {
    const { size, lines } = fitHeading(heading);
    const lh = Math.round(size * 1.1);
    const top = 250 + size * 0.75;
    headingSvg = `<text font-family="Georgia, 'Times New Roman', serif" font-size="${size}" fill="#0B1A2E" letter-spacing="-1.5">
    ${lines.map((l, i) => `<tspan x="76" y="${Math.round(top + i * lh)}">${xml(l)}</tspan>`).join("\n    ")}
  </text>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    ${GRADIENT}
    <radialGradient id="glow1" cx="88%" cy="0%" r="70%">
      <stop offset="0%" stop-color="#FFE3CC"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0%" cy="100%" r="60%">
      <stop offset="0%" stop-color="#FFE9B8" stop-opacity=".8"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#FFFFFF"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>

  <g transform="translate(80 72) scale(1.2)">
    <path d="${SPARK_PATH}" fill="url(#g)"/><circle cx="20" cy="20" r="3" fill="#FFFFFF"/>
  </g>
  <text x="142" y="108" font-family="Georgia, 'Times New Roman', serif" font-size="40" fill="#0B1A2E">sparktrum</text>

  <text x="80" y="200" font-family="Consolas, 'Courier New', monospace" font-size="20" letter-spacing="3" fill="#5B6B80">${xml(eyebrow.toUpperCase())}</text>

  ${headingSvg}

  <rect x="80" y="520" width="1040" height="1" fill="#E3E7EC"/>
  <text x="80" y="570" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="#3A4A60">AI agents for customer service, finance &amp; ops · Custom software</text>
  <text x="1120" y="570" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" fill="#F26B1F">sparktrum.com</text>
</svg>`;
}

export const renderOgPng = (opts) => sharp(Buffer.from(ogSvg(opts))).png({ compressionLevel: 9 }).toBuffer();
