import assert from 'node:assert/strict';
import { globSync } from 'node:fs';
import { chromium } from 'playwright-core';

// Serve only the build from disk, including when testing production-only consent.
const origin = 'https://adham.rstcentral.com';
const files = new Map(globSync('**/*', { cwd: 'dist' }).map(file => [
  '/' + file.replaceAll('\\', '/'), `dist/${file}`,
]));
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const path of ['/', '/ar/']) {
    for (const javaScriptEnabled of [false, true]) {
      const page = await browser.newPage({
        javaScriptEnabled, reducedMotion: 'reduce', viewport: { width: 375, height: 812 },
      });
      page.setDefaultTimeout(6000);
      const errors = [];
      let analyticsLoads = 0;
      let audioLoads = 0;
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error') errors.push(message.text());
      });
      await page.route('**/*', route => {
        const url = new URL(route.request().url());
        if (url.hostname === 'www.googletagmanager.com') {
          analyticsLoads++;
          return route.fulfill({ contentType: 'application/javascript', body: '' });
        }
        if (url.pathname.endsWith('.mp3')) audioLoads++;
        const file = files.get(url.pathname.replace(/\/$/, '/index.html'));
        if (url.origin === origin && file) return route.fulfill({ path: file });
        errors.push(url.href);
        return route.abort();
      });
      await page.goto(origin + path);
      for (const id of ['journey', 'credentials', 'ventures', 'press', 'connect', 'faq']) {
        const section = page.locator(`#${id}`);
        assert.equal(await section.count(), 1, id);
        const heading = section.locator('h2').first();
        await heading.scrollIntoViewIfNeeded();
        await heading.waitFor({ state: 'visible' });
        if (!javaScriptEnabled) {
          assert.ok(await heading.evaluate(el => el.checkVisibility({ opacityProperty: true })), id);
        }
      }
      assert.equal(analyticsLoads, 0);
      if (javaScriptEnabled) {
        const choices = page.locator('#analytics-preferences button');
        await choices.last().click();
        await page.reload();
        assert.equal(analyticsLoads, 0);
        await page.locator('#analytics-preferences:not([open]) summary').click();
        await Promise.all([
          page.waitForRequest('https://www.googletagmanager.com/**'),
          choices.first().click(),
        ]);
        assert.equal(analyticsLoads, 1);
        await choices.last().click();
        assert.equal(await page.evaluate(() => window['ga-disable-G-H8WKVX7S8P']), true);
        await choices.first().click();
        await page.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', { value: true }));
        await page.reload();
        await page.locator('#analytics-preferences button').first().waitFor({ state: 'detached' });
        assert.equal(analyticsLoads, 1);
      }
      assert.equal(audioLoads, 0);
      const pressLink = page.locator(`#press a[href="${path}press/"]`);
      await Promise.all([
        page.waitForURL(`${origin}${path}press/`),
        pressLink.press('Enter'),
      ]);
      assert.equal(await page.locator('h1').count(), 1);
      assert.ok(await page.locator('article a').count());
      const portrait = await page.locator('a[download]').getAttribute('href');
      assert.ok(files.has(portrait), `Missing portrait: ${portrait}`);
      const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
      assert.equal(schema.url, page.url());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.goto(`${origin}${path}privacy/`);
      assert.equal(await page.locator('h1').count(), 1);
      for (const [width, height] of [[375, 812], [812, 375]]) {
        await page.setViewportSize({ width, height });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      }
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`Passed ${path} (JavaScript: ${javaScriptEnabled})`);
    }
  }
} finally {
  await browser.close();
}
