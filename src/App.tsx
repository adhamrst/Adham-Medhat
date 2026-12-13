import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Check, Volume2 } from 'lucide-react';
import { AnimatePresence, LazyMotion, m, MotionConfig, useScroll, useSpring } from 'motion/react';
import { AnalyticsPreferences } from './components/AnalyticsPreferences';
import { FastScrollThumb } from './components/FastScrollThumb';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { EDITORIAL_EASE } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Language, UI_COPY } from './data/coreData';
import { ambientAudio } from './utils/ambientAudio';
import { buildVCardString } from './utils/portfolioLogic';

const loadMotionFeatures = () => import('./utils/motionFeatures').then((mod) => mod.default);

const JourneySection = lazy(() =>
  import('./components/JourneySection').then((module) => ({ default: module.JourneySection })),
);
const CredentialsCarousel = lazy(() =>
  import('./components/CredentialsCarousel').then((module) => ({
    default: module.CredentialsCarousel,
  })),
);
const VenturesSection = lazy(() =>
  import('./components/VenturesSection').then((module) => ({ default: module.VenturesSection })),
);
const PressSection = lazy(() =>
  import('./components/PressSection').then((module) => ({ default: module.PressSection })),
);
const SocialHubSection = lazy(() =>
  import('./components/SocialHubSection').then((module) => ({ default: module.SocialHubSection })),
);
const EntityFaqSection = lazy(() =>
  import('./components/EntityFaqSection').then((module) => ({ default: module.EntityFaqSection })),
);
const QrPassModal = lazy(() =>
  import('./components/QrPassModal').then((module) => ({ default: module.QrPassModal })),
);

type Theme = 'dark' | 'light';

