import React from 'react';
import { PUBLIC_MEDIA_ASSETS, SITE_ORIGIN } from './data/entityConfig';
import type { Language } from './data/coreData';

export function About({ lang }: { lang: Language }) {
  const ar = lang === 'ar';
  const home = ar ? '/ar/' : '/';
  const name = ar ? 'أدهم مدحت' : 'Adham Medhat';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${SITE_ORIGIN}${home}about/`,
    inLanguage: lang,
    name: ar ? 'عن أدهم مدحت' : 'About Adham Medhat',
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_ORIGIN}/#person`,
      name,
      alternateName: ar ? 'Adham Medhat' : 'أدهم مدحت',
      url: `${SITE_ORIGIN}${home}`,
      image: `${SITE_ORIGIN}${PUBLIC_MEDIA_ASSETS.curated.founderProfileWebp}`,
    },
  };
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />
      <header className="grid items-center gap-7 py-10 sm:grid-cols-[1fr_34%] sm:gap-12 sm:py-14">
        <div>
          <p className="text-sm font-semibold text-accent">{ar ? 'عنّي' : 'About me'}</p>
          <h1 className="font-editorial mt-3 text-5xl font-semibold sm:text-6xl" aria-label={schema.name}>{name}</h1>
          <p className="mt-5 text-lg leading-8 text-ink-neutral">
            {ar
              ? 'أنا طالب طب بشري في جامعة حورس بدمياط الجديدة، ومؤسس RST Central. شغلي في التصميم بيبدأ على الشاشة وبيكمل لحد ما الفكرة تبقى مطبوعة أو محفورة على منتج.'
              : 'I study medicine at Horus University in New Damietta, Egypt, and I founded RST Central. My design work starts on screen and continues through to the finished print or engraving.'}
          </p>
        </div>
        <img src={PUBLIC_MEDIA_ASSETS.curated.founderProfileWebp} alt={name} width={768} height={768}
          className="w-full max-w-xs rounded-2xl" />
      </header>
      <div className="space-y-9 border-t border-hairline py-9 leading-8 text-ink-neutral [&_h2]:mb-3 [&_h2]:text-balance [&_h2]:text-2xl sm:[&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:text-ink">
        <section>
          <h2>{ar ? 'من قاعة المحاضرات' : 'A habit from medical school'}</h2>
          <p>
            {ar
              ? 'دراسة الطب بتعوّدني أسأل: إيه الدليل اللي عندي، وإيه اللي لسه محتاج أتأكد منه؟ في التصميم، السؤال ده بياخد شكل بسيط. لو الشعار واضح على شاشة كبيرة، هل الاسم هيفضل مقروء لما نحفره على مساحة صغيرة؟'
              : 'Studying medicine keeps bringing me back to one question: what do I know, and what do I still need to check? In the studio, that can be as simple as asking whether a name that looks clear on a large screen will still be legible in a small engraving.'}
          </p>
        </section>
        <section>
          <h2>{ar ? 'من التصميم للتنفيذ' : 'From design to production'}</h2>
          <p>
            {ar
              ? 'أحيانًا تغيير بسيط في سُمك الخط أو المسافة بين الحروف بيفرق في النتيجة النهائية. في RST Central جمعت RST Designs وRST Prints، وبقدر أتابع الهوية من اختيار الخطوط العربية والإنجليزية لحد الطباعة والحفر بالليزر.'
              : 'A small change in line weight or letter spacing can make the difference. With RST Designs and RST Prints together under RST Central, I can follow an identity from the choice of Arabic and Latin lettering through to printing and laser engraving.'}
          </p>
        </section>
        <section>
          <h2>{ar ? 'إدارة الشغل' : 'Running the business'}</h2>
          <p>
            {ar
              ? 'مع كل مشروع فيه قرارات تانية جنب التصميم: هنستخدم إيه، والتكلفة كام، وإمتى نقدر نسلّم؟ بجانب دراسة الطب، أتممت برنامج Micro MBA في الإدارة الاستراتيجية بجامعة حورس، بواقع ٩٠ ساعة تدريبية شملت التخطيط المالي وإدارة المشروعات.'
              : 'Every project also involves decisions about materials, cost and delivery. Alongside my medical studies, I completed a 90-hour Micro MBA in Strategic Management at Horus University, covering financial planning and project management.'}
          </p>
        </section>
      </div>
      <nav className="flex flex-wrap gap-x-6 border-t border-hairline pt-3 text-sm font-semibold text-accent underline underline-offset-4">
        <a className="py-3" href={`${home}ventures/`}>{ar ? 'التصميم والإنتاج' : 'Design and production'}</a>
        <a className="py-3" href={`${home}credentials/`}>{ar ? 'المؤهلات والخبرات' : 'Credentials and experience'}</a>
        <a className="py-3" href={`${home}press/`}>{ar ? 'الملف الصحفي' : 'Press kit'}</a>
      </nav>
    </article>
  );
}
