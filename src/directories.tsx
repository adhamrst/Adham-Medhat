import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CREDENTIALS, CREDENTIAL_CATEGORIES } from './data/credentialsData';
import { SITE_ORIGIN, PUBLIC_MEDIA_ASSETS } from './data/entityConfig';
import { type Language, VENTURES } from './data/profileData';
import { About } from './about';

export const directories = ['credentials', 'ventures', 'about'] as const;
type Directory = typeof directories[number];

function Credentials({ lang }: { lang: Language }) {
  const ar = lang === 'ar';
  const groups = CREDENTIAL_CATEGORIES.filter(group => group.id !== 'all');
  return (
    <>
      <nav className="flex flex-wrap gap-x-5 border-y border-hairline py-3 text-sm text-accent">
        {groups.map(group => <a key={group.id} className="py-3" href={`#${group.id}`}>{group.label[lang]}</a>)}
      </nav>
      {groups.map(group => (
        <section id={group.id} key={group.id} className="pt-10">
          <h2 className="font-editorial mb-4 text-3xl font-semibold">{group.label[lang]}</h2>
          {CREDENTIALS.filter(item => item.categoryId === group.id).map(item => {
            const status = ar && item.year === 'In Progress' ? 'قيد الدراسة'
              : ar && item.year === 'Founder' ? 'مؤسس' : item.year;
            return (
              <details key={item.id} id={item.id} className="border-b border-hairline py-2">
                <summary className="cursor-pointer py-3 font-semibold">
                  {item.title[lang]}
                  <span className="mt-1 block text-sm font-normal text-ink-muted">
                    {item.issuer[lang]} · {status}
                  </span>
                </summary>
                <p className="max-w-2xl leading-7 text-ink-neutral">{item.description[lang]}</p>
                <div className="flex flex-wrap gap-x-6 text-sm text-accent underline underline-offset-4">
                  <a className="py-3" href={item.image}>{ar ? 'عرض الصورة' : 'View image'}</a>
                  {item.verifyUrl && <a className="py-3" href={item.verifyUrl}>
                    {ar ? 'التحقق عبر' : 'Verify on'} {item.verifyLabel?.[lang]}
                  </a>}
                </div>
              </details>
            );
          })}
        </section>
      ))}
    </>
  );
}

function Ventures({ lang }: { lang: Language }) {
  const ar = lang === 'ar';
  const stages = [
    {
      id: 'creative-design',
      title: ar ? 'من الهوية إلى ملف التصميم' : 'From identity to artwork',
      text: ar
        ? 'أبدأ بتحديد أين سيظهر الشعار. تصميم غلاف مطبوع يختلف عن تصميم علامة صغيرة على منتج. في RST Designs أجهّز الخطوط العربية واللاتينية والألوان وملفات الفيكتور بما يناسب كل استخدام.'
        : 'I start with where the mark will appear. A printed package needs different artwork from a small engraving. At RST Designs, I prepare the Arabic and Latin typography, colours and vector files for each use.',
    },
    {
      id: 'rst-central',
      title: ar ? 'من الملف إلى المنتج' : 'From artwork to production',
      text: ar
        ? 'في RST Prints نختار طريقة التنفيذ حسب الخامة والمقاس. الحفر بالليزر يعتمد على وضوح الخطوط والتباين، بينما تتيح طباعة UV DTF نقل التفاصيل الملوّنة إلى سطح المنتج.'
        : 'At RST Prints, the material and size guide the production method. Laser engraving relies on clean lines and contrast, while UV DTF transfers carry full-colour details onto the product.',
    },
  ];
  return (
    <>
      {stages.map(stage => {
        const venture = VENTURES.find(item => item.id === stage.id)!;
        return (
          <section className="grid items-center gap-6 border-t border-hairline py-9 sm:grid-cols-[32%_1fr]" key={stage.id}>
            <img src={venture.image} alt={venture.imageAlt[lang]} className="aspect-square w-full rounded-xl object-cover" />
            <div>
              <h2 className="font-editorial text-3xl font-semibold">{stage.title}</h2>
              <p className="mt-3 leading-8 text-ink-neutral">{stage.text}</p>
              {venture.externalUrl && <a href={venture.externalUrl} className="mt-3 inline-block py-3 text-accent underline underline-offset-4">{venture.externalLabel?.[lang]}</a>}
            </div>
          </section>
        );
      })}
      <p className="border-t border-hairline pt-7 leading-7">
        {ar ? 'عند طلب تنفيذ مشروع، اذكر الخامة والمقاس والكمية والموعد المطلوب.' : 'For a project enquiry, include the material, dimensions, quantity and deadline.'}
      </p>
    </>
  );
}

