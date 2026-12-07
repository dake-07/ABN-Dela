import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const origin = (process.env.QA_ORIGIN || 'http://127.0.0.1:4321').replace(
  /\/$/,
  '',
);
const output = process.argv[2] || '.qa/portfolio/browser';
await fs.mkdir(output, { recursive: true });
const axe = await fs.readFile('node_modules/axe-core/axe.min.js', 'utf8');
const manifest = JSON.parse(
  await fs.readFile('src/data/portfolio-media.json', 'utf8'),
);
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const checks = [];
const widths = [];
const playback = [];

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
  });
  const page = await context.newPage();
  const errors = [];
  const mediaRequests = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => {
    if (request.url().includes('.mp4')) mediaRequests.push(request.url());
  });
  await page.goto(`${origin}/portfolio/`, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('video').count(), 14);
  assert.equal(await page.locator('.film-entry').count(), 13);
  assert.equal(mediaRequests.length, 0);
  assert.ok(
    await page
      .locator('video')
      .evaluateAll((videos) =>
        videos.every(
          (video) =>
            video.controls &&
            !video.autoplay &&
            video.paused &&
            video.preload === 'none' &&
            video.playsInline,
        ),
      ),
  );
  checks.push(
    'All 14 videos use native controls; none autoplay or request MP4 data before playback',
  );

  for (const width of [320, 390, 768, 901, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.addScriptTag({ content: axe });
    const violations = await page.evaluate(async () =>
      (
        await axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
        })
      ).violations.map((item) => ({
        id: item.id,
        nodes: item.nodes.map((node) => node.target),
      })),
    );
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    );
    widths.push({ width, overflow, violations });
    assert.equal(overflow, false, `Overflow at ${width}px`);
    assert.deepEqual(violations, [], `Accessibility violations at ${width}px`);
    if ([390, 1440].includes(width)) {
      await page.screenshot({
        path: `${output}/portfolio-${width}-viewport.png`,
      });
      await page.screenshot({
        path: `${output}/portfolio-${width}-full.png`,
        fullPage: true,
      });
    }
  }

  const first = page.locator('.film-entry').first();
  await first.locator(':scope > summary').focus();
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('.film-entry').open);
  assert.match(page.url(), /#film-build-stages-interiors$/);
  assert.equal(await first.locator('.film-entry-content').isVisible(), true);
  checks.push(
    'Keyboard disclosure opens a film and synchronizes its shareable URL',
  );

  // Every web copy must actually decode and seek, not merely return HTTP 200.
  const videos = page.locator('video');
  for (let index = 0; index < 14; index++) {
    const video = videos.nth(index);
    await video.evaluate((element) => {
      const entry = element.closest('.film-entry');
      if (entry) entry.open = true;
    });
    await video.evaluate((element) => element.play());
    await page.waitForFunction(
      (element) => element.currentTime > 0.1,
      await video.elementHandle(),
    );
    const metadata = await video.evaluate((element) => ({
      src: element.currentSrc,
      duration: element.duration,
      width: element.videoWidth,
      height: element.videoHeight,
      decoded: element.getVideoPlaybackQuality().totalVideoFrames,
    }));
    const expected = Object.values(manifest).find((item) =>
      metadata.src.endsWith(item.src),
    );
    assert.ok(expected, metadata.src);
    assert.ok(Math.abs(metadata.duration - expected.seconds) < 0.2);
    assert.ok(metadata.decoded > 0);
    assert.equal(metadata.width, expected.width);
    assert.equal(metadata.height, expected.height);
    await video.evaluate((element) => {
      element.currentTime = Math.max(0, element.duration - 2);
    });
    await page.waitForFunction(
      (element) =>
        element instanceof HTMLVideoElement &&
        !element.seeking &&
        element.readyState >= 2,
      await video.elementHandle(),
    );
    assert.equal(
      await page
        .locator('video')
        .evaluateAll(
          (elements) => elements.filter((element) => !element.paused).length,
        ),
      1,
    );
    await video.evaluate((element) => {
      if (element instanceof HTMLVideoElement) element.pause();
    });
    playback.push(metadata);
    console.log(`Decoded and sought film ${index + 1}/14`);
  }
  checks.push(
    'All 14 H.264 copies decode and seek; playing a film pauses every other film',
  );
  await page.screenshot({
    path: `${output}/expanded-film-desktop.png`,
    fullPage: true,
  });

  await page.goto(`${origin}/portfolio/#film-built-in-wardrobes`, {
    waitUntil: 'networkidle',
  });
  assert.equal(
    await page.locator('#film-built-in-wardrobes').getAttribute('open'),
    '',
  );
  assert.equal(await page.locator('.film-entry[open]').count(), 1);
  const wardrobe = page.locator('#film-built-in-wardrobes');
  await wardrobe.locator(':scope > summary').click();
  await page.waitForFunction(
    () => !document.querySelector('#film-built-in-wardrobes').open,
  );
  await page.waitForURL((url) => url.hash === '');
  assert.equal(new URL(page.url()).hash, '');
  checks.push(
    'A direct film link opens the correct entry; closing it clears the selection URL',
  );

  await page.goto(`${origin}/projects/`, { waitUntil: 'networkidle' });
  assert.equal(
    new URL(page.url()).pathname,
    new URL(`${origin}/portfolio/`).pathname,
  );
  checks.push('The previous Projects URL redirects to Portfolio');

  await context.close();
  const nojs = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const fallback = await nojs.newPage();
  await fallback.goto(`${origin}/portfolio/`);
  await fallback.locator('.film-entry > summary').first().click();
  assert.equal(
    await fallback.locator('.film-entry').first().getAttribute('open'),
    '',
  );
  assert.equal(
    await fallback.getByText('Open video file', { exact: false }).count(),
    14,
  );
  assert.equal(await fallback.locator('video[controls]').count(), 14);
  checks.push(
    'Without JavaScript, native disclosures, all 14 players and direct file links remain available',
  );
  await nojs.close();
  assert.deepEqual(errors, []);
  await fs.writeFile(
    `${output}/report.json`,
    JSON.stringify({ checks, widths, playback, errors }, null, 2),
  );
  console.log(
    JSON.stringify({
      checks,
      viewportChecks: widths.length,
      decodedFilms: playback.length,
      errors,
    }),
  );
} finally {
  await browser.close();
}
