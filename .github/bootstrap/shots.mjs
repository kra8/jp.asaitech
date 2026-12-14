/* eslint-disable */
import { chromium } from '@playwright/test';
const out = process.argv[2];
const sizes = { pc: [1440, 900], tab: [834, 1112], sp: [390, 844] };
const browser = await chromium.launch();
for (const [name, [width, height]] of Object.entries(sizes)) {
  for (const motion of ['reduce', 'no-preference']) {
    const ctx = await browser.newContext({
      viewport: { width, height },
      reducedMotion: motion,
      isMobile: name === 'sp',
      hasTouch: name !== 'pc',
      deviceScaleFactor: 1,
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(motion === 'reduce' ? 500 : 3500);
    if (motion === 'reduce') {
      await page.screenshot({ path: `${out}/impl-${name}-fv.png` });
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += height / 2) {
        await page.evaluate((y) => scrollTo(0, y), y);
        await page.waitForTimeout(80);
      }
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${out}/impl-${name}-full.png`, fullPage: true });
      const sw = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        innerWidth,
        document.documentElement.scrollHeight,
      ]);
      console.log(name, 'scroll', sw, 'errors', errors);
    } else {
      await page.screenshot({ path: `${out}/impl-${name}-fv-motion.png` });
      await page.evaluate(() => scrollTo(0, 1200));
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `${out}/impl-${name}-scrolled-motion.png` });
      if (name === 'sp') {
        await page.evaluate(() => scrollTo(0, 0));
        await page.getByRole('button', { name: 'メニュー' }).click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: `${out}/impl-sp-menu.png` });
      }
    }
    await ctx.close();
  }
}
await browser.close();
