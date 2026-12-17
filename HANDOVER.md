# Adham Medhat — Official Personal Entity & Portfolio
## AAA-Class Master Handover & Mission Control Document

> **Live Production Domain:** [https://adham.rstcentral.com/](https://adham.rstcentral.com/)  
> **Repository:** `batata-source/Adham-Medhat` (Branch: `main`)  
> **Hosting & CI/CD:** 100% Free on GitHub Pages via GitHub Actions (`.github/workflows/deploy-pages.yml`)  
> **Zero Vercel Quota / Zero Costs Forever**

---

## 1. Core Identity & Entity Specifications
* **Primary Name:** Adham Medhat (أدهم مدحت)
* **Full Legal Name:** Adham Ahmed Medhat (أدهم أحمد مدحت)
* **Social handles:** `@adhamrst` (LinkedIn, Telegram, YouTube, GitHub), `@adham_rst` (Instagram), `@adhamrstt` (Facebook). WhatsApp is the RST Central business line.
* **Primary Academic Track:**
  * **Horus University — Faculty of Medicine** (دمياط الجديدة - جامعة حورس).
  * **Status:** Active Undergraduate Student / MBBS Candidate (قيد الدراسة الأكاديمية والسريرية — طالب مقيد).
  * **Placement Rule:** MUST always be placed at the **END** of the credentials list under `Academic Studies (Medicine)`, never at the top as a graduated doctor.
* **Executive Credentials:**
   * **Micro MBA Program** — Horus University ETC (90 training hours, issued April 1, 2026).
  * **Visual Identity & Graphic Design Professional Certification** (Verified on LinkedIn).
  * **Strategic Marketing & Commercial Growth** (Horus University Executive Track).
  * **Brand Architecture & Editorial Typography** (LinkedIn Archive).
* **Flagship Venture:**
  * **RST Central** (`https://rstcentral.com` & `https://socials.rstcentral.com`).
  * Operational Umbrella: **RST Prints** (B2B Luxury Print Manufacturing & Laser Engraving) + **RST Designs** (Vector Asset Marketplace & Brand Systems).
  * Official Business WhatsApp Bot: `+1 (202) 978-0356`.

---

## 2. Aesthetic Doctrine & AAA-Class Standards
* **Aesthetic Mood:** Dark Luxury Editorial, Swiss Typographic Precision, Quiet Wealth, Architectural Restraint.
* **Color Palette (Tokens):**
  * Deep Obsidian Background: `#070709`
  * Secondary Surfaces: `#0D0E13` / `#101115`
  * Hairline Borders: `#242731`
  * Warm Accent (Champagne Gold): `#D4A853` (Hover: `#E8C478`)
  * Text Primaries: `#F4F3EF` / Secondary: `#9D9FA8` / Muted: `#858894`
* **Typography:**
  * Display / Headings: `Cormorant Garamond` (Serif elegance, 2.5x body scale)
  * Body & UI: `Plus Jakarta Sans` (Geometric modernist clarity)
  * Arabic: `IBM Plex Sans Arabic`
* **Anti-Slop Hard Rules:**
  * **Zero emoji** anywhere in UI or copy. Use Lucide icons or pure typography.
  * **No monospace fonts** in display elements.
  * **All 8 Interactive States** on interactive components (Default, Hover, Focus-Visible, Active, Disabled, Loading, Error, Selected).
  * **Mobile-First Responsive Base** (fluid down to 320px).

---

## 3. Credentials & Certificates Architecture
* **Dual Display Mode:**
  1. **Full Grid Gallery (`LayoutGrid`)**: Responsive 3-column cards with quick Lightbox zoom, discipline tags, and direct LinkedIn credential link.
  2. **3D Executive Carousel (`GalleryHorizontal`)**: 3D tilt perspective with mouse-tracking glare, jump-rail thumbnails, and autoplay controls.
* **Interactive Lightbox Modal**: High-res inspection with 125% zoom toggle, keyboard arrow navigation, and ESC to dismiss.
* **Categories Supported:**
  * `Business & Finance` (Horus University ETC Micro MBA 90h Official Diploma, Micro MBA 12-Module Academic Transcript, Google/IAB Digital Marketing, HSBC Global Banking, Central Bank of Egypt EBI, HP LIFE Selling Online, HP LIFE Social Media, EF SET C1 Advanced).
  * `AI & Engineering` (Microsoft & LinkedIn Generative AI, ASEAN Foundation & LinkedIn AI Career Readiness, HackerRank SQL CTO Certified, Google Cloud Image Gen, Edraak ICDL Base Specialization).
  * `Design & Media` (Visual Identity & Graphic Design, Elingenium Creative Agency Summer Internship Vol.3, M3aarf Adobe Premiere Pro, Brand Architecture).
  * `Ventures` (KKUx & Hsoub Freelancing, RST Central Leadership, E-Commerce & Precision Fabrication).
  * `Academic Studies (Medicine)` (Strictly placed at the END: Horus University Medical Conference Organizer & Letter of Commendation from Dean, Horus University 2nd Annual Medical Student Conference 2026, 1st Annual Attendance, Mansoura National University Scientific Conference, Prof. Ahmed Shokeir Research Methodology Workshop, and MBBS Current Undergraduate Track).
* **Ingested & Optimized WebP Assets:**
  * All 21 high-authority credentials converted to lightweight, ultra-crisp WebP under `/public/images/certificates/` (~35KB-160KB per cert).
  * Official Portrait converted to WebP (`/public/images/adham-medhat-portrait.webp`, ~51KB) and optimized progressive JPEG (~122KB, 93% bandwidth saving).
   * Micro MBA certificate and transcript. The certificate identifies the training center as accredited by the Supreme Council of Universities.
  * Modern EF SET Certificate rendered from vector PDF showcasing sleek graphic breakdown (68/100, C2 Listening 76, B2 Reading 59, URL: `cert.efset.org/TerEUU`).

---

## 4. Current File Structure
* `index.html` — Rich SEO, Knowledge Graph Schema.org JSON-LD, FAQ Schema for AI search engines, noscript crawlers fallback.
* `src/data/entityConfig.ts` — Drop-in image config, WebP certificate asset map, & RST Central official branding.
* `src/data/coreData.ts` — Core types, above-the-fold identity metrics, and shared UI copy.
* `src/data/credentialsData.ts` — Full bilingual credentials dataset loaded lazily by `CredentialsCarousel`.
* `src/data/profileData.ts` — Pillars, ventures, press features, social links, and FAQ data.
* `src/components/CredentialsCarousel.tsx` — Dual Grid / 3D Slider display engine with Lightbox and 6-discipline filter bar.
* `src/components/HeroSection.tsx` — Editorial hero with magnetic CTAs, 3D tilt portrait effects, clean unoccluded studio portrait, and social fan.
* `src/components/AnimatedSignature.tsx` — Bilingual live SVG handwritten gold signature (Aref Ruqaa in Arabic, Pinyon Script in English) with viewport scroll trigger and automatic periodic loop.
* `src/components/Navbar.tsx` — 3-zone Top Bar Contract, audio controller, language switcher.
* `src/components/VenturesSection.tsx` — RST Central flagship interactive spotlight.
* `src/components/SocialHubSection.tsx` — Unified `@adhamrst` connection hub & US concierge WhatsApp bot composer.
* `src/entry-server.tsx` & `scripts/prerender.mjs` — Build-time React 19 `renderToPipeableStream` SSG pre-renderer injecting static HTML for `/` and `/ar/` into `dist/`.
* `public/CNAME` — `adham.rstcentral.com`.
* `public/images/adham-medhat-og-cover.jpg` — Production 1200x630 Executive Social Identity Card featuring studio portrait, credentials, and gold signature.
* `public/images/certificates/` — Production-grade WebP certificates.

---

## 5. Next Immediate Upgrades (AAA-Class Experience)
1. **Static Pre-rendering / SSG (`hydrateRoot`) — [COMPLETED]**:
   - `/` (`dist/index.html`) and `/ar/` (`dist/ar/index.html`) are pre-rendered at build time via `src/entry-server.tsx` (`renderToPipeableStream`) and `scripts/prerender.mjs`, and hydrated on the client via `hydrateRoot` in `src/main.tsx`.
   - SSR/hydration guards are in place across `App.tsx`, `AnalyticsPreferences.tsx`, `AnimatedSignature.tsx`, `Footer.tsx`, `HeroSection.tsx`, `CredentialsCarousel.tsx`, and `utils/analytics.ts`.
2. **Audio & Asset Polish**: Optionally compress `public/audio/calm-jazz.mp3` (~2.09 MB) via `ffmpeg` and optionally prune unreferenced legacy assets (`public/images/adham-medhat-og-cover.png`, `public/fonts/diwani.woff2`, `public/fonts/diwani-bent.woff2`, `src/assets/images/`) once confirmed no external backups rely on them.
3. **Interactive Magnetic Hover & Smooth Cursor Spotlight**: Subtle cursor follower glow reflecting off golden borders.
4. **Kinetic Typography & Staggered Reveal**: Enhancing MotionPrimitives transitions for ultra-luxurious feel.
