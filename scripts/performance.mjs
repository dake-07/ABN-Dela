import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();
const session = await context.newCDPSession(page);
await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await session.send('Network.enable');
await session.send('Network.emulateNetworkConditions', {
  offline: false,
  latency: 150,
  downloadThroughput: 200000,
  uploadThroughput: 75000,
});
await page.addInitScript(() => {
  window.__vitals = { lcp: 0, cls: 0 };
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) window.__vitals.lcp = e.startTime;
  }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((list) => {
    for (const e of list.getEntries())
      if (!e.hadRecentInput) window.__vitals.cls += e.value;
  }).observe({ type: 'layout-shift', buffered: true });
});
await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const result = await page.evaluate(() => ({
  ...window.__vitals,
  resources: performance
    .getEntriesByType('resource')
    .map((r) => ({ url: r.name.split('/').at(-1), bytes: r.transferSize })),
  navigation: performance.getEntriesByType('navigation')[0].duration,
}));
const output = process.argv[2] || '.qa/release';
await fs.mkdir(output, { recursive: true });
await fs.writeFile(
  `${output}/performance.json`,
  JSON.stringify(
    {
      profile:
        'Headless Edge, 390x844, 4x CPU, 150ms latency, 1.6Mbps download; local production server, one lab run',
      ...result,
    },
    null,
    2,
  ),
);
console.log(JSON.stringify(result));
await browser.close();
