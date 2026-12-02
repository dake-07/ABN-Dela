import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
await Promise.all(
  [
    ['minale-loaded', 'https://minaleandmann.com/', 12000],
    ['turner-projects', 'https://www.turnerconstruction.com/projects', 2500],
    ['iss-services', 'https://www.issworld.com/en/services', 2500],
    ['cbre-uk', 'https://www.cbre.co.uk/', 3000],
  ].map(async ([name, url, delay]) => {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
    });
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(delay);
      await page.screenshot({ path: `.research/${name}.png` });
      await fs.writeFile(
        `.research/${name}.txt`,
        await page.locator('body').innerText(),
      );
      if (name === 'minale-loaded') {
        const menu = page
          .getByRole('button', { name: /toggle navigation/i })
          .first();
        if (await menu.isVisible()) {
          await menu.click();
          await page.waitForTimeout(600);
          await page.screenshot({ path: '.research/minale-menu.png' });
        }
      }
      console.log(name, await page.title());
    } catch (e) {
      console.log(name, e.message);
    } finally {
      await page.close();
    }
  }),
);
await browser.close();
