// Visual QA capture: node tests/qa/capture.mjs <desktop|mobile> [baseUrl]
// Saves screenshots to docs/screenshots/<profile>-*.png and prints console errors + overflow checks.
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const profile = process.argv[2] ?? "desktop";
const base = process.argv[3] ?? "http://127.0.0.1:3000";
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  tablet: { width: 768, height: 1024 },
  small: { width: 320, height: 640, isMobile: true, hasTouch: true },
};
const vp = viewports[profile];
mkdirSync("docs/screenshots", { recursive: true });

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, hasTouch: vp.hasTouch, deviceScaleFactor: vp.deviceScaleFactor ?? 1 });
await ctx.addInitScript(() => {
  Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 8 });
  Object.defineProperty(navigator, "deviceMemory", { get: () => 8 });
});
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(`${m.type()}: ${m.text()}`));
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

const shot = (name) => page.screenshot({ path: `docs/screenshots/${profile}-${name}.png` });
await page.goto(base, { waitUntil: "domcontentloaded" });
for (const [t, n] of [[350, "intro-1"], [850, "intro-2"], [1300, "intro-3"]]) {
  await page.waitForTimeout(t - (n === "intro-1" ? 0 : n === "intro-2" ? 350 : 850));
  await shot(n);
}
await page.waitForTimeout(2600);
await shot("hero");

const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
console.log("overflow", overflow);

const go = async (sel, offsetFrac = 0, name, wait = 1400) => {
  await page.evaluate(([s, f]) => {
    const el = document.querySelector(s);
    if (!el) return;
    const r = el.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top + f * r.height - 72, behavior: "instant" });
  }, [sel, offsetFrac]);
  await page.waitForTimeout(wait);
  await shot(name);
};
await go("#philosophy", 0.05, "philosophy");
await go("#platform", 0.02, "platform-1");
if (profile === "desktop") {
  await go("#platform > div", 0.5, "platform-3");
}
await go("#experiences", 0.0, "experiences-head");
if (profile === "desktop") {
  await go("#experiences > div:nth-of-type(2)", 0.0, "exp-1", 3500);
  await go("#experiences > div:nth-of-type(2)", 0.45, "exp-3", 2500);
  await go("#experiences > div:nth-of-type(2)", 0.65, "exp-4", 2500);
  await go("#experiences > div:nth-of-type(2)", 0.9, "exp-5", 2500);
} else {
  await go("#experiences > div:nth-of-type(2)", 0.0, "exp-1");
}
await go("#technology", 0.25, "tech", 1800);
await go("#why", 0.0, "why");
await go("#process", 0.12, "process", 1600);
await go("#process", 0.6, "process-2", 1600);
await go("#vision", 0.0, "vision");
await go("#faq", 0.0, "faq");
await go("#contact", 0.0, "contact");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(800);
await shot("footer");

const finalOverflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
console.log("overflow-final", finalOverflow);
console.log("console issues:", errors.length ? errors : "none");
await browser.close();
