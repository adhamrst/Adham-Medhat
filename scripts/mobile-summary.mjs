import assert from 'node:assert/strict';
import { appendFileSync, readFileSync } from 'node:fs';

console.log('## Lighthouse mobile · adham.rstcentral.com\n');
console.log('| Language | Run | Performance | LCP (ms) | TBT (ms) | CLS | Transfer (KiB) |');
console.log('|---|---|---:|---:|---:|---:|---:|');

function printRow(lang, run, [score, lcp, tbt, cls, bytes]) {
  const cells = [lang, run, Math.round(score * 100), Math.round(lcp), Math.round(tbt),
    cls.toFixed(4), (bytes / 1024).toFixed(1)];
  console.log(`| ${cells.join(' | ')} |`);
  return cells;
}

const warnings = [];
const medians = [];
for (const lang of ['en', 'ar']) {
  const url = `https://adham.rstcentral.com/${lang === 'ar' ? 'ar/' : ''}`;
  const rows = [1, 2, 3].map(run => {
    const file = `build/mobile/${lang}-${run}.json`;
    const report = JSON.parse(readFileSync(file, 'utf8'));
    assert.ok(!report.runtimeError, report.runtimeError?.message);
    assert.equal(report.finalDisplayedUrl, url, file);
    assert.equal(report.configSettings.formFactor, 'mobile', file);
    if (report.runWarnings?.length) warnings.push(`${lang}-${run}`);
    const values = [
      report.categories.performance.score,
      ...['largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'total-byte-weight']
        .map(key => report.audits[key].numericValue),
    ];
    assert.ok(values.every(Number.isFinite), `Incomplete metrics: ${file}`);
    printRow(lang, run, values);
    return values;
  });
  const median = rows[0].map((_, i) => rows.map(row => row[i]).sort((a, b) => a - b)[1]);
  const [, , score, lcp, tbt, cls, kib] = printRow(lang, '**Median**', median);
  medians.push(`${lang}-${score}-LCP${lcp}-TBT${tbt}-CLS${cls}-${kib}KiB`);
}

if (warnings.length) {
  console.log(`\n**Provisional:** Lighthouse reported warnings for ${warnings.join(', ')}. Check the JSON reports before comparing medians.`);
  process.exitCode = 1;
} else if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `medians=${medians.join('-')}\n`);
}
