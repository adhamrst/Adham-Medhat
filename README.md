# Adham Medhat (أدهم مدحت) — Official Personal Entity & Portfolio

Official production codebase for [adham.rstcentral.com](https://adham.rstcentral.com/).

[Current roadmap and handover (Arabic)](docs/portfolio-roadmap.md)

## Overview

This static bilingual (English / Arabic, LTR / RTL) personal entity platform consolidates the academic, executive, entrepreneurial, and creative portfolio of **Adham Medhat** (**Adham Ahmed Medhat** · **أدهم أحمد مدحت**, unified handle `@adhamrst`):

- **Academic Medical Track**: Active undergraduate medical student (MBBS candidate) at Horus University Faculty of Medicine, New Damietta, Egypt.
- **Executive Education**: 90-hour Micro MBA in Strategic Management (Horus University ETC, accredited by the Supreme Council of Universities).
- **Venture Leadership**: Founder of **RST Central** (`rstcentral.com`) — B2B print manufacturing and laser engraving (`RST Prints`) alongside digital vector asset systems (`RST Designs`).
- **Visual Direction**: Certified Visual Identity & Graphic Designer.

## Architecture & Public Repository Security

- **100% Static Client-Side Architecture**: Built with React, TypeScript, Tailwind CSS, and Motion, deployed automatically to GitHub Pages via `.github/workflows/deploy-pages.yml`.
- **Privacy**: `/privacy/` and `/ar/privacy/` explain site-local preferences. Google Analytics loads only on the production host after opt-in. Global Privacy Control overrides a saved grant. Audio starts only from the playback control.
- **Reporting**: See `public/.well-known/security.txt` for contact details.
- **Delivery**: Pull requests and pushes to `main` run strict TypeScript, unit tests, the production build and Chrome checks. Only the deployment job has Pages write permissions.

## SEO, AEO & GEO Discovery Endpoints

- `index.html`: Unified Schema.org `@graph` (`ProfilePage`, `Person`, `Organization`, `EducationalOrganization`, `WebSite`, `FAQPage`, `ImageObject`), `rel="me"` IndieWeb links, `hreflang`, and zero-JS crawler fallback.
- `/robots.txt`: Explicit indexing directives for major search engines and AI answer engines.
- `/llms.txt` & `/llms-full.txt`: Structured entity summary and complete bilingual dossier for generative AI search and answer engines.
- `/sitemap.xml`: XML sitemap with Google Image Sitemap entries for the official portrait, social cover, and all WebP credentials.
- `/adham-medhat.vcf`: Direct RFC vCard 3.0 download.
- `/about/`, `/credentials/`, `/ventures/`, `/press/` and their `/ar/` equivalents are static pages. The credential directory and carousel share `src/data/credentialsData.ts`.

When changing credential images, regenerate the 96×72 rail previews with `python scripts/credential-thumbnails.py` (requires Pillow and the installed npm dependencies). Commit the generated WebP files under `public/images/credential-thumbs/`. The lightbox and directory use the originals.

After replacing the portrait or changing the signature text or fonts, run `python scripts/hero-assets.py` (Pillow, fonttools, brotli) and commit the generated 768px portrait and two signature fonts. Keep the full fonts as generation inputs.

## Local Development & Verification

Prerequisites: Node.js 24, npm, and Google Chrome for browser checks. On Windows use a local checkout if TypeScript cannot enumerate sources on a UNC share.

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Start local dev server:
   ```bash
   npm run dev
   ```
3. Run TypeScript check:
   ```bash
   npm run lint
   ```
4. Run unit tests:
   ```bash
   npm test
   ```
5. Build production bundle:
   ```bash
   npm run build
   ```
6. Check the built pages in Chrome, with and without JavaScript. The test serves `dist` locally via Playwright routing and simulates the analytics script without contacting Google.
   ```bash
   npm run test:browser
   ```
