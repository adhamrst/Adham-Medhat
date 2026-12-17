import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import path from 'path';
import { defineConfig } from 'vite';
import { renderPressKit } from './src/press-kit';
import { directories, renderDirectory } from './src/directories';
import { ENTITY_FAQS } from './src/data/profileData';

export default defineConfig(({ isSsrBuild }) => {
  const themeHead = readFileSync(new URL('./src/theme-head.html', import.meta.url), 'utf8');
  return {
    plugins: [react(), tailwindcss(), {
      name: 'static-portfolio-pages',
      transformIndexHtml(html, context) {
        // Restore the visitor's preference before CSS paints, including on static pages.
        html = html.replace(/<meta charset="utf-8"\s*\/?>/i, tag => `${tag}\n${themeHead}`);
        const lang = context.path.startsWith('/ar/') ? 'ar' : 'en';
        const slug = context.path.replace(/^\/(ar\/)?/, '').replace(/\/(index\.html)?$/, '');
        const directory = directories.find(page => page === slug);
        if (directory) return renderDirectory(directory, lang, html);
        if (slug === '' || slug === 'index.html') {
          const questions = ENTITY_FAQS.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question[lang],
            acceptedAnswer: { '@type': 'Answer', text: answer[lang] },
          }));
          return html.replace(/"mainEntity":\s*\[\]/, () =>
            `"mainEntity":${JSON.stringify(questions).replaceAll('<', '\\u003c')}`);
        }
        return html.replace(/<!--press-kit:(en|ar)-->/, (_, lang) => renderPressKit(lang));
      },
    }],
    build: isSsrBuild
      ? undefined
      : {
          rolldownOptions: {
            input: ['', 'privacy/', 'press/', ...directories.map(page => `${page}/`)].flatMap(
              dir => [`${dir}index.html`, `ar/${dir}index.html`],
            ),
          },
        },
    ssr: {
      noExternal: ['lucide-react', 'motion', 'framer-motion', 'motion-dom', 'motion-utils'],
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname || '.', '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