export default function App({ lang }: { lang: Language }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    if (document.documentElement.dataset.theme === 'light') {
      setTheme('light');
    }
  }, []);
  const [vcardSaved, setVcardSaved] = useState(false);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [hasLoadedQrModal, setHasLoadedQrModal] = useState(false);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = nextTheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      nextTheme === 'light' ? '#F6EFDF' : '#070709',
    );
    setTheme(nextTheme);
    try {
      localStorage.setItem('adham_theme', nextTheme);
    } catch {
      // The current page keeps the selection when storage is unavailable.
    }
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  // Gracefully fade in calm ambient jazz upon first interaction if not explicitly muted
  useEffect(() => {
    const isMuted = () => {
      try {
        return sessionStorage.getItem('adham_ambient_muted') === 'true';
      } catch {
        return false;
      }
    };
    if (isMuted()) return;

    let isCleanedUp = false;

    const cleanup = () => {
      if (isCleanedUp) return;
      isCleanedUp = true;
      window.removeEventListener('click', triggerOnFirstInteraction);
      window.removeEventListener('touchend', triggerOnFirstInteraction);
      window.removeEventListener('pointerup', triggerOnFirstInteraction);
      window.removeEventListener('keydown', triggerOnFirstInteraction);
    };

    const triggerOnFirstInteraction = async (event: Event) => {
      if (event.target instanceof Element && event.target.closest('[data-analytics-preferences]')) return;
      if (isMuted()) {
        cleanup();
        return;
      }

      if (!ambientAudio.getPlayingState()) {
        const started = await ambientAudio.start();
        if (started) {
          setIsAmbientPlaying(true);
          cleanup();
        }
      } else {
        setIsAmbientPlaying(true);
        cleanup();
      }
    };

    // Mobile browsers (Safari/Chrome) accept completed gesture events (click, touchend, pointerup)
    window.addEventListener('click', triggerOnFirstInteraction, { passive: true });
    window.addEventListener('touchend', triggerOnFirstInteraction, { passive: true });
    window.addEventListener('pointerup', triggerOnFirstInteraction, { passive: true });
    window.addEventListener('keydown', triggerOnFirstInteraction, { passive: true });

    return cleanup;
  }, []);

  const handleToggleAmbient = useCallback(async () => {
    if (ambientAudio.getPlayingState()) {
      ambientAudio.stop();
      setIsAmbientPlaying(false);
      try {
        sessionStorage.setItem('adham_ambient_muted', 'true');
      } catch {}
    } else {
      try {
        sessionStorage.removeItem('adham_ambient_muted');
      } catch {}
      const started = await ambientAudio.start();
      setIsAmbientPlaying(started);
    }
  }, []);

  const handleDownloadVCard = useCallback(() => {
    const vcfPayload = buildVCardString();
    const blob = new Blob([vcfPayload], { type: 'text/vcard;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = 'adham-medhat.vcf';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    setVcardSaved(true);
    window.setTimeout(() => setVcardSaved(false), 3500);
  }, []);

  const handleOpenQrPass = useCallback(() => {
    setHasLoadedQrModal(true);
    setIsQrOpen(true);
  }, []);

  const handleCloseQrPass = useCallback(() => setIsQrOpen(false), []);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-page text-ink">
          {/* Silky spring-smoothed reading progress hairline */}
          <m.div
            aria-hidden="true"
            style={{ scaleX }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-progress-start via-accent to-progress-end"
          />

          <Navbar
            lang={lang}
            isLight={theme === 'light'}
            onToggleTheme={handleToggleTheme}
            vcardSaved={vcardSaved}
            onDownloadVCard={handleDownloadVCard}
          />
          <AnalyticsPreferences lang={lang} />
          <FastScrollThumb />
          <main>
            <HeroSection
              lang={lang}
              vcardSaved={vcardSaved}
              onDownloadVCard={handleDownloadVCard}
              isAmbientPlaying={isAmbientPlaying}
              onToggleAmbient={handleToggleAmbient}
              onOpenQrPass={handleOpenQrPass}
            />
            <Suspense fallback={<section id="journey" aria-hidden="true" className="min-h-[420px] border-b border-hairline" />}>
              <JourneySection lang={lang} />
            </Suspense>
            <Suspense fallback={<section id="credentials" aria-hidden="true" className="min-h-[520px] border-b border-hairline bg-band" />}>
              <CredentialsCarousel lang={lang} />
            </Suspense>
            <Suspense fallback={<section id="ventures" aria-hidden="true" className="min-h-[420px] border-b border-hairline" />}>
              <VenturesSection lang={lang} />
            </Suspense>
            <Suspense fallback={<section id="press" aria-hidden="true" className="min-h-[380px] border-b border-hairline" />}>
              <PressSection lang={lang} />
            </Suspense>
            <Suspense fallback={<section id="connect" aria-hidden="true" className="min-h-[420px] border-b border-hairline bg-band" />}>
              <SocialHubSection lang={lang} />
            </Suspense>
            <Suspense fallback={<section id="faq" aria-hidden="true" className="min-h-[360px] border-b border-hairline bg-page" />}>
              <EntityFaqSection lang={lang} />
            </Suspense>
          </main>
          <Footer lang={lang} />

          {/* Interactive Scannable QR Contact Pass Modal (Lazy-loaded) */}
          <Suspense fallback={null}>
            {hasLoadedQrModal && (
              <QrPassModal isOpen={isQrOpen} lang={lang} onClose={handleCloseQrPass} />
            )}
          </Suspense>

          {/* Minimal persistent compact mute control visible only after scrolling past hero */}
          <AnimatePresence>
            {isAmbientPlaying && pastHero && (
              <m.button
                type="button"
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 12 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleToggleAmbient}
                title={UI_COPY.audio.ariaPause[lang]}
                aria-label={UI_COPY.audio.ariaPause[lang]}
                className="fixed bottom-4 end-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent/65 bg-surface-inset/92 text-accent shadow-lg backdrop-blur-md transition-colors hover:border-accent-hover hover:text-accent-hover cursor-pointer"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              </m.button>
            )}
          </AnimatePresence>

          {/* Luxury Toast Notification for vCard Download */}
          <AnimatePresence>
            {vcardSaved && (
              <m.aside
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.94 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="fixed bottom-5 start-4 sm:start-8 z-50 flex items-center gap-3.5 rounded-xl border border-accent/55 bg-surface-floating/96 px-4 py-3 shadow-[0_12px_40px_color-mix(in_srgb,_var(--shadow-tint)_85%,_transparent)] backdrop-blur-xl max-w-sm sm:max-w-md pointer-events-auto"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent border border-accent/30">
                  <Check className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
                </div>
                <div className="flex-1 text-xs">
                  <p className="font-semibold text-ink">
                    {lang === 'ar' ? 'تم تنزيل بطاقة الاتصال الرسمية (.vcf)' : 'Official Contact Saved (.vcf)'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    {lang === 'ar'
                      ? 'أدهم مدحت · جاهزة للإضافة المباشرة لجهات اتصال هاتفك'
                      : 'Adham Medhat · Ready to import to your phone contacts'}
                  </p>
                </div>
              </m.aside>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
