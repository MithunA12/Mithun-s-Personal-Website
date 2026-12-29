// Renders pages headlessly and saves full-page screenshots to .claude/screenshots/.
// Usage: node .claude/prototypes/screenshot.js <name>=<url-or-file> [...]
//   e.g. node .claude/prototypes/screenshot.js variant-a=.claude/prototypes/variant-a/index.html
//        node .claude/prototypes/screenshot.js final-home=http://localhost:3000/
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");

const OUT = path.resolve(__dirname, "..", "screenshots");
const VIEWPORTS = [
  { label: "desktop", width: 1440, height: 900, deviceScaleFactor: 1 },
  { label: "mobile", width: 375, height: 812, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  let failed = false;
  for (const arg of process.argv.slice(2)) {
    const [name, target] = arg.split(/=(.*)/s);
    const url = /^https?:/.test(target) ? target : "file://" + path.resolve(target);
    for (const { label, ...vp } of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.deviceScaleFactor,
        isMobile: !!vp.isMobile,
        hasTouch: !!vp.hasTouch,
        colorScheme: process.env.COLOR_SCHEME || "light",
      });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      // Scroll through once so in-view animations settle, then return to top.
      await page.evaluate(async () => {
        const step = window.innerHeight;
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1200);
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
      }));
      const overflow = metrics.scrollWidth > vp.width;
      if (overflow || errors.length) failed = true;
      const file = path.join(OUT, `${name}-${label}.png`);
      await page.screenshot({ path: file, fullPage: true });
      await page.screenshot({ path: path.join(OUT, `${name}-${label}-fold.png`) });
      console.log(
        `${name}-${label}.png  ${vp.width}x${metrics.height}` +
          (overflow ? `  OVERFLOW scrollWidth=${metrics.scrollWidth}` : "") +
          (errors.length ? `  JS ERRORS: ${errors.join(" | ")}` : ""),
      );
      await context.close();
    }
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
