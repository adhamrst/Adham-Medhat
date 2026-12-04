import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Language } from '../data/profileData';
import {
  getAnalyticsConsent,
  hasAggregateAnalytics,
  hasGlobalPrivacyControl,
  setAnalyticsConsent,
  watchAnalyticsConsent,
  type AnalyticsConsent,
} from '../utils/analytics';

const copy = {
  en: {
    title: 'Privacy & analytics',
    description: 'Optional Google Analytics measures visits and interactions such as clicks on contact links.',
    aggregate: 'Cloudflare measures overall traffic without cookies. You can turn off both services below.',
    aggregateOff: 'Cloudflare aggregate analytics is off.',
    allow: 'Allow Google Analytics',
    decline: 'Turn off analytics',
    enabled: 'Google Analytics is on.',
    disabled: 'Google Analytics is off.',
    gpc: 'Analytics is off because your browser sends a Global Privacy Control signal.',
  },
  ar: {
    title: 'الخصوصية والتحليلات',
    description: 'تحليلات Google اختيارية وتساعد في قياس الزيارات والتفاعلات، زي الضغط على روابط التواصل.',
    aggregate: 'تقيس Cloudflare الزيارات بشكل إجمالي من غير ملفات تعريف الارتباط. يمكنك إيقاف الخدمتين من هنا.',
    aggregateOff: 'التحليلات الإجمالية عبر Cloudflare متوقفة.',
    allow: 'السماح بتحليلات Google',
    decline: 'إيقاف التحليلات',
    enabled: 'تحليلات Google مفعّلة.',
    disabled: 'تحليلات Google متوقفة.',
    gpc: 'التحليلات متوقفة لأن متصفحك يرسل إشارة التحكم العام بالخصوصية.',
  },
};

export function AnalyticsPreferences({ lang }: { lang: Language }) {
  const [consent, setConsent] = useState(getAnalyticsConsent);
  const [open, setOpen] = useState(() => getAnalyticsConsent() === null);
  const summary = useRef<HTMLElement>(null);
  const text = copy[lang];
  const gpc = hasGlobalPrivacyControl();

  useEffect(() => watchAnalyticsConsent(setConsent), []);
  useEffect(() => {
    const openFromLink = () => {
      if (location.hash === '#analytics-preferences') setOpen(true);
    };
    openFromLink();
    window.addEventListener('hashchange', openFromLink);
    return () => window.removeEventListener('hashchange', openFromLink);
  }, []);

  function chooseAnalytics(choice: AnalyticsConsent) {
    setAnalyticsConsent(choice);
    setConsent(getAnalyticsConsent());
    if (consent === null) {
      setOpen(false);
      summary.current?.focus();
    }
  }

  return (
    <details
      id="analytics-preferences"
      data-analytics-preferences
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      className="scroll-mt-16 border-b border-[#242731] bg-[#101115]"
    >
      <summary
        ref={summary}
        className="mx-auto flex min-h-11 max-w-7xl cursor-pointer list-none items-center justify-between gap-3 rounded px-5 text-xs font-semibold text-[#F4F3EF] marker:content-none focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D4A853] sm:px-6 lg:px-10 [&::-webkit-details-marker]:hidden"
      >
        {text.title}
        <ChevronDown className={`h-4 w-4 shrink-0 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </summary>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 pb-4 text-sm sm:px-6 lg:px-10">
        <div className="max-w-xl space-y-1 text-[#9D9FA8]">
          <p>{text.description}</p>
          {hasAggregateAnalytics && !gpc && <p>{consent === 'denied' ? text.aggregateOff : text.aggregate}</p>}
          <p role="status">{gpc ? text.gpc : consent === 'granted' ? text.enabled : text.disabled}</p>
        </div>
        {!gpc && (
          <div className="flex flex-wrap gap-2">
            {(['granted', 'denied'] as const).map((choice) => (
              <button
                key={choice}
                type="button"
                aria-pressed={consent === choice}
                onClick={() => chooseAnalytics(choice)}
                className="min-h-11 cursor-pointer rounded-md border border-[#444753] px-3 text-xs font-semibold text-[#F4F3EF] transition-colors hover:border-[#D4A853] focus-visible:outline-2 focus-visible:outline-[#D4A853] aria-pressed:border-[#D4A853] aria-pressed:text-[#D4A853]"
              >
                {choice === 'granted' ? text.allow : text.decline}
              </button>
            ))}
          </div>
        )}
      </div>
    </details>
  );
}
