import { useState } from 'react';
import { ArrowUpRight, Calendar, ChevronDown, ChevronUp, Newspaper, PenLine, Quote } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { Language, PRESS_FEATURES, UI_COPY } from '../data/profileData';
import { EDITORIAL_EASE, EditorialReveal, LineMaskReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface PressSectionProps {
  lang: Language;
}

export function PressSection({ lang }: PressSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(PRESS_FEATURES[0]?.id ?? null);

  return (
    <section
      id="press"
      className="scroll-mt-16 border-b border-hairline py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <EditorialReveal>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-accent">
              <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{UI_COPY.press.kicker[lang]}</span>
            </p>
          </EditorialReveal>
          <LineMaskReveal delay={0.06}>
            <h2 className="font-editorial mt-2.5 sm:mt-3 text-balance text-3xl font-semibold leading-tight text-ink sm:text-5xl">
              {UI_COPY.press.heading[lang]}
            </h2>
          </LineMaskReveal>
          <EditorialReveal delay={0.12}>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-7 text-ink-muted">
              {UI_COPY.press.lead[lang]}
            </p>
            <a href={lang === 'ar' ? '/ar/press/' : '/press/'} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4">
              {lang === 'ar' ? 'الملف الصحفي والصورة الشخصية' : 'Press kit and portrait'}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </EditorialReveal>
        </div>

        {/* Editorial Feature Spread */}
        <div className="mt-8 sm:mt-12 space-y-6">
          {PRESS_FEATURES.map((feature) => {
            const isExpanded = expandedId === feature.id;

            return (
              <EditorialReveal key={feature.id} delay={0.14}>
                <article className="grid grid-cols-1 items-start gap-7 rounded-2xl border border-hairline bg-surface p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10 transition-colors hover:border-edge-subtle">
                  {/* Visual Column: Magazine Post Artwork */}
                  <div className="lg:col-span-5">
                    <a
                      href={feature.articleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${feature.outlet} — ${feature.headline[lang]}`}
                      className="group relative block overflow-hidden rounded-xl border border-hairline bg-surface-inset transition-colors hover:border-accent/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                    >
                      <ResilientImage
                        src={feature.image}
                        alt={feature.imageAlt[lang]}
                        fallbackLabel={feature.outlet}
                        loading="lazy"
                        width={1024}
                        height={1024}
                        className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </a>
                  </div>

                  {/* Editorial Story Column */}
                  <div className="flex flex-col justify-between lg:col-span-7">
                    {/* Publication Meta Pills */}
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-semibold text-accent">
                        {feature.outlet}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-inset px-3 py-1 text-ink-muted">
                        <PenLine className="h-3 w-3 text-accent" aria-hidden="true" />
                        <span>
                          {UI_COPY.press.byLabel[lang]} {feature.author[lang]}
                        </span>
                      </span>
                      <time
                        dateTime={feature.dateIso}
                        className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-inset px-3 py-1 text-ink-muted"
                      >
                        <Calendar className="h-3 w-3 text-accent" aria-hidden="true" />
                        <span>{feature.dateLabel[lang]}</span>
                      </time>
                    </div>

                    {/* Headline & Lead Summary */}
                    <h3 className="font-editorial mt-4 text-balance text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                      {feature.headline[lang]}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] leading-7 text-ink-neutral">
                      {feature.summary[lang]}
                    </p>

                    {/* Expandable Brief & Pull Quote */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <m.div
                          id={`press-brief-${feature.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 space-y-4 border-t border-hairline pt-5">
                            <div>
                              <h4 className="text-xs font-semibold tracking-wide text-accent">
                                {UI_COPY.press.highlightsHeading[lang]}
                              </h4>
                              <ul className="mt-2.5 space-y-2">
                                {feature.highlights[lang].map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-2.5 text-xs sm:text-sm leading-6 text-ink-muted"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <blockquote className="rounded-xl border border-hairline bg-surface-inset p-4 sm:p-5">
                              <div className="flex items-start gap-3">
                                <Quote
                                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                                  aria-hidden="true"
                                />
                                <p className="text-xs sm:text-sm italic leading-relaxed text-ink-quote">
                                  "{feature.quote[lang]}"
                                </p>
                              </div>
                            </blockquote>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>

                    {/* Action Row */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <m.a
                        href={feature.articleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-strong"
                      >
                        <span>{UI_COPY.press.readFeature[lang]}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </m.a>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`press-brief-${feature.id}`}
                        onClick={() =>
                          setExpandedId((prev) => (prev === feature.id ? null : feature.id))
                        }
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-control bg-surface-inset px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink transition-colors hover:border-edge-raised hover:bg-surface-elevated cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      >
                        <span>
                          {isExpanded
                            ? UI_COPY.press.toggleBriefClose[lang]
                            : UI_COPY.press.toggleBriefOpen[lang]}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-accent" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-accent" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
