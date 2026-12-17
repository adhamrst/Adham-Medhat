import { PUBLIC_MEDIA_ASSETS } from './entityConfig';
import {
  ASSETS,
  JourneyPillar,
  LocalizedText,
  PressFeatureItem,
  SocialLinkItem,
  VentureItem,
} from './coreData';

export * from './coreData';

export const JOURNEY_PILLARS: JourneyPillar[] = [
  {
    id: 'medicine',
    index: '01',
    shortTitle: { en: 'Medicine', ar: 'الطب البشري' },
    title: { en: 'Studying medicine', ar: 'دراسة الطب البشري' },
    institution: { en: 'Horus University · Faculty of Medicine', ar: 'جامعة حورس · كلية الطب البشري' },
    summary: {
      en: 'I’m an undergraduate medical student at Horus University in New Damietta, Egypt.',
      ar: 'أنا طالب في كلية الطب البشري بجامعة حورس في دمياط الجديدة، مصر.',
    },
    narrative: {
      en: 'Outside lectures, I’ve helped organise student medical conferences and attended a workshop on research methods and publication ethics.',
      ar: 'بجانب المحاضرات، شاركت في تنظيم مؤتمرات طلاب الطب وحضرت ورشة عن منهجية البحث العلمي وأخلاقيات النشر.',
    },
    focusAreas: {
      en: [
        'Clinical Systems Thinking',
        'Evidence-Based Research',
        'Healthcare Innovation',
        'Academic Medical Leadership',
      ],
      ar: [
        'التفكير التحليلي السريري',
        'البحث العلمي القائم على الدليل',
        'الابتكار في الرعاية الصحية',
        'القيادة الأكاديمية الطبية',
      ],
    },
    synthesisNote: {
      en: 'In both research and design, I ask what evidence would change my mind.',
      ar: 'في البحث والتصميم، بسأل نفسي: إيه الدليل اللي ممكن يغيّر رأيي؟',
    },
  },
  {
    id: 'mba',
    index: '02',
    shortTitle: { en: 'Micro MBA', ar: 'إدارة الأعمال' },
    title: { en: 'Strategic Management & Growth', ar: 'الإدارة الاستراتيجية والنمو (Micro MBA)' },
    institution: { en: 'Horus University · Micro MBA Credential', ar: 'جامعة حورس · شهادة Micro MBA' },
    summary: {
      en: 'I completed a 90-hour Micro MBA in Strategic Management at Horus University.',
      ar: 'أتممت برنامج Micro MBA في الإدارة الاستراتيجية بجامعة حورس، بإجمالي ٩٠ ساعة تدريبية.',
    },
    narrative: {
      en: 'The programme covered 12 modules, including financial management, marketing and project planning. At RST Central these subjects come together when I estimate the cost and timing of a project.',
      ar: 'البرنامج شمل ١٢ محور، منها الإدارة المالية والتسويق وإدارة المشروعات. في RST Central بستخدم اللي اتعلمته لما بقدّر تكلفة مشروع ووقت تنفيذه.',
    },
    focusAreas: {
      en: [
        'Strategic Market Positioning',
        'Operational Scaling',
        'Commercial Growth Strategy',
        'Executive Decision Frameworks',
      ],
      ar: [
        'التموضع الاستراتيجي في السوق',
        'تطوير وتوسيع العمليات',
        'استراتيجيات النمو التجاري',
        'أطر اتخاذ القرار التنفيذي',
      ],
    },
    synthesisNote: {
      en: 'A useful production plan starts with the budget, quantity and delivery date.',
      ar: 'خطة التنفيذ بتبدأ بتحديد الميزانية والكمية وموعد التسليم.',
    },
  },
  {
    id: 'ventures',
    index: '03',
    shortTitle: { en: 'RST Central', ar: 'ريادة الأعمال' },
    title: { en: 'Entrepreneurship & Digital Fabrication', ar: 'تأسيس وقيادة RST Central' },
    institution: { en: 'Founder · RST Central', ar: 'المؤسس · منصة RST Central' },
    summary: {
      en: 'I founded RST Central to bring RST Designs and RST Prints together.',
      ar: 'أسّست RST Central عشان أجمع RST Designs وRST Prints في مكان واحد.',
    },
    narrative: {
      en: 'RST Designs prepares visual identities and vector artwork. RST Prints handles production, including laser engraving, UV DTF transfers and printed merchandise.',
      ar: 'في RST Designs بنجهّز الهويات البصرية وملفات الفيكتور. وفي RST Prints بننفّذ المطبوعات والحفر بالليزر وطباعة UV DTF.',
    },
    focusAreas: {
      en: [
        'Digital Fabrication Workflows',
        'E-Commerce Architecture',
        'Product Development & Prototyping',
        'Brand Operations & Fulfillment',
      ],
      ar: [
        'سلاسل التصنيع الرقمي الدقيق',
        'بنية التجارة الإلكترونية',
        'تطوير المنتجات والنماذج الأولية',
        'إدارة العمليات وسلاسل التوريد',
      ],
    },
    synthesisNote: {
      en: 'Knowing the material and final size helps me prepare the artwork before production.',
      ar: 'معرفة الخامة والمقاس النهائي بتساعدني أجهّز التصميم قبل التنفيذ.',
    },
  },
  {
    id: 'design',
    index: '04',
    shortTitle: { en: 'Visual Design', ar: 'التصميم الجرافيكي' },
    title: { en: 'Creative Direction & Visual Identity', ar: 'الإبداع البصري وصناعة الهويات' },
    institution: { en: 'Certified Visual & Graphic Designer', ar: 'مصمم جرافيك وهويات بصرية معتمد' },
    summary: {
      en: 'I design visual identities for brands that communicate in Arabic and English.',
      ar: 'بصمّم هويات بصرية لعلامات تجارية بتخاطب جمهورها بالعربي والإنجليزي.',
    },
    narrative: {
      en: 'I work on the logo, colours and type together, then adapt them for packaging, printed materials and digital storefronts.',
      ar: 'بشتغل على الشعار والألوان والخطوط مع بعض، وبعدها بظبط استخدامهم على التغليف والمطبوعات والمتاجر الإلكترونية.',
    },
    focusAreas: {
      en: [
        'Brand Identity Architecture',
        'Editorial & Typographic Systems',
        'Packaging & Product Visuals',
        'Digital Campaign Art Direction',
      ],
      ar: [
        'بناء أنظمة الهويات البصرية',
        'التصميم التحريري والتايبوغرافي',
        'تصميم التغليف وعرض المنتجات',
        'الإخراج الفني للحملات الرقمية',
      ],
    },
    synthesisNote: {
      en: 'The same name needs to be readable on a phone screen and on a product label.',
      ar: 'اسم العلامة لازم يفضل مقروء على شاشة الموبايل وعلى ملصق المنتج.',
    },
  },
];


