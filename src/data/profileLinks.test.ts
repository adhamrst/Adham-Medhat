import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { buildVCardString } from '../utils/portfolioLogic';
import { SOCIAL_LINKS } from './profileData';

const profiles = SOCIAL_LINKS.filter(link => link.id !== 'whatsapp');

test('both homepages identify the same personal profiles in HTML and JSON-LD', () => {
  for (const file of ['index.html', 'ar/index.html']) {
    const html = readFileSync(file, 'utf8');
    const schema = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(schema, file);
    const person = JSON.parse(schema[1])['@graph'].find(
      (item: { '@id': string }) => item['@id'] === 'https://adham.rstcentral.com/#person',
    );
    for (const { url } of profiles) {
      assert.ok(html.includes(`rel="me" href="${url}"`), `${file}: ${url}`);
      assert.ok(person.sameAs.includes(url), `${file} sameAs: ${url}`);
    }
  }
});

test('contact cards and public reference files match the personal profiles', () => {
  const cards = [readFileSync('public/adham-medhat.vcf', 'utf8'), buildVCardString()];
  const references = ['public/llms.txt', 'public/llms-full.txt'].map(file =>
    readFileSync(file, 'utf8').split(/[\s`]+/),
  );
  for (const { id, url } of profiles) {
    const line = `X-SOCIALPROFILE;TYPE=${id}:${url}`;
    for (const card of cards) assert.ok(card.split(/\r?\n/).includes(line), line);
    for (const tokens of references) assert.ok(tokens.includes(url), url);
  }
});
