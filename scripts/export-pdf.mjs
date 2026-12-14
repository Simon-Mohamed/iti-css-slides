// Exports every frame (print view) as one 1920x1080 page per frame.
// Usage: node scripts/export-pdf.mjs [baseUrl] [outFile]   (dev server must be running)
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv[2] ?? "http://127.0.0.1:5203";
const out = process.argv[3] ?? "iti-css-course.pdf";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto(`${base}/?print=1`, { waitUntil: "networkidle" });
await page.waitForSelector(".print-slide");
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1000);
const frames = await page.locator(".print-slide").count();
await page.pdf({
  path: out,
  width: "1920px",
  height: "1080px",
  printBackground: true,
  preferCSSPageSize: true,
});
console.log(`wrote ${out} (${frames} frames rendered)`);
await browser.close();
