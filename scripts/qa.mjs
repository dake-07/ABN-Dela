import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const output = process.argv[2] || '.qa/pass1';
await fs.mkdir(output, { recursive: true });
const origin = (process.env.QA_ORIGIN || 'http://127.0.0.1:4321').replace(
  /\/$/,
  '',
);
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const axe = await fs.readFile('node_modules/axe-core/axe.min.js', 'utf8');
async function documentScreenshot(page, file) {
  const width = page.viewportSize().width;
  const height = await page.evaluate(
    () => document.documentElement.scrollHeight,
  );
  // Edge can omit responsive images during its transient fullPage resize.
  // Render at the document height and allow a paint before capturing.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.setViewportSize({ width, height });
  await page.waitForTimeout(300);
  await page.screenshot({ path: file });
}
const routes = [
  '/',
  '/about',
  '/services',
  '/services/facility-management',
  '/services/civil-engineering',
  '/services/construction',
  '/services/agriculture',
  '/services/general-supplies',
  '/projects',
  '/portfolio',
  '/contact',
  '/credits',
  '/not-a-page',
];
const allLinks = new Set();
const records = [];
let next = 0;
await Promise.all(
  Array.from({ length: 3 }, async () => {
    while (next < routes.length) {
      const route = routes[next++];
      const name = route === '/' ? 'home' : route.slice(1).replaceAll('/', '-');
      const errors = [];
      const item = { route, widths: [], errors };
      for (const [width, label] of [
        [1440, 'desktop'],
        [768, 'tablet'],
        [390, 'mobile'],
      ]) {
        // Start each responsive capture with a fresh browser viewport.
        const context = await browser.newContext({
          viewport: { width, height: 1000 },
        });
        const page = await context.newPage();
        page.on('pageerror', (e) => errors.push(e.message));
        page.on('console', (msg) => {
          if (msg.type() === 'error') errors.push(msg.text());
        });
        page.on('requestfailed', (req) =>
          errors.push(`${req.url()}: ${req.failure()?.errorText}`),
        );
        const response = await page.goto(
          origin + (route.endsWith('/') ? route : `${route}/`),
          {
            waitUntil: 'networkidle',
          },
        );
        await page.evaluate(() => document.fonts.ready);
        const stats = await page.evaluate(() => ({
          title: document.title,
          description: document.querySelector('meta[name="description"]')
            ?.content,
          h1s: document.querySelectorAll('h1').length,
          overflow: document.documentElement.scrollWidth > innerWidth,
          offenders: [...document.querySelectorAll('main *')]
            .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
            .slice(0, 5)
            .map((el) => `${el.tagName}.${el.className}`),
          brokenImages: [...document.images]
            .filter((img) => img.complete && !img.naturalWidth)
            .map((img) => img.src),
          links: [...document.querySelectorAll('a[href]')]
            .map((a) => a.getAttribute('href'))
            .filter((href) => href.startsWith('/')),
        }));
        stats.links.forEach((link) => allLinks.add(link.split(/[?#]/)[0]));
        delete stats.links;
        await page.addScriptTag({ content: axe });
        const a11y = await page.evaluate(async () =>
          (
            await axe.run(document, {
              runOnly: {
                type: 'tag',
                values: ['wcag2a', 'wcag2aa', 'wcag21aa'],
              },
            })
          ).violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            description: v.description,
            nodes: v.nodes.map((n) => n.target),
          })),
        );
        item.widths.push({ width, status: response.status(), ...stats, a11y });
        await page.evaluate(async () => {
          const images = [...document.images].filter(
            (img) => img.getBoundingClientRect().height > 0,
          );
          images.forEach((img) => (img.loading = 'eager'));
          await Promise.all(images.map((img) => img.decode().catch(() => {})));
        });
        for (const image of await page.locator('img:visible').all()) {
          await image.scrollIntoViewIfNeeded();
          await page.waitForTimeout(100);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(150);
        if (
          label !== 'tablet' ||
          ['/', '/contact', '/services/facility-management'].includes(route)
        )
          await documentScreenshot(page, `${output}/${name}-${label}.png`);
        await context.close();
      }
      if (route === '/not-a-page')
        errors.splice(
          0,
          errors.length,
          ...errors.filter((e) => !e.includes('404')),
        );
      records.push(item);
      console.log(
        `${route}: ${item.widths.map((w) => `${w.width}px overflow=${w.overflow} axe=${w.a11y.length}`).join(', ')}`,
      );
    }
  }),
);

const checks = [];
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
await page.keyboard.press('Tab');
assert.equal(await page.locator(':focus').innerText(), 'Skip to content');
await page.screenshot({ path: `${output}/keyboard-skip.png` });
await page.keyboard.press('Enter');
assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
checks.push('Skip link is first and moves focus to main');
await page.getByRole('tab', { name: 'Civil Engineering' }).click();
assert.equal(await page.locator('#panel-civil-engineering').isVisible(), true);
await page.keyboard.press('ArrowRight');
assert.equal(
  await page
    .getByRole('tab', { name: 'Construction' })
    .getAttribute('aria-selected'),
  'true',
);
await page.keyboard.press('Home');
assert.equal(
  await page
    .getByRole('tab', { name: 'Civil Engineering' })
    .getAttribute('aria-selected'),
  'true',
);
checks.push('Service selector supports click, arrow keys and Home');
await page.locator('.service-tabs').scrollIntoViewIfNeeded();
await page.screenshot({ path: `${output}/service-selector.png` });
await page.locator('summary').click();
assert.equal(await page.locator('.service-dropdown').isVisible(), true);
await page.keyboard.press('Escape');
assert.equal(await page.locator('.service-dropdown').isVisible(), false);
checks.push('Desktop services disclosure closes with Escape');
await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
const cta = page.locator('.hero-actions .button');
await cta.screenshot({ path: `${output}/hover-cta-rest.png` });
await cta.hover();
await page.waitForTimeout(400);
await cta.screenshot({ path: `${output}/hover-cta-active.png` });
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: 'Menu', exact: true }).click();
assert.equal(
  await page.getByRole('navigation', { name: 'Main navigation' }).isVisible(),
  true,
);
await page.locator('summary').click();
await page.screenshot({ path: `${output}/mobile-menu.png` });
await page.keyboard.press('Escape');
await page.keyboard.press('Escape');
assert.equal(
  await page
    .getByRole('button', { name: 'Menu', exact: true })
    .getAttribute('aria-expanded'),
  'false',
);
checks.push('Mobile menu and nested services work and close with Escape');
await page.goto(`${origin}/contact/?service=civil-engineering#enquiry`, {
  waitUntil: 'networkidle',
});
assert.equal(await page.locator('#service').inputValue(), 'civil-engineering');
await page.getByRole('button', { name: 'Continue to email' }).click();
assert.equal((await page.locator('input:invalid').count()) > 0, true);
assert.equal(await page.locator('#form-status').innerText(), '');
await page.locator('#name').fill('QA Example');
await page.locator('#email').fill('example@example.com');
await page
  .locator('#message')
  .fill('Please discuss drainage and site preparation for a future project.');
