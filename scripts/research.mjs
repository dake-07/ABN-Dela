import { chromium } from 'playwright';
import fs from 'node:fs/promises';

await fs.mkdir('.research', { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const sites = [
  ['minale', 'https://minaleandmann.com/'],
  ['turner', 'https://www.turnerconstruction.com/'],
  ['iss', 'https://www.issworld.com/'],
  ['aecom', 'https://aecom.com/'],
  ['cbre', 'https://www.cbre.com/'],
];
const records = await Promise.all(
  sites.map(async ([name, url]) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForTimeout(2500);
      for (const label of [/reject all/i, /decline all/i, /necessary only/i]) {
        const dismiss = page.getByRole('button', { name: label }).first();
        if (await dismiss.isVisible().catch(() => false))
          await dismiss.click({ timeout: 2000 }).catch(() => {});
      }
      await page.screenshot({ path: `.research/${name}-desktop.png` });
      const data = await page.evaluate(() => ({
        title: document.title,
        headings: [...document.querySelectorAll('h1,h2,h3')]
          .slice(0, 22)
          .map((el) => ({
            text: el.textContent.trim(),
            font: getComputedStyle(el).fontFamily,
            size: getComputedStyle(el).fontSize,
            weight: getComputedStyle(el).fontWeight,
          })),
        header: [...document.querySelectorAll('header, nav')]
          .slice(0, 6)
          .map((el) => ({
            tag: el.tagName,
            position: getComputedStyle(el).position,
            height: el.getBoundingClientRect().height,
            text: el.innerText.slice(0, 400),
          })),
        images: [...document.images]
          .filter((el) => el.getBoundingClientRect().width > 200)
          .slice(0, 15)
          .map((el) => ({
            alt: el.alt,
            fit: getComputedStyle(el).objectFit,
            width: Math.round(el.getBoundingClientRect().width),
            height: Math.round(el.getBoundingClientRect().height),
          })),
        links: [...document.querySelectorAll('header a, nav a')]
          .filter((el) => el.getBoundingClientRect().width > 0)
          .slice(0, 20)
          .map((el) => ({
            text: el.textContent.trim(),
            href: el.getAttribute('href'),
            transition: getComputedStyle(el).transition,
          })),
      }));
      await page.mouse.wheel(0, 850);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `.research/${name}-section.png` });
      const topnav = page
        .locator('header a, nav a')
        .filter({ hasText: /services|solutions|work|company|about/i })
        .first();
      if (await topnav.isVisible().catch(() => false)) {
        await topnav.hover({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(400);
        await page.screenshot({ path: `.research/${name}-hover.png` });
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `.research/${name}-mobile.png` });
      data.mobile = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        heading: document.querySelector('h1')?.innerText,
        buttons: [...document.querySelectorAll('button')]
          .filter((el) => el.getBoundingClientRect().width > 0)
          .map((el) => ({
            text: el.innerText,
            aria: el.getAttribute('aria-label'),
          }))
          .slice(0, 12),
      }));
      console.log(`${name}: inspected desktop, section, hover and mobile`);
      return { name, url, ...data };
    } catch (error) {
      return { name, url, error: error.message };
    } finally {
      await context.close();
    }
  }),
);
await fs.writeFile(
  '.research/references.json',
  JSON.stringify(records, null, 2),
);
console.log(
  JSON.stringify(
    records.map(({ name, title, error }) => ({ name, title, error })),
  ),
);
await browser.close();
