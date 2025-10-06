#!/usr/bin/env node
// Lightweight Playwright screenshot script
// Saves screenshots to ./screenshots/

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const out = path.resolve(__dirname, '..', 'screenshots');
  if (!fs.existsSync(out)) fs.mkdirSync(out, { recursive: true });

  const viewports = [
    { name: 'desktop-1440', width: 1440, height: 900 },
    { name: 'desktop-1366', width: 1366, height: 768 },
    { name: 'laptop-1024', width: 1024, height: 768 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'mobile-375', width: 375, height: 812 },
  ];

  const url = process.env.TARGET_URL || 'http://localhost:4300';
  console.log('Capturing screenshots from', url);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ deviceScaleFactor: 1 });
  try {
    for (const vp of viewports) {
      console.log('---');
      console.log('Starting capture for', vp.name, `${vp.width}x${vp.height}`);
      const page = await context.newPage();
      try {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  console.log('Loading', vp.name);
  page.on('console', msg => console.log(`[page ${vp.name}]`, msg.type(), msg.text()));
  await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
        // wait for player-root to exist and settle
        await page.waitForSelector('.player-root', { timeout: 8000 });
        await page.waitForTimeout(600); // allow animations to settle
        const file = path.join(out, `${vp.name}.png`);
        await page.screenshot({ path: file, fullPage: true });
        console.log('Saved', file);
      } catch (e) {
        console.error('Failed capture for', vp.name, e && e.message ? e.message : e);
      } finally {
        await page.close();
      }
    }
  } catch (err) {
    console.error('Screenshot error', err);
    process.exitCode = 2;
  } finally {
    await browser.close();
  }

  console.log('Done');
})();
