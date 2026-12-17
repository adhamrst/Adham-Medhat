import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  GalleryHorizontal,
  LayoutGrid,
  Link2,
  Maximize2,
  Pause,
  Play,
  Search,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { SITE_ORIGIN } from '../data/entityConfig';
import {
  CREDENTIAL_CATEGORIES,
  CREDENTIALS,
  LINKEDIN_CERTIFICATIONS_URL,
} from '../data/credentialsData';
import type { CredentialCategoryId, CredentialItem, Language } from '../data/coreData';
import { UI_COPY } from '../data/coreData';
import {
  calculateTiltAngles,
  filterCredentialsByCategory,
  getCarouselCardTransform,
  searchCredentials,
  TiltResult,
} from '../utils/portfolioLogic';
import { EDITORIAL_EASE, EditorialReveal, LineMaskReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { trackSelectContent } from '../utils/analytics';
import { useDialogFocus } from '../utils/useDialogFocus';

const DEFAULT_TILT: TiltResult = { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 };
const allCredentials = CREDENTIALS;

export function CredentialsCarousel({ lang }: { lang: Language }) {
  const [selectedCategory, setSelectedCategory] = useState<CredentialCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('carousel');
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isAutoplayEnabled, setIsAutoplayEnabled] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);
  const [tilt, setTilt] = useState<TiltResult>(DEFAULT_TILT);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [copiedCertLink, setCopiedCertLink] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const hasAppliedDeepLink = useRef(false);

  const visibleCredentials = useMemo(() => {
    const byCategory = filterCredentialsByCategory(allCredentials, selectedCategory);
    return searchCredentials(byCategory, searchQuery);
  }, [selectedCategory, searchQuery]);

  const total = visibleCredentials.length;
  const safeActiveIndex = total > 0 ? activeIndex % total : 0;
  const isRtl = lang === 'ar';

  const lightboxIndex = useMemo(() => {
    if (!lightboxId) return null;
    const idx = allCredentials.findIndex((c) => c.id === lightboxId);
    return idx >= 0 ? idx : null;
  }, [lightboxId]);
  const lightboxPanel = useDialogFocus(lightboxIndex !== null);

  // Open lightbox automatically if ?cert=<id> deep-link is present on mount
  useEffect(() => {
    if (hasAppliedDeepLink.current || typeof window === 'undefined') return;
    hasAppliedDeepLink.current = true;
    const certParam = new URLSearchParams(window.location.search).get('cert')?.trim();
    if (!certParam) return;
    const credentialId = certParam === 'micro-mba-transcript' ? 'micro-mba' : certParam;
    if (allCredentials.some((credential) => credential.id === credentialId)) {
      setLightboxId(credentialId);
      setIsZoomed(false);
    }
  }, []);

  // Lock body scroll while Lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxIndex]);

  const handleCategoryChange = (categoryId: CredentialCategoryId) => {
    setSelectedCategory(categoryId);
    setActiveIndex(0);
    setTilt(DEFAULT_TILT);
  };

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setSlideDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
    setTilt(DEFAULT_TILT);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setSlideDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
    setTilt(DEFAULT_TILT);
  }, [total]);

  useEffect(() => {
    setIsAutoplayEnabled(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (!sectionRef.current || !('IntersectionObserver' in window)) {
      setIsOnScreen(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting));
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOnScreen || viewMode !== 'carousel' || !isAutoplayEnabled || isPausedByInteraction || lightboxIndex !== null || total <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isOnScreen, viewMode, isAutoplayEnabled, isPausedByInteraction, lightboxIndex, total]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxId(null);
        setIsZoomed(false);
      } else if (event.key === 'ArrowRight') {
        const nextIdx = (lightboxIndex + 1) % allCredentials.length;
        setLightboxId(allCredentials[nextIdx].id);
        setIsZoomed(false);
      } else if (event.key === 'ArrowLeft') {
        const prevIdx = (lightboxIndex - 1 + allCredentials.length) % allCredentials.length;
        setLightboxId(allCredentials[prevIdx].id);
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (isRtl) goPrev();
      else goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (isRtl) goNext();
      else goPrev();
    }
  };

  const handleActiveCardMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt(
      calculateTiltAngles(
        event.clientX - rect.left,
        event.clientY - rect.top,
        rect.width,
        rect.height,
        7,
      ),
    );
  };

  const handleTouchStart = (clientX: number) => {
    touchStartX.current = clientX;
    setIsPausedByInteraction(true);
  };

  const handleTouchEnd = (clientX: number) => {
    if (touchStartX.current !== null) {
      const delta = clientX - touchStartX.current;
      if (Math.abs(delta) > 36) {
        if (delta < 0) {
          if (isRtl) goPrev();
          else goNext();
        } else {
          if (isRtl) goNext();
          else goPrev();
        }
      }
    }
    touchStartX.current = null;
    setIsPausedByInteraction(false);
  };

  const activeCredential: CredentialItem | null = visibleCredentials[safeActiveIndex] ?? null;
  const lightboxCredential: CredentialItem | null =
    lightboxIndex !== null ? allCredentials[lightboxIndex] : null;

  const handleCopyCertLink = async (certId: string) => {
    const shareUrl = `${SITE_ORIGIN}${lang === 'ar' ? '/ar/' : '/'}?cert=${encodeURIComponent(certId)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Fallback gracefully
    }
    setCopiedCertLink(true);
    window.setTimeout(() => setCopiedCertLink(false), 2000);
  };

  return (
    <section
      id="credentials"
      ref={sectionRef}
      className="scroll-mt-16 border-b border-hairline bg-band py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Header + Clean Visitor Playback Controls (Owner button hidden unless unlocked) */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <EditorialReveal>
              <p className="text-xs font-medium tracking-wide text-accent">
                {UI_COPY.credentials.kicker[lang]}
              </p>
            </EditorialReveal>
            <LineMaskReveal delay={0.06}>
              <h2 className="font-editorial mt-2.5 sm:mt-3 text-balance text-3xl font-semibold leading-tight text-ink sm:text-5xl">
                {UI_COPY.credentials.heading[lang]}
              </h2>
            </LineMaskReveal>
            <EditorialReveal delay={0.12}>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-7 text-ink-muted">
                {UI_COPY.credentials.lead[lang]}
              </p>
              <a href={lang === 'ar' ? '/ar/credentials/' : '/credentials/'} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
                {lang === 'ar' ? 'تصفّح دليل المؤهلات والخبرات' : 'Browse credentials and experience'}
              </a>
            </EditorialReveal>
          </div>

          <EditorialReveal delay={0.16} className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* View Mode Switcher: Full Grid Gallery vs 3D Executive Carousel */}
            <div
              role="group"
              aria-label={lang === 'ar' ? 'طريقة عرض الشهادات' : 'Credentials display mode'}
              className="inline-flex items-center rounded-lg border border-control bg-surface p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-accent text-on-accent'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'معرض شامل' : 'Grid'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('carousel')}
                aria-pressed={viewMode === 'carousel'}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'carousel'
                    ? 'bg-accent text-on-accent'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <GalleryHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'سلايدر 3D' : 'Carousel'}</span>
              </button>
            </div>

            {viewMode === 'carousel' ? (
              <>
                <button
                  type="button"
                  onClick={() => setIsAutoplayEnabled((prev) => !prev)}
                  aria-pressed={!isAutoplayEnabled}
                  aria-label={
                    isAutoplayEnabled
                      ? UI_COPY.credentials.autoplayPause[lang]
                      : UI_COPY.credentials.autoplayPlay[lang]
                  }
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-control bg-surface px-3.5 text-xs font-medium text-ink-warm transition-colors hover:border-accent hover:text-ink whitespace-nowrap cursor-pointer"
                >
                  {isAutoplayEnabled ? (
                    <Pause className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isAutoplayEnabled
                      ? UI_COPY.credentials.autoplayPause[lang]
                      : UI_COPY.credentials.autoplayPlay[lang]}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={UI_COPY.credentials.prevLabel[lang]}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-control bg-surface text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
                  >
                    <ChevronLeft className={`h-5 w-5 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={UI_COPY.credentials.nextLabel[lang]}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-control bg-surface text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
                  >
                    <ChevronRight
                      className={`h-5 w-5 ${isRtl ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </>
            ) : (
              <div className="hidden sm:inline-flex items-center px-3 py-1 rounded-lg border border-hairline bg-surface text-xs font-medium text-accent">
                <span>
                  {total} {lang === 'ar' ? 'اعتمادات معروضة' : 'Credentials'}
                </span>
              </div>
            )}
          </EditorialReveal>
        </div>

        {/* Filter Bar + Search + Direct LinkedIn Link */}
        <EditorialReveal
          delay={0.18}
          className="mt-6 sm:mt-8 border-y border-hairline py-3.5 sm:py-4"
        >
          <search className="flex flex-col gap-3">
            <div
              role="group"
              aria-label={lang === 'ar' ? 'تصفية الشهادات حسب المجال' : 'Filter credentials by discipline'}
              className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 md:flex-wrap md:overflow-visible"
            >
              {CREDENTIAL_CATEGORIES.map((category) => {
                const isSelected = category.id === selectedCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleCategoryChange(category.id)}
                    aria-pressed={isSelected}
                    className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-accent text-on-accent font-semibold'
                        : 'bg-surface text-ink-muted border border-control hover:border-edge-hover hover:text-ink'
                    }`}
                  >
                    {category.label[lang]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              {/* Instant Credential Search */}
              <div className="relative w-full sm:w-80">
                <Search
                  className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setActiveIndex(0);
                    setTilt(DEFAULT_TILT);
                  }}
                  placeholder={UI_COPY.credentials.searchPlaceholder[lang]}
                  aria-label={UI_COPY.credentials.searchPlaceholder[lang]}
                  className="h-9 w-full rounded-lg border border-control bg-surface ps-8 pe-8 text-xs text-ink placeholder:text-ink-placeholder focus:border-accent focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveIndex(0);
                    }}
                    aria-label={UI_COPY.credentials.clearSearch[lang]}
                    className="absolute end-2 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <a
                href={LINKEDIN_CERTIFICATIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSelectContent('adham_credential', 'linkedin_all_certifications')}
                className="inline-flex min-h-8 items-center gap-1.5 py-1.5 text-xs font-semibold text-accent transition-colors hover:text-accent-hover whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.credentials.viewAllLinkedin[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </search>
        </EditorialReveal>

        {/* VIEW CONDITIONAL: EMPTY STATE vs GRID vs 3D CAROUSEL */}
        {total === 0 ? (
          <EditorialReveal delay={0.2} className="mt-8">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-hairline bg-surface px-6 py-16 text-center">
              <Search className="h-8 w-8 text-accent/80" aria-hidden="true" />
              <p className="font-editorial mt-4 text-2xl font-semibold text-ink">
                {UI_COPY.credentials.emptyTitle[lang]}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setActiveIndex(0);
                }}
                className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg border border-accent/60 bg-accent/12 px-4 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-on-accent cursor-pointer"
              >
                {UI_COPY.credentials.emptyReset[lang]}
              </button>
            </div>
          </EditorialReveal>
        ) : viewMode === 'grid' ? (
          <EditorialReveal delay={0.2} className="mt-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCredentials.map((credential, idx) => (
                <m.div
                  key={credential.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-2.5 sm:p-3 transition-all duration-300 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/5"
                >
                  <div>
                    {/* Media Thumbnail with Quick Lightbox Trigger */}
                    <button
                      type="button"
                      onClick={() => {
                        trackSelectContent('adham_credential', credential.id);
                        setLightboxId(credential.id);
                        setIsZoomed(false);
                      }}
                      aria-label={`${UI_COPY.credentials.inspectButton[lang]}: ${credential.title[lang]}`}
                      className="relative aspect-[1.38/1] w-full overflow-hidden rounded-xl bg-gradient-to-b from-media-start via-surface-inset to-media-end flex items-center justify-center p-2 sm:p-2.5 cursor-pointer block text-start"
                    >
                      <ResilientImage
                        src={credential.image}
                        alt={credential.imageAlt[lang]}
                        fallbackLabel={credential.title.en}
                        loading="lazy"
                        className="h-full w-full object-contain rounded-md shadow-[0_4px_20px_color-mix(in_srgb,_var(--shadow-tint)_65%,_transparent)] ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-[1.01]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                      <div className="absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[#242731] bg-[#070709]/85 px-2.5 py-1 text-xs font-medium text-[#F4F3EF] backdrop-blur-sm">
                        <Maximize2 className="h-3 w-3 text-[#D4A853]" aria-hidden="true" />
                        <span>{UI_COPY.credentials.inspectButton[lang]}</span>
                      </div>

                      <div className="absolute bottom-2.5 start-3 inline-flex items-center rounded-md bg-[#070709]/85 px-2 py-0.5 text-[10px] font-medium text-[#D4A853] backdrop-blur-sm border border-[#242731]">
                        {credential.category[lang]}
                      </div>
                    </button>

                    {/* Metadata Header */}
                    <div className="px-2 pt-3.5 pb-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-accent truncate">
                          {credential.issuer[lang]}
                        </span>
                        <span className="text-[11px] tabular-nums text-ink-muted shrink-0">
                          {credential.year}
                        </span>
                      </div>

                      <h3 className="font-editorial mt-1.5 text-xl font-semibold leading-snug text-ink group-hover:text-accent transition-colors">
                        {credential.title[lang]}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-ink-muted line-clamp-3">
                        {credential.description[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom: Identity Alignment & LinkedIn Direct Link */}
                  <div className="mt-3 flex items-center justify-between gap-2.5 border-t border-hairline/70 px-2 pt-3 text-[11px]">
                    <span className="min-w-0 flex-1 text-ink-dim truncate">{credential.issuedTo}</span>
                    {credential.verifyUrl && (
                      <a
                        href={credential.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackSelectContent('adham_credential', `verify:${credential.id}`)}
                        className="inline-flex items-center gap-1 font-semibold text-ink-soft hover:text-accent transition-colors shrink-0"
                      >
                        <ShieldCheck className="h-3 w-3 text-accent" aria-hidden="true" />
                        <span>{credential.verifyLabel?.[lang] ?? (lang === 'ar' ? 'تحقق' : 'Verify')}</span>
                      </a>
                    )}
                    <a
                      href={credential.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSelectContent('adham_credential', `linkedin:${credential.id}`)}
                      className="inline-flex items-center gap-1 font-semibold text-accent hover:text-accent-hover transition-colors shrink-0"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </m.div>
              ))}
            </div>
          </EditorialReveal>
        ) : activeCredential ? (
          <>
            {/* MOBILE UNIFIED SHOWCASE (< md) */}
            <EditorialReveal delay={0.2} className="mt-6 md:hidden">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={UI_COPY.credentials.kicker[lang]}
            onTouchStart={(e) => handleTouchStart(e.touches[0].clientX)}
            onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0].clientX)}
            className="relative overflow-hidden rounded-2xl border border-hairline bg-surface"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={`${activeCredential.id}-${lang}`}
                initial={{ opacity: 0, x: slideDirection * (isRtl ? -26 : 26) }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: slideDirection * (isRtl ? 26 : -26) }}
                transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              >
                <button
                  type="button"
                  onClick={() => {
                    trackSelectContent('adham_credential', activeCredential.id);
                    setLightboxId(activeCredential.id);
                    setIsZoomed(false);
                  }}
                  aria-label={`${UI_COPY.credentials.inspectButton[lang]}: ${activeCredential.title[lang]}`}
                  className="group block w-full text-start cursor-pointer"
                >
                  <span className="relative aspect-[1.38/1] w-full overflow-hidden bg-gradient-to-b from-media-start via-surface-inset to-media-end flex items-center justify-center p-2 sm:p-2.5">
                    <ResilientImage
                      src={activeCredential.image}
                      alt={activeCredential.imageAlt[lang]}
                      fallbackLabel={activeCredential.title.en}
                      loading="lazy"
                      className="h-full w-full object-contain rounded-md shadow-[0_4px_20px_color-mix(in_srgb,_var(--shadow-tint)_65%,_transparent)] ring-1 ring-white/10"
                    />
                    <span className="absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[#242731] bg-[#070709]/85 px-2.5 py-1.5 text-xs font-medium text-[#F4F3EF] backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5 text-[#D4A853]" aria-hidden="true" />
                      <span>{UI_COPY.credentials.inspectButton[lang]}</span>
                    </span>
                  </span>

                  <span className="block p-5">
                    <span className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                      <span className="truncate font-medium text-accent">
                        {activeCredential.issuer[lang]}
                      </span>
                      <span className="shrink-0 tabular-nums">
                        {String(safeActiveIndex + 1).padStart(2, '0')} /{' '}
                        {String(total).padStart(2, '0')}
                      </span>
                    </span>

                    <span className="block font-editorial mt-2 text-2xl font-semibold leading-snug text-ink">
                      {activeCredential.title[lang]}
                    </span>

                    <span className="block mt-2.5 text-xs leading-6 text-ink-muted">
                      {activeCredential.description[lang]}
                    </span>

                    <span className="mt-4 flex items-center justify-between border-t border-hairline pt-3 text-[11px] text-ink-body">
                      <span>{activeCredential.issuedTo}</span>
                      <span className="tabular-nums text-accent">{activeCredential.year}</span>
                    </span>
                  </span>
                </button>
              </m.div>
            </AnimatePresence>
          </div>
        </EditorialReveal>

        {/* DESKTOP UNIFIED SHOWCASE (md+) */}
        <EditorialReveal delay={0.2} className="hidden md:block">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={UI_COPY.credentials.kicker[lang]}
            tabIndex={0}
            onKeyDown={handleStageKeyDown}
            onMouseEnter={() => setIsPausedByInteraction(true)}
            onMouseLeave={() => {
              setIsPausedByInteraction(false);
              setTilt(DEFAULT_TILT);
            }}
            onFocus={() => setIsPausedByInteraction(true)}
            onBlur={() => setIsPausedByInteraction(false)}
            onTouchStart={(e) => handleTouchStart(e.touches[0].clientX)}
            onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0].clientX)}
            className="carousel-stage relative mt-8 flex h-[560px] w-full items-center justify-center overflow-hidden rounded-2xl border border-hairline bg-surface-inset px-4 py-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            {visibleCredentials.map((credential, index) => {
              const cardTransform = getCarouselCardTransform(index, safeActiveIndex, total, isRtl);
              // Keep one hidden neighbour on either side for the slide transition.
              if (Math.abs(cardTransform.offset) > 2) return null;
              const isFront = cardTransform.isActive;
              const outerTransform = `translate3d(${cardTransform.translateXPercent}%, 0, ${cardTransform.translateZPx}px) rotateY(${cardTransform.rotateYDeg}deg) scale(${cardTransform.scale})`;

              return (
                <div
                  key={credential.id}
                  aria-hidden={!cardTransform.isVisible}
                  inert={!cardTransform.isVisible ? true : undefined}
                  style={{
                    transform: outerTransform,
                    opacity: cardTransform.opacity,
                    zIndex: cardTransform.zIndex,
                    pointerEvents: cardTransform.isVisible ? 'auto' : 'none',
                  }}
                  className="carousel-card-3d absolute w-full max-w-[460px] lg:max-w-[480px]"
                >
                  <div
                    onMouseMove={isFront ? handleActiveCardMove : undefined}
                    onMouseLeave={isFront ? () => setTilt(DEFAULT_TILT) : undefined}
                    style={
                      isFront
                        ? {
                            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                          }
                        : undefined
                    }
                    className={`tilt-surface relative overflow-hidden rounded-2xl border bg-surface-card transition-colors ${
                      isFront
                        ? 'border-accent/70 shadow-[0_28px_70px_-24px_color-mix(in_srgb,_var(--shadow-tint)_85%,_transparent)]'
                        : 'border-control hover:border-edge-hover'
                    }`}
                  >
                    {isFront ? (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 opacity-70"
                        style={{
                          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, color-mix(in srgb, var(--accent) 13%, transparent), transparent 55%)`,
                        }}
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 bg-surface-inset/65 backdrop-blur-[1.5px] transition-opacity duration-300"
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        if (isFront) {
                          trackSelectContent('adham_credential', credential.id);
                          setLightboxId(credential.id);
                          setIsZoomed(false);
                        } else {
                          setActiveIndex(index);
                          setTilt(DEFAULT_TILT);
                        }
                      }}
                      aria-label={
                        isFront
                          ? `${UI_COPY.credentials.inspectButton[lang]}: ${credential.title[lang]}`
                          : credential.title[lang]
                      }
                      className="group block w-full text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-focus"
                      tabIndex={cardTransform.isVisible ? 0 : -1}
                    >
                      <span className="relative aspect-[1.38/1] w-full overflow-hidden bg-gradient-to-b from-media-start via-surface-inset to-media-end flex items-center justify-center p-2 sm:p-2.5">
                        <ResilientImage
                          src={credential.image}
                          alt={credential.imageAlt[lang]}
                          fallbackLabel={credential.title.en}
                          loading="lazy"
                          className="h-full w-full object-contain rounded-md shadow-[0_4px_20px_color-mix(in_srgb,_var(--shadow-tint)_65%,_transparent)] ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-[1.01]"
                        />
                        {isFront && (
                          <span className="absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[#242731] bg-[#070709]/85 px-2.5 py-1.5 text-xs font-medium text-[#F4F3EF] backdrop-blur-sm">
                            <Maximize2 className="h-3.5 w-3.5 text-[#D4A853]" aria-hidden="true" />
                            <span>{UI_COPY.credentials.inspectButton[lang]}</span>
                          </span>
                        )}
                      </span>

                      <span className="block p-5 sm:p-6">
                        <span className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                          <span className="font-medium text-accent">
                            {credential.category[lang]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate max-w-[200px]">{credential.issuer[lang]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{credential.year}</span>
                        </span>

                        <span className="font-editorial mt-2 text-xl sm:text-2xl font-semibold text-ink line-clamp-2">
                          {credential.title[lang]}
                        </span>

                        <span className="block mt-3 border-t border-hairline pt-3 text-xs font-medium text-ink-body truncate">
                          {credential.issuedTo}
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </EditorialReveal>

        {/* Unified Bottom Strip: Active Description + Compact Thumbnail Jump Rail */}
        <div className="mt-5 sm:mt-6 flex flex-col gap-5">
          <div className="hidden md:flex items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm leading-6 text-ink-body">
                {activeCredential.description[lang]}
              </p>
              <p className="mt-1 text-xs text-ink-dim">
                {UI_COPY.credentials.entityAlignmentNote[lang]}
              </p>
            </div>
            <span className="shrink-0 text-xs font-medium text-accent tabular-nums">
              {String(safeActiveIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <div
            role="group"
            aria-label={lang === 'ar' ? 'التنقل السريع بين الشهادات' : 'Quick jump between certificates'}
            className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-1"
          >
            {visibleCredentials.map((item, idx) => {
              const isSelected = idx === safeActiveIndex;
              return (
                <button
                  key={`thumb-${item.id}`}
                  type="button"
                  aria-pressed={isSelected}
                  data-selected={isSelected ? 'true' : undefined}
                  onClick={() => {
                    setSlideDirection(idx >= safeActiveIndex ? 1 : -1);
                    setActiveIndex(idx);
                    setTilt(DEFAULT_TILT);
                  }}
                  className={`group flex shrink-0 items-center gap-2.5 rounded-lg border p-1.5 pe-3 text-start transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-accent bg-surface-selected'
                      : 'border-control bg-surface-panel hover:border-edge-hover hover:bg-surface-hover'
                  }`}
                >
                  <span className="h-9 w-12 shrink-0 overflow-hidden rounded bg-page">
                    <ResilientImage
                      src={`/images/credential-thumbs/${item.image.split('/').pop()}`}
                      alt=""
                      width={96}
                      height={72}
                      fallbackLabel={item.title.en}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="max-w-[140px]">
                    <span
                      className={`block truncate text-xs font-medium ${
                        isSelected ? 'text-ink' : 'text-ink-muted'
                      }`}
                    >
                      {item.title[lang]}
                    </span>
                    <span className="block truncate text-[10px] text-ink-caption tabular-nums">{item.year}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </>
    ) : null}
      </div>

      {/* Fullscreen High-Resolution Lightbox Modal */}
      <AnimatePresence>
        {lightboxCredential && lightboxIndex !== null && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/92 p-3 sm:p-8 backdrop-blur-md"
            onClick={() => {
              setLightboxId(null);
              setIsZoomed(false);
            }}
          >
            <m.div
              ref={lightboxPanel}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-hairline bg-surface-panel"
            >
              <div className="flex items-center justify-between gap-4 border-b border-hairline px-4 py-3.5 sm:px-7 sm:py-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <span className="font-semibold text-accent tabular-nums">
                      {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                      {String(allCredentials.length).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{lightboxCredential.issuer[lang]}</span>
                  </div>
                  <h3
                    id="credential-lightbox-title"
                    className="font-editorial truncate text-lg font-semibold text-ink sm:text-2xl"
                  >
                    {lightboxCredential.title[lang]}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyCertLink(lightboxCredential.id)}
                    aria-label={copiedCertLink ? UI_COPY.credentials.copiedCertLink[lang] : UI_COPY.credentials.copyCertLink[lang]}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-control bg-surface-elevated px-3 text-xs font-medium text-ink transition-colors hover:border-accent cursor-pointer"
                  >
                    {copiedCertLink ? (
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    ) : (
                      <Link2 className="h-4 w-4 text-accent" aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">
                      {copiedCertLink
                        ? UI_COPY.credentials.copiedCertLink[lang]
                        : UI_COPY.credentials.copyCertLink[lang]}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsZoomed((z) => !z)}
                    aria-label={isZoomed ? UI_COPY.credentials.lightboxZoomOut[lang] : UI_COPY.credentials.lightboxZoomIn[lang]}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-control bg-surface-elevated px-3 text-xs font-medium text-ink transition-colors hover:border-accent cursor-pointer"
                  >
                    {isZoomed ? (
                      <ZoomOut className="h-4 w-4 text-accent" aria-hidden="true" />
                    ) : (
                      <ZoomIn className="h-4 w-4 text-accent" aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">
                      {isZoomed
                        ? UI_COPY.credentials.lightboxZoomOut[lang]
                        : UI_COPY.credentials.lightboxZoomIn[lang]}
                    </span>
                  </button>

                  <button
                    type="button"
                    data-dialog-focus
                    onClick={() => {
                      setLightboxId(null);
                      setIsZoomed(false);
                    }}
                    aria-label={UI_COPY.credentials.lightboxClose[lang]}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-control bg-surface-elevated text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
                <div className="flex items-center justify-center overflow-auto bg-page p-4 sm:p-6 lg:col-span-7">
                  <div
                    className={`transition-transform duration-300 ${
                      isZoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                    }`}
                    onClick={() => setIsZoomed((z) => !z)}
                  >
                    <ResilientImage
                      src={lightboxCredential.image}
                      alt={lightboxCredential.imageAlt[lang]}
                      fallbackLabel={lightboxCredential.title.en}
                      loading="eager"
                      className="max-h-[54vh] w-full rounded-xl object-contain"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between border-t border-hairline p-5 sm:p-6 lg:col-span-5 lg:border-s lg:border-t-0">
                  <div>
                    <p className="text-xs font-medium text-accent">
                      {lightboxCredential.category[lang]}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-ink-body">
                      {lightboxCredential.description[lang]}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-hairline pt-4">
                      {lightboxCredential.highlights[lang].map((point, idx) => (
                        <li key={point} className="flex items-baseline gap-3 text-sm text-ink-soft">
                          <span className="font-editorial text-sm font-semibold text-accent tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      {lightboxCredential.verifyUrl && (
                        <a
                          href={lightboxCredential.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackSelectContent('adham_credential', `verify_lightbox:${lightboxCredential.id}`)
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent hover:bg-accent/20 transition-colors"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {lightboxCredential.verifyLabel
                              ? (lang === 'ar'
                                  ? `التحقق الرسمي (${lightboxCredential.verifyLabel.ar})`
                                  : `Verify Credential (${lightboxCredential.verifyLabel.en})`)
                              : (lang === 'ar' ? 'التحقق الرسمي من الشهادة' : 'Verify Official Credential')}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={lightboxCredential.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackSelectContent('adham_credential', `linkedin_lightbox:${lightboxCredential.id}`)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
                      >
                        <span>{UI_COPY.credentials.viewAllLinkedin[lang]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                    </div>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-hairline pt-5">
                    <div>
                      <p className="text-xs font-semibold text-ink">
                        {lightboxCredential.issuedTo}
                      </p>
                      <p className="mt-1 text-xs text-ink-dim">
                        {UI_COPY.credentials.entityAlignmentNote[lang]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          const prevIdx =
                            (lightboxIndex - 1 + allCredentials.length) % allCredentials.length;
                          setLightboxId(allCredentials[prevIdx].id);
                          setIsZoomed(false);
                        }}
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-control px-3.5 text-xs font-medium text-ink transition-colors hover:border-accent cursor-pointer"
                      >
                        <ChevronLeft className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
                        <span>{UI_COPY.credentials.prevLabel[lang]}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const nextIdx = (lightboxIndex + 1) % allCredentials.length;
                          setLightboxId(allCredentials[nextIdx].id);
                          setIsZoomed(false);
                        }}
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-control px-3.5 text-xs font-medium text-ink transition-colors hover:border-accent cursor-pointer"
                      >
                        <span>{UI_COPY.credentials.nextLabel[lang]}</span>
                        <ChevronRight className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