export const VENTURES: VentureItem[] = [
  {
    id: 'rst-central',
    size: 'featured',
    eyebrow: { en: 'Primary Venture · Founder', ar: 'المشروع الرئيسي · المؤسس' },
    title: { en: 'RST Central', ar: 'RST Central' },
    role: {
      en: 'Engineering Physical Reality. Architecting Digital Assets.',
      ar: 'المظلة التشغيلية الموحدة · RST Prints و RST Designs',
    },
    summary: {
      en: 'The unified operations directorate uniting physical print manufacturing (RST Prints) with an international digital vector asset network (RST Designs).',
      ar: 'المظلة التشغيلية والاستراتيجية المتكاملة التي تجمع بين التصنيع والطباعة الفاخرة (RST Prints) واستوديو الأصول والتصميم الرقمي (RST Designs).',
    },
    detailBody: {
      en: 'Founded by Adham Medhat, RST Central serves as the parent operational directorate spanning two specialized realms: the physical realm (RST Prints) delivering high-capacity B2B print manufacturing, laser engraving, and UV DTF transfers; and the digital realm (RST Designs) curating global vector assets, brand systems, and production jigs.',
      ar: 'أسس أدهم مدحت منصة RST Central لتكون المظلة التشغيلية الموحدة لقطاعين متخصصين: القطاع المادي (RST Prints) المتخصص في تصنيع المطبوعات الفاخرة والنقش بالليزر وتقنيات UV DTF، والقطاع الرقمي (RST Designs) المتخصص في تطوير الأصول الفيكتورية وأنظمة الهويات البصرية الموجهة للتصنيع.',
    },
    capabilities: {
      en: [
        'B2B Print Manufacturing & Laser Engraving (RST Prints)',
        'UV DTF Multi-Layer Transfers & Custom Merchandise',
        'International Vector Asset Marketplace (RST Designs)',
        'Brand Identity Architecture & Fabrication Jigs',
      ],
      ar: [
        'تصنيع المطبوعات الفاخرة والنقش بالليزر (RST Prints)',
        'طباعة UV DTF متعددة الطبقات وتجهيزات الشركات',
        'سوق الأصول والتصاميم الرقمية العالمية (RST Designs)',
        'أنظمة الهويات البصرية وقوالب الإنتاج الصناعي',
      ],
    },
    image: ASSETS.ventureRst,
    imageAlt: {
      en: 'RST Central industrial digital fabrication studio founded by Adham Medhat',
      ar: 'بيئة عمل التصنيع الرقمي في منصة RST Central',
    },
    externalUrl: 'https://rstcentral.com',
    externalLabel: { en: 'Visit rstcentral.com', ar: 'زيارة rstcentral.com' },
  },
  {
    id: 'creative-design',
    size: 'standard',
    eyebrow: { en: 'Creative Practice · Visual Systems', ar: 'الممارسة الإبداعية · الهويات البصرية' },
    title: { en: 'Creative & Graphic Design', ar: 'التصميم الجرافيكي والهوية البصرية' },
    role: {
      en: 'Brand Monographs, Identity Architecture & Digital Visuals',
      ar: 'بناء العلامات التجارية، التايبوغرافي، والإخراج الفني',
    },
    summary: {
      en: 'Visual identity systems crafted with architectural restraint, crisp bilingual typography, and commercial clarity for founders and emerging brands.',
      ar: 'تصميم أنظمة هوية بصرية متكاملة وتايبوغرافي عربي وإنجليزي محكم للعلامات التجارية ورواد الأعمال.',
    },
    detailBody: {
      en: 'Each identity engagement starts with strategic positioning before opening a canvas. Deliverables encompass bespoke logo geometry, color and type systems, print-ready packaging, and cohesive digital presence kits built to earn instant trust.',
      ar: 'يبدأ كل مشروع تصميمي بفهم عميق للتموضع التجاري قبل البدء بالتنفيذ، ليشمل هندسة الشعار، نظام الألوان والخطوط، تصميم التغليف، وحزمة الحضور الرقمي الكاملة التي تمنح العلامة مصداقية فورية.',
    },
    capabilities: {
      en: [
        'Complete Brand Identity Systems',
        'Bilingual Arabic & Latin Typography',
        'Packaging & Print Direction',
        'Social & Web Launch Art Direction',
      ],
      ar: [
        'أنظمة هوية بصرية شاملة',
        'تايبوغرافي عربي وإنجليزي متناغم',
        'إخراج فني للتغليف والمطبوعات',
        'توجيه بصري للمنصات الرقمية',
      ],
    },
    image: ASSETS.ventureDesign,
    imageAlt: {
      en: 'Luxury brand identity monograph and typographic guidelines created in Adham Medhat design practice',
      ar: 'دليل هوية بصرية وتصميم جرافيك احترافي',
    },
  },
  {
    id: 'medical-academic',
    size: 'standard',
    eyebrow: { en: 'Academic Pillar · Horus University', ar: 'المحور الطبي · جامعة حورس' },
    title: { en: 'Healthcare & Medical Studies', ar: 'الطب البشري والأنشطة الأكاديمية' },
    role: {
      en: 'Faculty of Medicine · Clinical Inquiry & Health Innovation',
      ar: 'كلية الطب البشري · البحث الأكاديمي والابتكار الصحي',
    },
    summary: {
      en: 'Active medical training at Horus University paired with an interest in clear medical communication, clinical systems, and modern healthcare technology.',
      ar: 'دراسة أكاديمية وسريرية للطب البشري بجامعة حورس مع اهتمام خاص بالتواصل الطبي الواضح وتقاطع الرعاية الصحية بالتقنية.',
    },
    detailBody: {
      en: 'Beyond core coursework at Horus University Faculty of Medicine, I explore how visual clarity, structured management, and digital tooling can improve medical education, clinical workflows, and patient-facing health communication.',
      ar: 'إلى جانب الدراسة الأكاديمية في كلية الطب البشري بجامعة حورس، أستكشف كيفية توظيف الوضوح البصري والإدارة الحديثة والأدوات الرقمية لتطوير التعليم الطبي وتحسين جودة التواصل الصحي.',
    },
    capabilities: {
      en: [
        'Horus University MBBS Curriculum',
        'Evidence-Based Clinical Reading',
        'Visual Medical Education Materials',
        'Healthcare Entrepreneurship Exploration',
      ],
      ar: [
        'برنامج بكالوريوس الطب بجامعة حورس',
        'التفكير التشخيصي القائم على الدليل',
        'تبسيط المحتوى الطبي بصرياً',
        'استكشاف ريادة الأعمال في القطاع الصحي',
      ],
    },
    image: ASSETS.certMedical,
    imageAlt: {
      en: 'Faculty of Medicine Horus University academic honors folder and stethoscope',
      ar: 'ملف الدراسات الطبية بكلية الطب جامعة حورس',
    },
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'in/adhamrst',
    role: { en: 'Credentials, Executive & Academic Network', ar: 'الشهادات والشبكة المهنية والأكاديمية' },
    url: 'https://linkedin.com/in/adhamrst',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: '@adhamrst',
    role: { en: 'Direct Correspondence via @adhamrst', ar: 'مراسلة مباشرة عبر الهاندل @adhamrst' },
    url: 'https://t.me/adhamrst',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@adham_rst',
    role: { en: 'Visual Journal & Creative Direction', ar: 'اليوميات البصرية والأعمال الإبداعية' },
    url: 'https://www.instagram.com/adham_rst/',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@adhamrst',
    role: { en: 'Video Insights & Showcases', ar: 'المحتوى المرئي والعروض' },
    url: 'https://youtube.com/@adhamrst',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'fb.com/adhamrstt',
    role: { en: 'Public Profile & Community', ar: 'الصفحة الرسمية والتواصل' },
    url: 'https://facebook.com/adhamrstt',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp · RST Central',
    handle: '+1 202-978-0356',
    role: {
      en: 'Official RST Central Executive Line',
      ar: 'الخط التنفيذي المباشر لـ RST Central',
    },
    url: 'https://wa.me/12029780356?text=Hello%20RST%20Central%20%2F%20Adham%20Medhat%2C%20I%20visited%20adham.rstcentral.com.',
  },
];

