import { ChevronDown } from 'lucide-react';
import { ENTITY_FAQS, Language, UI_COPY } from '../data/profileData';
import { EditorialReveal, LineMaskReveal } from './MotionPrimitives';

interface EntityFaqSectionProps {
  lang: Language;
}

export function EntityFaqSection({ lang }: EntityFaqSectionProps) {
  const home = lang === 'ar' ? '/ar/' : '/';
  return (
    <section
      id="faq"
      className="scroll-mt-16 border-b border-hairline bg-page py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="text-xs font-medium tracking-wide text-accent">
                {UI_COPY.faq.kicker[lang]}
              </p>
            </EditorialReveal>
            <LineMaskReveal delay={0.06}>
              <h2 className="font-editorial mt-2.5 sm:mt-3 text-balance text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">
                {UI_COPY.faq.heading[lang]}
              </h2>
            </LineMaskReveal>
            <EditorialReveal delay={0.12}>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-7 text-ink-muted">
                {UI_COPY.faq.lead[lang]}
              </p>
            </EditorialReveal>
          </div>

          <EditorialReveal delay={0.14} className="lg:col-span-7">
            <div className="space-y-3">
              {ENTITY_FAQS.map((item, idx) => (
                <details key={item.id} name="profile-faq" open={idx === 0}
                  className="group rounded-2xl border border-control bg-surface-inset transition-colors hover:border-edge-raised open:border-accent/55 open:bg-surface">
                  <summary className="cursor-pointer list-none rounded-2xl px-5 py-4 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="flex items-center gap-3 text-sm font-semibold text-ink sm:text-base">
                      <span aria-hidden="true" className="font-editorial tabular-nums text-ink-subtle group-open:text-accent">
                        0{idx + 1}.
                      </span>
                      <span>{item.question[lang]}</span>
                      <ChevronDown aria-hidden="true" className="ms-auto h-4 w-4 shrink-0 text-accent motion-safe:transition-transform group-open:rotate-180" />
                    </h3>
                  </summary>
                  <div className="border-t border-hairline/70 px-5 py-4 text-sm leading-7 sm:px-6 sm:py-5">
                    <p className="text-ink-body">{item.answer[lang]}</p>
                    <a className="mt-1 inline-block py-2 font-semibold text-accent underline underline-offset-4"
                      href={item.reference.path.startsWith('/') ? item.reference.path : home + item.reference.path}>
                      {item.reference.label[lang]}
                    </a>
                  </div>
                </details>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
