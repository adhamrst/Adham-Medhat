import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Language, UI_COPY } from '../data/profileData';
import { EditorialReveal } from './MotionPrimitives';
import {
  getAnalyticsConsent,
  hasGlobalPrivacyControl,
  setAnalyticsConsent,
  trackSelectContent,
  watchAnalyticsConsent,
  type AnalyticsConsent,
} from '../utils/analytics';

const consentCopy = {
  en: {
    title: 'Privacy & analytics',
    description: 'Optional Google Analytics helps measure visits and interactions. You can change your choice here any time.',
    allow: 'Allow analytics',
    decline: 'Keep analytics off',
    enabled: 'Analytics is on.',
    disabled: 'Analytics is off.',
    gpc: 'Analytics is off because your browser sends a Global Privacy Control signal.',
  },
  ar: {
    title: 'الخصوصية والتحليلات',
    description: 'تساعد تحليلات Google الاختيارية في قياس الزيارات والتفاعلات. يمكنك تغيير اختيارك هنا في أي وقت.',
    allow: 'السماح بالتحليلات',
    decline: 'إيقاف التحليلات',
    enabled: 'التحليلات مفعّلة.',
    disabled: 'التحليلات متوقفة.',
    gpc: 'التحليلات متوقفة لأن متصفحك يرسل إشارة التحكم العام بالخصوصية.',
  },
};

export function Footer({ lang }: { lang: Language }) {
  const year = new Date().getFullYear();
  const [consent, setConsent] = useState(getAnalyticsConsent);
  const copy = consentCopy[lang];
  const gpc = hasGlobalPrivacyControl();

  useEffect(() => watchAnalyticsConsent(setConsent), []);

  const chooseAnalytics = (choice: AnalyticsConsent) => {
    setAnalyticsConsent(choice);
    setConsent(getAnalyticsConsent());
  };

  return (
    <footer className="bg-[#070709] py-10 sm:py-12">
      <EditorialReveal className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:gap-8 border-b border-[#242731] pb-6 sm:pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-editorial text-2xl font-semibold text-[#F4F3EF]">
              {lang === 'ar' ? 'أدهم مدحت' : 'Adham Medhat'}
            </p>
            <p className="mt-1.5 text-xs text-[#9D9FA8]">{UI_COPY.footer.affiliations[lang]}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-xs font-medium text-[#9D9FA8]">
            <a
              href="https://rstcentral.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSelectContent('adham_venture', 'footer_rst_central')}
              className="transition-colors hover:text-[#F4F3EF]"
            >
              RST Central
            </a>
            <a
              href="https://www.horus.edu.eg"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSelectContent('adham_credential', 'footer_horus_university')}
              className="transition-colors hover:text-[#F4F3EF]"
            >
              {lang === 'ar' ? 'جامعة حورس' : 'Horus University'}
            </a>
            <a
              href="/adham-medhat.vcf"
              download="adham-medhat.vcf"
              onClick={() => trackSelectContent('adham_contact', 'footer_vcard')}
              className="transition-colors hover:text-[#D4A853]"
            >
              vCard
            </a>
          </div>
        </div>

        <section aria-labelledby="analytics-heading" className="border-b border-[#242731] py-5 text-sm text-[#9D9FA8]">
          <h2 id="analytics-heading" className="font-semibold text-[#F4F3EF]">{copy.title}</h2>
          <p className="mt-1">{copy.description}</p>
          <p className="mt-1" role="status">
            {gpc ? copy.gpc : consent === 'granted' ? copy.enabled : copy.disabled}
          </p>
          {!gpc && (
            <div className="mt-2 flex flex-wrap gap-2">
              {(['granted', 'denied'] as const).map((choice) => (
                <button
                  key={choice}
                  type="button"
                  aria-pressed={consent === choice}
                  onClick={() => chooseAnalytics(choice)}
                  className="min-h-11 rounded-md border border-[#444753] px-3 text-xs font-semibold text-[#F4F3EF] transition-colors hover:border-[#D4A853] focus-visible:outline-2 focus-visible:outline-[#D4A853] aria-pressed:border-[#D4A853] aria-pressed:text-[#D4A853]"
                >
                  {choice === 'granted' ? copy.allow : copy.decline}
                </button>
              ))}
            </div>
          )}
        </section>
        <div className="mt-5 sm:mt-6 flex flex-col items-start justify-between gap-4 text-xs text-[#858894] sm:flex-row sm:items-center">
          <p>
            © <span className="tabular-nums">{year}</span> {UI_COPY.footer.rights[lang]}
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9D9FA8] transition-colors hover:text-[#D4A853]"
          >
            <span>{UI_COPY.footer.backToTop[lang]}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </EditorialReveal>
    </footer>
  );
}
