import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PUBLIC_MEDIA_ASSETS, SITE_ORIGIN } from './data/entityConfig';
import { PRESS_FEATURES, type Language } from './data/profileData';

export function renderPressKit(lang: Language) {
  const ar = lang === 'ar';
  const home = ar ? '/ar/' : '/';
  const name = ar ? 'أدهم مدحت' : 'Adham Medhat';
  const bio = ar
    ? 'أدهم مدحت مؤسس RST Central وطالب طب بشري بجامعة حورس في دمياط الجديدة، مصر. يجمع في عمله بين تصميم الهويات البصرية وتنفيذها، من إعداد ملفات التصميم في RST Designs إلى الطباعة والحفر بالليزر في RST Prints.'
    : 'Adham Medhat is the founder of RST Central and a medical student at Horus University in New Damietta, Egypt. His work connects visual identity design with production, from preparing artwork at RST Designs to printing and laser engraving at RST Prints.';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: `${SITE_ORIGIN}${home}press/`,
    inLanguage: lang,
    name: ar ? 'الملف الصحفي لأدهم مدحت' : 'Adham Medhat press kit',
    about: { '@id': `${SITE_ORIGIN}/#person` },
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    hasPart: PRESS_FEATURES.map(item => ({
      '@type': 'Article', url: item.articleUrl, headline: item.headline[lang],
      datePublished: item.dateIso, author: { '@type': 'Person', name: item.author[lang] },
      publisher: { '@type': 'Organization', name: item.outlet },
    })),
  };
  return renderToStaticMarkup(
    <main className="mx-auto max-w-5xl px-6 pb-16 sm:px-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />
      <nav className="flex items-center justify-between border-b border-hairline py-4 font-semibold">
        <a className="py-3" href={home}>{name}</a>
        <a className="py-3 text-accent" href={ar ? '/press/' : '/ar/press/'} lang={ar ? 'en' : 'ar'}>{ar ? 'English' : 'العربية'}</a>
      </nav>
      <header className="grid items-center gap-8 py-10 sm:grid-cols-[1fr_30%] sm:py-16">
        <div>
          <p className="text-sm font-semibold text-accent">{ar ? 'الملف الصحفي' : 'Press kit'}</p>
          <h1 className="font-editorial mt-3 text-5xl font-semibold sm:text-6xl" aria-label={ar ? `الملف الصحفي: ${name}` : `${name} — Press kit`}>{name}</h1>
          <p className="mt-5 max-w-xl leading-8 text-ink-neutral">{bio}</p>
          <a className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-accent px-5 font-semibold text-on-accent" href={`${home}#connect`}>
            {ar ? 'تواصل للاستفسارات الصحفية' : 'Media enquiries'}
          </a>
        </div>
        <figure>
          <img src={PUBLIC_MEDIA_ASSETS.portraitWebp} width="1440" height="1439" className="w-full rounded-2xl" alt={name} />
          <figcaption><a download href={PUBLIC_MEDIA_ASSETS.portrait} className="inline-flex min-h-11 items-center text-sm text-accent underline underline-offset-4">
            {ar ? 'تحميل الصورة الشخصية (JPG)' : 'Download portrait (JPG)'}
          </a></figcaption>
        </figure>
      </header>
      <section className="border-t border-hairline pt-8">
        <h2 className="font-editorial text-3xl font-semibold">{ar ? 'تغطيات صحفية مختارة' : 'Selected coverage'}</h2>
        {PRESS_FEATURES.map(item => (
          <article className="mt-6" key={item.id}>
            <p className="text-sm text-ink-muted"><bdi>{item.outlet}</bdi> · {item.author[lang]} · <time dateTime={item.dateIso}>{item.dateLabel[lang]}</time></p>
            <h3 className="mt-3 text-lg font-semibold text-accent underline underline-offset-4"><a href={item.articleUrl}>{item.headline[lang]}</a></h3>
          </article>
        ))}
      </section>
      <a className="mt-6 block w-fit py-3 text-sm text-ink-muted underline underline-offset-4" href={`${home}#analytics-preferences`}>
        {ar ? 'إعدادات الخصوصية والتحليلات' : 'Privacy and analytics settings'}
      </a>
    </main>,
  );
}
