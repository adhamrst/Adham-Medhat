import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Language, UI_COPY } from '../data/coreData';
import { EditorialReveal } from './MotionPrimitives';
import { trackSelectContent } from '../utils/analytics';

export function Footer({ lang }: { lang: Language }) {
  const [year, setYear] = useState(2026);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-page py-10 sm:py-12">
      <EditorialReveal className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:gap-8 border-b border-hairline pb-6 sm:pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-editorial text-2xl font-semibold text-ink">
              {lang === 'ar' ? 'أدهم مدحت' : 'Adham Medhat'}
            </p>
            <p className="mt-1.5 text-xs text-ink-muted">{UI_COPY.footer.affiliations[lang]}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs font-medium text-ink-muted">
            <a href={lang === 'ar' ? '/ar/about/' : '/about/'} className="inline-flex min-h-11 items-center hover:text-ink">
              {lang === 'ar' ? 'عنّي' : 'About me'}
            </a>
            <a
              href="https://rstcentral.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSelectContent('adham_venture', 'footer_rst_central')}
              className="inline-flex min-h-8 items-center py-1.5 transition-colors hover:text-ink"
            >
              RST Central
            </a>
            <a
              href="https://www.horus.edu.eg"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSelectContent('adham_credential', 'footer_horus_university')}
              className="inline-flex min-h-8 items-center py-1.5 transition-colors hover:text-ink"
            >
              {lang === 'ar' ? 'جامعة حورس' : 'Horus University'}
            </a>
            <a
              href="/adham-medhat.vcf"
              download="adham-medhat.vcf"
              onClick={() => trackSelectContent('adham_contact', 'footer_vcard')}
              className="inline-flex min-h-8 items-center py-1.5 transition-colors hover:text-accent"
            >
              vCard
            </a>
            <a
              href="#analytics-preferences"
              data-analytics-preferences
              className="inline-flex min-h-8 items-center py-1.5 transition-colors hover:text-ink"
            >
              {lang === 'ar' ? 'الخصوصية والتحليلات' : 'Privacy & analytics'}
            </a>
          </div>
        </div>

        <div className="mt-5 sm:mt-6 flex flex-col items-start justify-between gap-4 text-xs text-ink-dim sm:flex-row sm:items-center">
          <p>
            © <span className="tabular-nums">{year}</span> {UI_COPY.footer.rights[lang]}
          </p>

          <a
            href="#top"
            className="inline-flex min-h-8 items-center gap-1.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-accent"
          >
            <span>{UI_COPY.footer.backToTop[lang]}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </EditorialReveal>
    </footer>
  );
}
