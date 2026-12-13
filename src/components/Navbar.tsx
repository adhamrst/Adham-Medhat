import { useEffect, useRef, useState } from 'react';
import { Check, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { Language, UI_COPY } from '../data/coreData';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface NavbarProps {
  lang: Language;
  isLight: boolean;
  onToggleTheme: () => void;
  vcardSaved: boolean;
  onDownloadVCard: () => void;
}

export function Navbar({ lang, isLight, onToggleTheme, vcardSaved, onDownloadVCard }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const menuButton = useRef<HTMLButtonElement>(null);

  const navItems = [
    { href: '#journey', id: 'journey', label: UI_COPY.nav.journey[lang] },
    { href: '#credentials', id: 'credentials', label: UI_COPY.nav.credentials[lang] },
    { href: '#ventures', id: 'ventures', label: UI_COPY.nav.ventures[lang] },
    { href: '#press', id: 'press', label: UI_COPY.nav.press[lang] },
    { href: '#connect', id: 'connect', label: UI_COPY.nav.connect[lang] },
  ];

  useEffect(() => {
    const sectionIds = ['journey', 'credentials', 'ventures', 'press', 'connect'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0,
      },
    );

    const observed = new Set<Element>();
    const syncSections = () => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    syncSections();
    const mainEl = document.querySelector('main');
    const mutationObserver = mainEl
      ? new MutationObserver(() => syncSections())
      : null;
    if (mainEl && mutationObserver) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    const handleScroll = () => {
      if (window.scrollY < 240) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape' && mobileMenuOpen) {
          setMobileMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
      className="sticky top-0 z-40 border-b border-hairline/90 bg-page/88 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:gap-6 lg:px-10">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
        >
          {lang === 'ar' ? 'أدهم مدحت' : 'Adham Medhat'}
        </a>

        {/* Zone 2: Premium Segmented Navigation with spring layoutId gliding indicator */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-1 lg:gap-1.5 rounded-full border border-hairline/80 bg-surface-hover/80 p-1 backdrop-blur-md"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-2 lg:px-4 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent/15 border border-accent/40 light:border-accent shadow-[0_0_12px_color-mix(in_srgb,_var(--accent)_12%,_transparent)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Contact, theme, and mobile menu */}
        <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
          <m.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onDownloadVCard}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-on-accent transition-colors duration-200 hover:bg-accent-hover whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-strong"
          >
            {vcardSaved ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{vcardSaved ? UI_COPY.nav.vcardSaved[lang] : UI_COPY.nav.vcard[lang]}</span>
          </m.button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isLight}
            aria-label={lang === 'ar' ? 'الوضع الفاتح' : 'Light mode'}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-control text-accent transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer"
          >
            {isLight ? <Moon className="size-[18px]" aria-hidden="true" /> : <Sun className="size-[18px]" aria-hidden="true" />}
          </button>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen
                ? lang === 'ar'
                  ? 'إغلاق القائمة'
                  : 'Close navigation menu'
                : lang === 'ar'
                  ? 'فتح القائمة'
                  : 'Open navigation menu'
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-control text-ink transition-colors hover:border-accent md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.nav
            id="mobile-navigation-drawer"
            aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="border-t border-hairline bg-surface-inset/98 px-5 py-4 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item, idx) => (
                <m.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: lang === 'ar' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  {item.label}
                </m.a>
              ))}
              <button
                type="button"
                onClick={() => {
                  onDownloadVCard();
                  setMobileMenuOpen(false);
                }}
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{vcardSaved ? UI_COPY.nav.vcardSaved[lang] : UI_COPY.nav.vcard[lang]}</span>
              </button>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
