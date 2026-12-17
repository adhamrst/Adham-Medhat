import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { renderPressKit } from './src/press-kit';

export default defineConfig(({ isSsrBuild }) => {
  return {
    plugins: [react(), tailwindcss(), {
      name: 'static-press-kit',
      transformIndexHtml(html) {
        return html.replace(/<!--press-kit:(en|ar)-->/, (_, lang) => renderPressKit(lang));
      },
    }],
    build: isSsrBuild
      ? undefined
      : {
          rolldownOptions: {
            input: ['index.html', 'ar/index.html', 'privacy/index.html', 'ar/privacy/index.html',
              'press/index.html', 'ar/press/index.html'],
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
