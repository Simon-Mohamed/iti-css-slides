// Overflow / clipping scan for the print view.
// Usage: node scripts/overflow-scan.mjs [baseUrl]   (dev server must be running)
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv[2] ?? "http://127.0.0.1:5203";

const SCAN = () => {
  const out = [];
  document.querySelectorAll(".print-slide").forEach((slide, i) => {
    const sr = slide.getBoundingClientRect();
    const k = 1920 / sr.width;
    const issues = [];
    slide.querySelectorAll("*").forEach((e) => {
      if (e.closest("svg") || e.closest(".slide-chrome")) return;
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const cs = getComputedStyle(e);
      if (cs.opacity === "0" || cs.visibility === "hidden") return;
      const l = (r.left - sr.left) * k,
        rt = (r.right - sr.left) * k;
      const t = (r.top - sr.top) * k,
        b = (r.bottom - sr.top) * k;
      const hasText = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (hasText && (rt > 1920 - 40 || l < 40 || b > 1080 - 30 || t < 0))
        issues.push(
          `edge ${e.tagName} "${e.textContent.trim().slice(0, 30)}" l${Math.round(l)} r${Math.round(rt)} b${Math.round(b)}`,
        );
      if (
        cs.overflow !== "visible" &&
        e.clientWidth > 0 &&
        (e.scrollWidth > e.clientWidth + 4 || e.scrollHeight > e.clientHeight + 4)
      )
        issues.push(
          `clip ${e.tagName}.${String(e.className).slice(0, 30)} ${e.scrollWidth}x${e.scrollHeight} in ${e.clientWidth}x${e.clientHeight}`,
        );
    });
    if (issues.length) out.push([i + 1, issues.slice(0, 4)]);
  });
  return out;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto(`${base}/?print=1`, { waitUntil: "networkidle" });
await page.waitForSelector(".print-slide");
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);
const total = await page.locator(".print-slide").count();
const res = await page.evaluate(SCAN);
for (const [n, iss] of res) console.log(n, iss.join(" | "));
console.log(`frames: ${total}, with issues: ${res.length}`);
await browser.close();
process.exit(res.length ? 1 : 0);
