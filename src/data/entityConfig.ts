/**
 * Central Production Entity & Drop-In Media Configuration
 *
 * DROP-IN REPLACEMENT GUIDE (Zero code changes needed for images):
 * Replace any image inside `/public/images/` using the exact filename below
 * and push to GitHub — GitHub Pages automatically updates the live site,
 * OpenGraph share cards, Google Image Sitemap, and vCard.
 *
 * OPTIONAL CUSTOM RST CENTRAL SVG LOGO:
 * Drop your official vector logo into `/public/images/rst-central-logo.svg`
 * and change `customRstLogoUrl` below from `null` to `'/images/rst-central-logo.svg'`.
 */

export const SITE_ORIGIN = 'https://adham.rstcentral.com';

export const PUBLIC_MEDIA_ASSETS = {
  portrait: '/images/adham-medhat-portrait.jpg',
  portraitWebp: '/images/adham-medhat-portrait.webp',
  ogCover: '/images/adham-medhat-og-cover.jpg',
  certMicroMba: '/images/certificates/adham-medhat-micro-mba-horus-university.webp',
  certGraphicDesign: '/images/adham-medhat-graphic-design-certification.webp',
  certMedical: '/images/adham-medhat-medical-studies-horus-university.webp',
  ventureRst: '/images/rst-central-fabrication-venture.webp',
  ventureDesign: '/images/adham-medhat-visual-identity-studio.webp',
  press3030Magazine: '/images/adham-medhat-30-30-magazine-feature.jpg',
  curated: {
    keynoteSpeaker: '/images/adham-medhat-keynote-speaker.jpg',
    ventureOperationsWorkshop: '/images/adham-medhat-venture-operations-workshop.jpg',
    academicCredentialHonor: '/images/adham-medhat-academic-credential-honor.jpg',
    techneSummit: '/images/adham-medhat-techne-summit.jpg',
    founderProfile: '/images/adham-medhat-founder-profile.jpg',
    founderProfileWebp: '/images/adham-medhat-founder-profile.webp',
  },
  /**
   * Official RST Central Logo (downloaded from official portal)
   */
  customRstLogoUrl: '/images/rst-central-logo.webp' as string | null,

  /**
   * Verified High-Authority Certificates (Optimized WebP)
   */
  certificates: {
    microMba: '/images/certificates/adham-medhat-micro-mba-horus-university.webp',
    mckinseyForward: '/images/certificates/adham-medhat-mckinsey-forward-2026.webp',
    generativeAiMicrosoft: '/images/certificates/adham-medhat-generative-ai-career-essentials-microsoft.webp',
    digitalMarketingGoogle: '/images/certificates/adham-medhat-digital-marketing-google-iab.webp',
    globalBankingHsbc: '/images/certificates/adham-medhat-global-banking-markets-hsbc.webp',
    sqlHackerrank: '/images/certificates/adham-medhat-sql-database-assessment-hackerrank.webp',
    englishEfset: '/images/certificates/adham-medhat-english-c1-advanced-efset.webp',
    freelancingKkux: '/images/certificates/adham-medhat-freelancing-kkux-hsoub.webp',
    centralBankEgypt: '/images/certificates/adham-medhat-banking-financial-central-bank-egypt.webp',
    sellingOnlineHp: '/images/certificates/adham-medhat-selling-online-hp-life.webp',
    socialMediaHp: '/images/certificates/adham-medhat-social-media-marketing-hp-life.webp',
    icdlEdraak: '/images/certificates/adham-medhat-icdl-base-specialization-edraak.webp',
    medicalOrganizerHorus: '/images/certificates/adham-medhat-medical-conference-organizer-horus-university.webp',
    medicalHonorHorus: '/images/certificates/adham-medhat-medical-conference-honor-horus-university.webp',
    medicalAttendanceHorus: '/images/certificates/adham-medhat-medical-conference-attendance-horus-university.webp',
    futureMedicineMansoura: '/images/certificates/adham-medhat-future-medicine-conference-mansoura-national-university.webp',
    researchWorkshopShokeir: '/images/certificates/adham-medhat-medical-research-ethics-workshop-prof-shokeir.webp',
    videoPremiereM3aarf: '/images/certificates/adham-medhat-adobe-premiere-video-editing-m3aarf.webp',
    imageGenGoogleCloud: '/images/certificates/adham-medhat-generative-ai-image-generation-google-cloud.webp',
    aiCareerAsean: '/images/certificates/adham-medhat-ai-career-readiness-asean-foundation.webp',
    medicalConference2ndHorus: '/images/certificates/adham-medhat-medical-conference-2nd-annual-horus-university.webp',
    medicalConference2ndOrganizerHorus: '/images/certificates/adham-medhat-horus-university-2nd-student-medical-conference-organizer-2026.webp',
    elingeniumInternship: '/images/certificates/adham-medhat-creative-agency-internship-elingenium.webp',
  },
} as const;

/**
 * Public profiles for the person and RST Central organizations.
 *
 * Verified live Crunchbase, Wikidata Q-IDs, and legacy-name authority URLs
 * matching `index.html` Schema.org JSON-LD `sameAs` for Google Knowledge Graph & AI search engines.
 */
export const ENTITY_AUTHORITY_PROFILES = {
  crunchbasePersonUrl: 'https://www.crunchbase.com/person/adham-medhat' as string,
  crunchbaseOrgUrl: 'https://www.crunchbase.com/organization/rst-central' as string,
  crunchbaseRstPrintsUrl: 'https://www.crunchbase.com/organization/rst-prints' as string,
  crunchbaseRstDesignsUrl: 'https://www.crunchbase.com/organization/rst-designs' as string,
  wikidataPersonUrl: 'https://www.wikidata.org/wiki/Q141600726' as string,
  wikidataOrgUrl: 'https://www.wikidata.org/wiki/Q141600698' as string,
  wikidataRstPrintsUrl: 'https://www.wikidata.org/wiki/Q141600763' as string,
  wikidataRstDesignsUrl: 'https://www.wikidata.org/wiki/Q141600774' as string,
  gravatarPersonUrl: 'https://gravatar.com/adhamrst' as string,
  theOrgPersonUrl: 'https://theorg.com/org/rst-central/person/adham-medhat' as string,
  theOrgOrgUrl: 'https://theorg.com/org/rst-central' as string,
} as const;
