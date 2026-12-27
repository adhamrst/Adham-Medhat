import assert from 'node:assert/strict';
import { globSync } from 'node:fs';
import { chromium } from 'playwright-core';

// Serve only the build from disk, including when testing production-only consent.
const origin = 'https://adham.rstcentral.com';
const files = new Map(globSync('**/*', { cwd: 'dist' }).map(file => [
  '/' + file.replaceAll('\\', '/'), `dist/${file}`,
]));
const browser = await chromium.launch({ channel: 'chrome' });

async function checkSearchMetadata(page, slug) {
  assert.equal(await page.locator('h1').count(), 1);
  assert.ok(await page.title());
  assert.ok(await page.locator('meta[name="description"]').getAttribute('content'));
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), page.url());
  for (const language of ['en', 'ar', 'x-default']) {
    const alternate = page.locator(`link[rel="alternate"][hreflang="${language}"]`);
    assert.equal(await alternate.getAttribute('href'), origin + (language === 'ar' ? '/ar/' : '/') + slug);
  }
  const robots = await page.locator('meta[name="robots"]').evaluateAll(nodes => nodes.map(n => n.content));
  assert.doesNotMatch(robots.join(','), /\b(noindex|nosnippet|none)\b/i);
}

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
        if (url.origin === 'https://api.rstcentral.com' && (url.pathname === '/u/script.js' || url.pathname === '/u/api/send')) {
          analyticsLoads++;
          return route.fulfill({ contentType: 'application/javascript', body: '' });
        }
        if (url.hostname === 'www.googletagmanager.com') {
          errors.push(`Unexpected GA4 request: ${url.href}`);
          return route.abort();
        }
        if (url.pathname.endsWith('.mp3')) audioLoads++;
        const file = files.get(url.pathname.replace(/\/$/, '/index.html'));
        if (url.origin === origin && file) return route.fulfill({ path: file });
        errors.push(url.href);
        return route.abort();
      });
      const checkStaticAnalytics = async () => {
        const pages = ['about', 'ventures', 'credentials', 'press', 'privacy'];
        for (const slug of pages) {
          await page.goto(`${origin}${path}${slug}/`);
          assert.equal(await page.locator(`a[href="${path}#analytics-preferences"]`).count(), 0, page.url());
        }
      };
      if (javaScriptEnabled) await checkStaticAnalytics();
      await page.goto(origin + path);
      await checkSearchMetadata(page, '');
      const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
      const person = graph['@graph'].find(item => item['@id'] === `${origin}/#person`);
      assert.ok(person);
      const horus = 'https://www.horus.edu.eg/#organization';
      assert.ok(person.affiliation.some(item => item['@id'] === horus));
      assert.ok(![person.alumniOf].flat().some(item => item?.['@id'] === horus || item === horus));
      assert.equal(await page.locator('button :is(div, p, h3), body noscript style').count(), 0);
      for (const [slug, category] of [['micro-mba', 'certificate'], ['medical-studies', 'enrollment']]) {
        const credential = person.hasCredential.find(item => item.url === `${origin}${path}?cert=${slug}`);
        assert.equal(credential?.credentialCategory, category, `${path} ${slug}`);
      }
      const hero = page.locator('#top img[srcset]').first();
      assert.ok(await hero.evaluate(img => img.naturalWidth > 0 && img.currentSrc.endsWith('-768.webp')));
      for (const [width, height] of [[1440, 900], [375, 812]]) {
        await page.setViewportSize({ width, height });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} ${width}`);
      }
      assert.equal(await page.locator(`#journey a[href="${path}about/"]`).count(), 1);
      const thumbs = page.locator('#credentials img[src^="/images/credential-thumbs/"]');
      const previews = await thumbs.evaluateAll(images => images.map(img => img.getAttribute('src')));
      assert.ok(previews.length > 0);
      for (const src of previews) {
        assert.ok(files.has(src), `Missing preview: ${src}`);
      }
      for (const id of ['journey', 'credentials', 'ventures', 'press', 'connect', 'faq']) {
        const section = page.locator(`#${id}`);
        assert.equal(await section.count(), 1, id);
        const heading = section.locator('h2').first();
        await heading.scrollIntoViewIfNeeded();
        await heading.waitFor({ state: 'visible' });
        if (!javaScriptEnabled) {
          assert.ok(await heading.evaluate(el => el.checkVisibility({ opacityProperty: true })), id);
        }
        if (id === 'faq') {
          const faq = graph['@graph'].find(item => item['@type'] === 'FAQPage');
          assert.equal(faq.inLanguage, path === '/' ? 'en' : 'ar');
          const entries = section.locator('details');
          assert.ok(faq.mainEntity.length > 0);
          assert.equal(await entries.count(), faq.mainEntity.length);
          for (const [i, question] of faq.mainEntity.entries()) {
            const entry = entries.nth(i);
            const summary = entry.locator('summary');
            assert.equal(await summary.locator('span:not([aria-hidden])').textContent(), question.name);
            if (i > 0) await summary.press('Enter');
            const answer = entry.locator('p');
            await answer.waitFor({ state: 'visible' });
            assert.equal(await answer.textContent(), question.acceptedAnswer.text);
            const href = await entry.locator('a').getAttribute('href');
            assert.ok(files.has(href.replace(/\/$/, '/index.html')), href);
          }
        } else if (javaScriptEnabled && id === 'credentials') {
          const jump = section.locator('button:has(img[src^="/images/credential-thumbs/"])');
          await jump.last().click();
          await section.locator('button:last-child[data-selected="true"]').waitFor();
          assert.equal(await jump.last().getAttribute('aria-pressed'), 'true');
          assert.ok(await section.locator('.carousel-card-3d').count() <= 5);
        }
      }
      if (javaScriptEnabled) {
        assert.equal(await page.locator('#analytics-preferences').count(), 0);
        // Exercise the real click handler with a stubbed Umami tracker, without navigating to WhatsApp.
        const tracked = await page.locator('#top a[href^="https://wa.me/"]').first().evaluate(link => {
          const calls = [];
          window.umami = { track: (name, data) => calls.push({ name, data }) };
          link.addEventListener('click', event => event.preventDefault(), { once: true });
          link.click();
          return calls;
        });
        assert.deepEqual(tracked, [
          { name: 'cta_whatsapp_click', data: { source: 'hero' } },
          {
            name: 'cta_adham_contact',
            data: { contentType: 'adham_contact', contentId: 'whatsapp:hero', contact_source: 'hero' },
          },
        ]);
        await checkStaticAnalytics();
      }
      assert.equal(audioLoads, 0);
      if (javaScriptEnabled) {
        await page.goto(`${origin}${path}?cert=micro-mba`);
        const dialog = page.getByRole('dialog');
        await dialog.waitFor();
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'hidden' });
        await page.locator('header button[aria-pressed]').click();
        assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
      }
      const pressLink = page.locator(`#press a[href="${path}press/"]`);
      await Promise.all([
        page.waitForURL(`${origin}${path}press/`),
        pressLink.press('Enter'),
      ]);
      await checkSearchMetadata(page, 'press/');
      if (javaScriptEnabled) assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
      assert.ok(await page.locator('article a').count());
      const portrait = await page.locator('a[download]').getAttribute('href');
      assert.ok(files.has(portrait), `Missing portrait: ${portrait}`);
      const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
      assert.equal(schema.url, page.url());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      for (const directory of ['about', 'credentials', 'ventures', 'privacy']) {
        await page.goto(`${origin}${path}${directory}/`);
        if (directory !== 'privacy') await checkSearchMetadata(page, `${directory}/`);
        if (javaScriptEnabled) assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), page.url());
        if (directory === 'about') {
          const about = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
          assert.equal(about.mainEntity['@id'], `${origin}/#person`);
          assert.equal(about.inLanguage, path === '/' ? 'en' : 'ar');
          for (const slug of ['ventures', 'credentials', 'press']) {
            assert.equal(await page.locator(`article a[href="${path}${slug}/"]`).count(), 1);
          }
        }
        if (directory === 'credentials') {
          assert.equal(await page.locator('details').count(), previews.length);
          await page.locator('#micro-mba summary').click();
          const training = page.locator('#micro-mba[open] p');
          await training.waitFor();
          assert.match(await training.innerText(), path === '/'
            ? /does not award an academic MBA degree/
            : /لا يمنح البرنامج درجة ماجستير أكاديمية/);
          const images = await page.locator('details a[href^="/images/"]').evaluateAll(links => links.map(a => a.pathname));
          assert.equal(images.length, previews.length);
          for (const src of images) assert.ok(files.has(src), src);
        }
        for (const [width, height] of [[1440, 900], [375, 812], [812, 375]]) {
          await page.setViewportSize({ width, height });
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        }
      }
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`Passed ${path} (JavaScript: ${javaScriptEnabled})`);
    }
  }
} finally {
  await browser.close();
}
