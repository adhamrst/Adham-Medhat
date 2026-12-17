import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const ssrOutDir = path.join(rootDir, '.ssr-tmp');

const NO_JS_REVEAL_BLOCK = `<noscript>
      <style>
        main [style*="opacity:0"]:not(.carousel-card-3d),
        main [style*="opacity: 0"]:not(.carousel-card-3d),
        footer [style*="opacity:0"],
        footer [style*="opacity: 0"] {
          opacity: 1 !important;
          transform: none !important;
        }
      </style>
    </noscript>`;

function assertRenderedHtml(html, lang) {
  const requiredTokens = [
    '<main',
    '<h1',
    '<footer',
    lang === 'ar' ? 'أدهم مدحت' : 'Adham Medhat',
  ];
  if (html.includes('<!--$?-->') || html.includes('<div hidden id="S:')) {
    throw new Error(`Incomplete Suspense content for ${lang}`);
  }
  for (const id of ['journey', 'credentials', 'ventures', 'press', 'connect', 'faq']) {
    const sections = html.match(new RegExp(`<section\\b[^>]*\\bid="${id}"[^>]*>`, 'g')) ?? [];
    if (sections.length !== 1 || /aria-hidden="true"|\shidden\b/.test(sections[0])) {
      throw new Error(`Expected one visible #${id} section for ${lang}`);
    }
  }
  for (const token of requiredTokens) {
    if (!html.includes(token)) {
      throw new Error(`Pre-render check failed for lang="${lang}": missing "${token}"`);
    }
  }
}

try {
  execFileSync(
    process.execPath,
    ['./node_modules/vite/bin/vite.js', 'build', '--ssr', 'src/entry-server.tsx', '--outDir', '.ssr-tmp'],
    { cwd: rootDir, stdio: 'inherit' },
  );

  const serverEntryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);

  const targets = [
    { lang: 'en', htmlPath: path.join(rootDir, 'dist', 'index.html') },
    { lang: 'ar', htmlPath: path.join(rootDir, 'dist', 'ar', 'index.html') },
  ];

  for (const { lang, htmlPath } of targets) {
    const rendered = await render(lang);
    assertRenderedHtml(rendered, lang);

    const template = fs.readFileSync(htmlPath, 'utf8');
    if (!template.includes('<div id="root"></div>')) {
      throw new Error(`Expected empty <div id="root"></div> in ${htmlPath}`);
    }

    // Keep the stylesheet and first screen ahead of the full bilingual entity graph.
    const graph = template.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!graph) throw new Error(`Missing structured data in ${htmlPath}`);
    const json = JSON.stringify(JSON.parse(graph[1])).replaceAll('<', '\\u003c');
    let updated = template.replace(graph[0], '')
      .replace('<div id="root"></div>', () => `<div id="root">${rendered}</div>`)
      .replace('</body>', () => `<script type="application/ld+json">${json}</script>\n  </body>`);
    // The prerendered root supersedes the template fallback. Keep CSS in the head.
    updated = updated.replace(/<noscript>[\s\S]*?<\/noscript>/i, '')
      .replace('</head>', () => `${NO_JS_REVEAL_BLOCK}\n  </head>`);

    fs.writeFileSync(htmlPath, updated, 'utf8');
    console.log(
      `Pre-rendered ${path.relative(rootDir, htmlPath)} (${lang}): injected ${Buffer.byteLength(rendered, 'utf8')} bytes into #root`,
    );
  }
} finally {
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
}
