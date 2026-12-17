import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { renderPressKit } from './src/press-kit';
import { renderDirectory } from './src/directories';

export default defineConfig(({ isSsrBuild }) => {
  return {
    plugins: [react(), tailwindcss(), {
      name: 'static-portfolio-pages',
      transformIndexHtml(html, context) {
        const directory = context.path.match(/^\/(ar\/)?(credentials|ventures)\/(?:index\.html)?$/);
        if (directory) {
          return renderDirectory(directory[2] === 'credentials' ? 'credentials' : 'ventures', directory[1] ? 'ar' : 'en', html);
        }
        return html.replace(/<!--press-kit:(en|ar)-->/, (_, lang) => renderPressKit(lang));
      },
    }],
    build: isSsrBuild
      ? undefined
      : {
          rolldownOptions: {
            input: ['', 'privacy/', 'press/', 'credentials/', 'ventures/'].flatMap(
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