export function renderDirectory(page: Directory, lang: Language, template: string) {
  const ar = lang === 'ar';
  const home = ar ? '/ar/' : '/';
  const name = ar ? 'أدهم مدحت' : 'Adham Medhat';
  const credentials = page === 'credentials';
  const title = {
    about: ar ? 'قصتي مع الطب والتصميم وتأسيس RST Central' : 'Medicine, design and founding RST Central',
    credentials: ar ? 'المؤهلات والخبرات' : 'Credentials and experience',
    ventures: ar ? 'التصميم والإنتاج في RST Central' : 'Design and production at RST Central',
  }[page];
  const description = {
    about: ar ? 'أدهم مدحت يروي كيف يجمع بين دراسة الطب بجامعة حورس وتصميم الهويات البصرية والطباعة والحفر بالليزر في RST Central.'
      : 'Adham Medhat on studying medicine at Horus University and bringing visual identity design, print and laser engraving together at RST Central.',
    credentials: ar ? 'دراسة أدهم مدحت للطب بجامعة حورس، وبرامجه التدريبية وخبراته في الإدارة والتصميم والتقنية. اختر أي بند لعرض التفاصيل.'
      : 'Explore Adham Medhat’s medical studies at Horus University, training programmes and experience in management, design and technology. Expand an entry for details.',
    ventures: ar ? 'أسّس أدهم مدحت RST Central للجمع بين تصميم الهويات البصرية في RST Designs والطباعة والحفر بالليزر في RST Prints.'
      : 'Adham Medhat founded RST Central to bring visual identity design at RST Designs together with printing and laser engraving at RST Prints.',
  }[page];
  const url = `${SITE_ORIGIN}${home}${page}/`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': credentials ? 'CollectionPage' : 'WebPage',
    '@id': `${url}#page`,
    url, name: `${name} — ${title}`, description, inLanguage: lang,
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    author: { '@type': 'Person', '@id': `${SITE_ORIGIN}/#person`, name },
    about: credentials
      ? { '@id': `${SITE_ORIGIN}/#person` }
      : { '@type': 'Organization', '@id': 'https://rstcentral.com/#organization', name: 'RST Central' },
    ...(credentials && {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: CREDENTIALS.map((item, index) => ({
          '@type': 'ListItem', position: index + 1,
          name: item.title[lang], url: `${url}#${item.id}`,
        })),
      },
    }),
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name, item: `${SITE_ORIGIN}${home}` },
        { '@type': 'ListItem', position: 2, name: title, item: url },
      ],
    },
  };
  const meta = renderToStaticMarkup(<>
    {page !== 'about' && <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />}
    <title>{`${name} — ${title}`}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    <link rel="alternate" hrefLang="en" href={`${SITE_ORIGIN}/${page}/`} />
    <link rel="alternate" hrefLang="ar" href={`${SITE_ORIGIN}/ar/${page}/`} />
    <link rel="alternate" hrefLang="x-default" href={`${SITE_ORIGIN}/${page}/`} />
    <meta property="og:title" content={`${name} — ${title}`} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:type" content="website" />
    <meta property="og:image" content={`${SITE_ORIGIN}${PUBLIC_MEDIA_ASSETS.ogCover}`} />
    <meta name="twitter:card" content="summary_large_image" />
  </>);
  const body = renderToStaticMarkup(
    <main className="mx-auto max-w-4xl px-6 pb-14 sm:px-10">
      <nav className="flex justify-between border-b border-hairline py-4 font-semibold">
        <a className="py-3" href={home}>{name}</a>
        <a className="py-3 text-accent" href={`${ar ? '/' : '/ar/'}${page}/`} lang={ar ? 'en' : 'ar'}>{ar ? 'English' : 'العربية'}</a>
      </nav>
      {page === 'about' ? <About lang={lang} /> : (
        <>
          <header className="py-10 sm:py-14">
            <h1 className="font-editorial text-4xl font-semibold text-balance sm:text-5xl">{title}</h1>
            <p className="mt-4 max-w-2xl leading-8 text-ink-neutral">{description}</p>
          </header>
          {credentials ? <Credentials lang={lang} /> : <Ventures lang={lang} />}
        </>
      )}
      <a className="mt-6 inline-block rounded-lg bg-accent px-5 py-3 font-semibold text-on-accent" href={`${home}#connect`}>
        {ar ? 'تواصل مع أدهم' : 'Contact Adham'}
      </a>
      <a className="mt-6 block w-fit py-3 text-sm text-ink-muted underline underline-offset-4" href={`${home}#analytics-preferences`}>
        {ar ? 'إعدادات الخصوصية والتحليلات' : 'Privacy and analytics settings'}
      </a>
    </main>,
  );
  return template.replace('<!--metadata-->', () => meta).replace('<!--directory-->', () => body);
}
