import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Language } from '../data/coreData';
import {
  getAnalyticsConsent,
  hasGlobalPrivacyControl,
  setAnalyticsConsent,
  watchAnalyticsConsent,
  type AnalyticsConsent,
} from '../utils/analytics';

const copy = {
  en: {
    title: 'Privacy & analytics',
    description: 'If you agree, Google Analytics measures visits and clicks on contact links.',
    allow: 'Allow Google Analytics',
    decline: 'Turn off analytics',
    enabled: 'Google Analytics is on.',
    disabled: 'Google Analytics is off.',
    pending: 'Analytics stays off until you allow it.',
    gpc: 'Analytics is off because your browser sends a Global Privacy Control signal.',
  },
  ar: {
    title: 'الخصوصية والتحليلات',
    description: 'لو وافقت، هنستخدم تحليلات Google لقياس الزيارات والضغط على روابط التواصل.',
    allow: 'السماح بتحليلات Google',
    decline: 'إيقاف التحليلات',
    enabled: 'تحليلات Google مفعّلة.',
    disabled: 'تحليلات Google متوقفة.',
    pending: 'التحليلات متوقفة لحد ما توافق.',
    gpc: 'التحليلات متوقفة لأن متصفحك يرسل إشارة التحكم العام بالخصوصية.',
  },
};

export function AnalyticsPreferences({ lang }: { lang: Language }) {
  const [consent, setConsent] = useState<AnalyticsConsent | null>(null);
  const [gpc, setGpc] = useState(false);
  const [open, setOpen] = useState(true);
  const summary = useRef<HTMLElement>(null);
  const text = copy[lang];

  useEffect(() => {
    const gpcActive = hasGlobalPrivacyControl();
    setGpc(gpcActive);
    const initial = getAnalyticsConsent();
    if (initial !== null || gpcActive) {
      setOpen(window.location.hash === '#analytics-preferences');
    }
    return watchAnalyticsConsent(setConsent);
  }, []);
  useEffect(() => {
    const openFromLink = () => {
      if (location.hash === '#analytics-preferences') setOpen(true);
    };
    openFromLink();
    window.addEventListener('hashchange', openFromLink);
    return () => window.removeEventListener('hashchange', openFromLink);
  }, []);

  function chooseAnalytics(choice: AnalyticsConsent) {
    const wasUnset = consent === null;
    setAnalyticsConsent(choice);
    setConsent(getAnalyticsConsent());
    if (wasUnset) {
      setOpen(false);
      summary.current?.focus();
    }
  }

  return (
    <section aria-label={text.title}>
      <details
        id="analytics-preferences"
        data-analytics-preferences
        open={open}
        onToggle={(event) => setOpen(event.currentTarget.open)}
        className="scroll-mt-16 border-b border-hairline bg-surface"
      >
        <summary
          ref={summary}
          className="mx-auto flex min-h-11 max-w-7xl cursor-pointer list-none items-center justify-between gap-3 rounded px-5 text-xs font-semibold text-ink marker:content-none focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-focus sm:px-6 lg:px-10 [&::-webkit-details-marker]:hidden"
        >
          {text.title}
          <ChevronDown className={`h-4 w-4 shrink-0 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </summary>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 pb-4 text-sm sm:px-6 lg:px-10">
          <div className="max-w-xl space-y-1 text-ink-muted">
            <p>{text.description}</p>
            <a href={lang === 'ar' ? '/ar/privacy/' : '/privacy/'} className="text-ink underline underline-offset-4">
              {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy policy'}
            </a>
            <p role="status">
              {gpc
                ? text.gpc
                : consent === 'granted'
                  ? text.enabled
                  : consent === 'denied'
                    ? text.disabled
                    : text.pending}
            </p>
          </div>
          {!gpc && (
            <div className="flex flex-wrap gap-2">
              {(['granted', 'denied'] as const).map((choice) => (
                <button
                  key={choice}
                  type="button"
                  aria-pressed={consent === choice}
                  onClick={() => chooseAnalytics(choice)}
                  className="min-h-11 cursor-pointer rounded-md border border-control-strong px-3 text-xs font-semibold text-ink transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-focus aria-pressed:border-accent aria-pressed:text-accent"
                >
                  {choice === 'granted' ? text.allow : text.decline}
                </button>
              ))}
            </div>
          )}
        </div>
      </details>
    </section>
  );
}
