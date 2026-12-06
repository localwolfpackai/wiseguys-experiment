// Runs capture.js against the live site and saves frames to ../frames (needs: npm i playwright-core).
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

(async () => {
  const src = fs.readFileSync(path.join(__dirname, 'capture.js'), 'utf8');
  const capture = eval(src);
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  const page = await ctx.newPage();
  try {
    const out = await capture(page);
    console.log(out);
  } catch (e) {
    console.error('FAILED:', e.message);
    await page.screenshot({ path: path.join(__dirname, '..', 'frames', '_error.png') }).catch(() => {});
  }
  await browser.close();
})();