export const INQUIRY_TOPICS: Array<{ id: string; label: LocalizedText }> = [
  { id: 'rst-central', label: { en: 'RST Central & Fabrication', ar: 'RST Central والتصنيع الرقمي' } },
  { id: 'design', label: { en: 'Brand Identity & Design', ar: 'الهوية البصرية والتصميم' } },
  { id: 'medical', label: { en: 'Medical / Academic Collaboration', ar: 'تعاون طبي أو أكاديمي' } },
  { id: 'general', label: { en: 'General & Speaking', ar: 'تواصل عام أو استشارات' } },
];

export const ENTITY_FAQS: Array<{
  id: string;
  reference: { path: string; label: LocalizedText };
  question: LocalizedText;
  answer: LocalizedText;
}> = [
  {
    id: 'who-is-adham-medhat',
    reference: { path: 'about/', label: { en: 'About Adham Medhat', ar: 'عن أدهم مدحت' } },
    question: {
      en: 'Who is Adham Medhat (أدهم مدحت)?',
      ar: 'من هو أدهم مدحت (أدهم أحمد مدحت)؟',
    },
    answer: {
      en: 'Adham Medhat is a visual identity designer, founder of RST Central and a medical student at Horus University in New Damietta, Egypt. His work spans Arabic and English branding, printing and laser engraving.',
      ar: 'أدهم مدحت مصمّم هويات بصرية ومؤسس RST Central وطالب طب بشري بجامعة حورس في دمياط الجديدة، مصر. يشمل عمله تصميم الهويات بالعربية والإنجليزية والطباعة والحفر بالليزر.',
    },
  },
  {
    id: 'what-is-rst-central',
    reference: { path: 'ventures/', label: { en: 'Explore RST Designs and RST Prints', ar: 'تعرّف على RST Designs وRST Prints' } },
    question: {
      en: 'What is RST Central and who founded it?',
      ar: 'ما هي منصة RST Central ومن هو مؤسسها؟',
    },
    answer: {
      en: 'Adham Medhat founded RST Central to bring design and production together. RST Designs creates visual identities and vector artwork. RST Prints handles printing, laser engraving and UV DTF transfers.',
      ar: 'أسّس أدهم مدحت RST Central للجمع بين التصميم والإنتاج. تتولى RST Designs تصميم الهويات البصرية والرسومات المتجهة، وتتخصص RST Prints في الطباعة والحفر بالليزر وطباعة UV DTF.',
    },
  },
  {
    id: 'education-and-credentials',
    reference: { path: 'credentials/', label: { en: 'View credentials and verification links', ar: 'عرض الشهادات وروابط التحقق' } },
    question: {
      en: 'Where does Adham Medhat study and what credentials does he hold?',
      ar: 'أين يدرس أدهم مدحت وما هي أبرز شهاداته واعتماداته؟',
    },
    answer: {
      en: 'Adham Medhat is a medical student at Horus University in New Damietta, Egypt. He completed the 90-hour Micro MBA program at the university’s Entrepreneurship and Training Center. His other credentials include Microsoft, Google, HSBC, the Egyptian Banking Institute, HackerRank and EF SET (C1 Advanced).',
      ar: 'يدرس أدهم مدحت الطب البشري في جامعة حورس بدمياط الجديدة. وأتمّ برنامج Micro MBA بمركز ريادة الأعمال والتدريب بالجامعة، بإجمالي 90 ساعة تدريبية. وتشمل مؤهلاته الأخرى شهادات من Microsoft وGoogle وHSBC والمعهد المصرفي المصري وHackerRank وEF SET (مستوى C1 Advanced).',
    },
  },
  {
    id: 'micro-mba',
    reference: { path: ASSETS.certificates.microMba, label: { en: 'View the Micro MBA certificate', ar: 'عرض شهادة Micro MBA' } },
    question: {
      en: 'What does Adham Medhat’s Micro MBA certificate cover?',
      ar: 'ما الذي تثبته شهادة Micro MBA لأدهم مدحت؟',
    },
    answer: {
      en: 'Horus University’s Entrepreneurship and Training Center issued Adham Medhat’s Micro MBA certificate on April 1, 2026. It documents 90 hours of business training, including practical applications and a final business pitch. It is a training certificate, not an academic MBA degree.',
      ar: 'أصدر مركز ريادة الأعمال والتدريب بجامعة حورس شهادة Micro MBA لأدهم مدحت في 1 أبريل 2026. توثّق الشهادة إتمام 90 ساعة تدريبية شملت تطبيقات عملية وعرض مشروع أعمال ختامي. وهي شهادة تدريب وليست درجة ماجستير أكاديمية.',
    },
  },
  {
    id: 'name-disambiguation',
    reference: { path: 'credentials/', label: { en: 'Browse certificate images', ar: 'تصفّح صور الشهادات' } },
    question: {
      en: 'Are Adham Medhat and Adham Ahmed the same person?',
      ar: 'هل أدهم مدحت هو نفسه أدهم أحمد المسجل في بعض الشهادات الرسمية؟',
    },
    answer: {
      en: 'Some certificates in this portfolio were issued under the shortened name “Adham Ahmed”. They belong to Adham Medhat, founder of RST Central and a medical student at Horus University.',
      ar: 'بعض الشهادات المعروضة هنا صادرة بالاسم المختصر «أدهم أحمد». وهي تخص أدهم مدحت، مؤسس RST Central وطالب الطب بجامعة حورس.',
    },
  },
  {
    id: 'official-contact',
    reference: { path: '/adham-medhat.vcf', label: { en: 'Download the contact card (.vcf)', ar: 'تنزيل بطاقة الاتصال (.vcf)' } },
    question: {
      en: 'How can I contact Adham Medhat officially?',
      ar: 'كيف يمكن التواصل رسمياً مع أدهم مدحت أو حفظ بياناته؟',
    },
    answer: {
      en: 'Find Adham Medhat as @adhamrst on Telegram, LinkedIn, and YouTube, and as @adham_rst on Instagram. His official contact card is available on this website. For RST Central orders, use the business WhatsApp number +1 (202) 978-0356.',
      ar: 'تجد أدهم مدحت باسم @adhamrst على تيليجرام ولينكد إن ويوتيوب، وباسم @adham_rst على إنستغرام. بطاقة الاتصال الرسمية متاحة على الموقع. ولطلبات RST Central، استخدم رقم واتساب الأعمال ‎+1 (202) 978-0356.',
    },
  },
];