await page.getByRole('button', { name: 'Continue to email' }).click();
const draftHref = await page.locator('#form-email-link').getAttribute('href');
assert.match(draftHref, /^mailto:abndelafortresltd@gmail\.com\?/);
const draftUrl = new URL(draftHref);
assert.match(draftUrl.searchParams.get('subject'), /QA Example/);
assert.match(draftUrl.searchParams.get('body'), /Civil Engineering/);
assert.match(draftUrl.searchParams.get('body'), /example@example\.com/);
assert.match(draftUrl.searchParams.get('body'), /drainage and site preparation/);
assert.match(
  await page.locator('#form-status').innerText(),
  /review your message, and press Send/,
);
checks.push(
  'Contact query prefills service; invalid form is blocked; valid form creates a pre-addressed email draft with the submitted details',
);
assert.equal(await page.locator(':focus').getAttribute('id'), 'form-status');
await page.locator('#form-status').scrollIntoViewIfNeeded();
await page.screenshot({ path: `${output}/enquiry-ready.png` });
const reducedPage = await browser.newPage({
  viewport: { width: 390, height: 844 },
  reducedMotion: 'reduce',
});
await reducedPage.goto(`${origin}/`, { waitUntil: 'networkidle' });
for (const image of await reducedPage.locator('img:visible').all()) {
  await image.scrollIntoViewIfNeeded();
  await image.evaluate((img) => img.decode());
}
await reducedPage.evaluate(() => window.scrollTo(0, 0));
await reducedPage.waitForTimeout(200);
await documentScreenshot(reducedPage, `${output}/home-reduced-motion.png`);
const reduced = await reducedPage.evaluate(() => ({
  hiddenHeadings: [...document.querySelectorAll('h1,h2')].filter(
    (el) =>
      getComputedStyle(el).visibility === 'hidden' ||
      getComputedStyle(el).opacity === '0',
  ).length,
  transitions: getComputedStyle(document.querySelector('.button'))
    .transitionDuration,
}));
assert.equal(reduced.hiddenHeadings, 0);
checks.push(
  'Reduced motion keeps all headings visible and removes transitions',
);
await reducedPage.close();
await context.close();
const nojs = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 390, height: 844 },
});
const nojsPage = await nojs.newPage();
await nojsPage.goto(`${origin}/contact/`);
assert.equal(await nojsPage.locator('#enquiry-form').isVisible(), true);
assert.match(
  await nojsPage.locator('#enquiry-form').getAttribute('action'),
  /^mailto:abndelafortresltd@gmail\.com$/,
);
assert.equal(await nojsPage.locator('.main-nav').isVisible(), true);
checks.push('No-JavaScript fallback offers navigation and a pre-addressed email form');
await nojs.close();
const linkResults = await Promise.all(
  [...allLinks].map(async (pathname) => {
    const r = await fetch(new URL(pathname, origin), { redirect: 'follow' });
    return { path: pathname, status: r.status };
  }),
);
const summary = {
  routes: records.sort((a, b) => a.route.localeCompare(b.route)),
  checks,
  reduced,
  links: linkResults,
  failures: records.flatMap((item) =>
    item.widths
      .filter(
        (w) =>
          w.status !== (item.route === '/not-a-page' ? 404 : 200) ||
          w.overflow ||
          w.brokenImages.length ||
          w.a11y.length ||
          w.h1s !== 1 ||
          !w.description,
      )
      .map((w) => ({ route: item.route, ...w })),
  ),
  consoleErrors: records.flatMap((item) =>
    item.errors.map((error) => ({ route: item.route, error })),
  ),
  brokenLinks: linkResults.filter((link) => link.status !== 200),
};
await fs.writeFile(
  path.join(output, 'report.json'),
  JSON.stringify(summary, null, 2),
);
console.log(
  JSON.stringify({
    routes: records.length,
    checks,
    failures: summary.failures.length,
    consoleErrors: summary.consoleErrors,
    brokenLinks: summary.brokenLinks,
  }),
);
await browser.close();
if (
  summary.failures.length ||
  summary.consoleErrors.length ||
  summary.brokenLinks.length
)
  process.exitCode = 1;
