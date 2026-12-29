// Builds the hero images from a transparent cut-out of the portrait.
// Usage: node scripts/build-images.mjs <cutout.png>
// portrait.webp      the cut-out itself
// portrait-code.webp the same silhouette, drawn with characters of this site's own source
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const cutout = process.argv[2];
if (!cutout) throw new Error("Pass the path of a transparent cut-out PNG");

const trimmed = await sharp(cutout).trim().toBuffer({ resolveWithObject: true });
const { width, height } = trimmed.info;
await sharp(trimmed.data).webp({ quality: 88, alphaQuality: 95 }).toFile("public/portrait.webp");

const COLS = 104;
const cellW = width / COLS;
const cellH = cellW * 1.5;
const rows = Math.floor(height / cellH);
const { data } = await sharp(trimmed.data)
  .resize(COLS, rows, { fit: "fill" })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const source = (await readFile("lib/content.ts", "utf8")).replace(/[^\x21-\x7e]+/g, "");
const escape = (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c] ?? c;

const SCALE = 1.6;
let glyphs = "";
let n = 0;
for (let y = 0; y < rows; y++) {
  for (let x = 0; x < COLS; x++) {
    const i = (y * COLS + x) * 4;
    if (data[i + 3] < 110) continue;
    const luma = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    // Ink on paper: the darker the photo, the darker the character.
    const dark = 1 - Math.pow(luma, 0.8);
    const fill = dark > 0.75 ? "#14171b" : dark > 0.4 ? "#1f3a5f" : "#7d8792";
    glyphs += `<text x="${(x * cellW).toFixed(1)}" y="${((y + 0.8) * cellH).toFixed(1)}" fill="${fill}" fill-opacity="${(0.5 + dark * 0.5).toFixed(2)}">${escape(source[n++ % source.length])}</text>`;
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width * SCALE}" height="${height * SCALE}" viewBox="0 0 ${width} ${height}" font-family="Menlo, monospace" font-weight="700" font-size="${(cellH * 0.92).toFixed(1)}">${glyphs}</svg>`;
await sharp(Buffer.from(svg)).webp({ quality: 55 }).toFile("public/portrait-code.webp");
console.log({ width, height, rows, glyphs: n });