export const PRESS_FEATURES: PressFeatureItem[] = [
  {
    id: '30-30-magazine-2026',
    outlet: '30.30 Magazine',
    author: {
      en: 'Sara Nabil',
      ar: 'سارة نبيل',
    },
    dateLabel: {
      en: 'November 2026',
      ar: 'نوفمبر 2026',
    },
    dateIso: '2026-11-30',
    headline: {
      en: 'Adham Medhat: From a Passion for Technology and Design to Founding RST Central',
      ar: 'أدهم مدحت: من الشغف بالتقنية والتصميم إلى تأسيس RST Central',
    },
    summary: {
      en: 'Editorial profile by 30.30 Magazine highlighting Adham Ahmed Medhat (Mansoura, Dakahlia) on balancing undergraduate medical studies and the Micro MBA program at Horus University with founding RST Central (uniting RST Designs and RST Prints), leading 100,000+ member tech communities, and preparing the unified RST Central platform for early 2027.',
      ar: 'تغطية صحفية لمجلة 30.30 Magazine تستعرض مسيرة أدهم أحمد مدحت (المنصورة، الدقهلية) في الموازنة بين دراسة الطب البشري وبرنامج Micro MBA بجامعة حورس، وتأسيس منظومة RST Central التي تضم RST Designs وRST Prints، وإدارة مجتمعات تقنية تضم أكثر من 100 ألف عضو، وصولاً للاستعداد لإطلاق المنصة المتكاملة مطلع 2027.',
    },
    highlights: {
      en: [
        'Horus University: medical studies in progress and a completed 90-hour Micro MBA training program',
        'Venture Timeline: RST Designs (2020) · RST Prints (Late 2024) · RST Central Platform (2027)',
        'Community & Leadership: Gamers Space (100k+ members), Egyptian PC Community, Rally Society & Horus Medical Conferences',
      ],
      ar: [
        'جامعة حورس: طالب طب بشري أتمّ برنامج Micro MBA بواقع 90 ساعة تدريبية',
        'تطور المشروع: RST Designs (2020) · RST Prints (أواخر 2024) · منصة RST Central المتكاملة (2027)',
        'القيادة والمجتمعات: إدارة Gamers Space (+100 ألف عضو) وEgyptian PC Community وتنظيم مؤتمرات جامعة حورس الطبية',
      ],
    },
    quote: {
      en: 'Chase your dreams, regardless of where you are or the circumstances you face. Always remember that time is the most valuable thing you have, so invest it in building yourself and developing your skills.',
      ar: 'اسعَ وراء حلمك أياً كان مكانك أو ظروفك، وتذكّر دائماً أن الوقت هو أغلى ما تملك؛ استثمره في بناء نفسك وتطوير مهاراتك.',
    },
    image: PUBLIC_MEDIA_ASSETS.press3030Magazine,
    imageAlt: {
      en: 'Adham Medhat featured in 30.30 Magazine — Founder of RST Central & Creative Director | Medical Student',
      ar: 'الظهور الإعلامي لأدهم مدحت في مجلة 30.30 Magazine — مؤسس RST Central ومدير إبداعي | طالب طب بشري',
    },
    articleUrl: 'https://www.facebook.com/magazine30.30.eg/posts/pfbid0wCws11s1c6tnGCkorJeB4ERvJvnAVL7sNybUXdEJxbamtUQkn8fjw8BtXZuYfe5Ql',
  },
];

