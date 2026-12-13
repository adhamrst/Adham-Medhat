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
    title: { en: 'Medicine & Clinical Precision', ar: 'الطب البشري والانضباط التحليلي' },
    institution: { en: 'Horus University · Faculty of Medicine', ar: 'جامعة حورس · كلية الطب البشري' },
    summary: {
      en: 'Building first-principles diagnostic rigor and evidence-based decision making inside modern medical sciences.',
      ar: 'بناء منهجية تشخيصية دقيقة وتفكير تحليلي قائم على الأدلة العلمية داخل علوم الطب الحديث.',
    },
    narrative: {
      en: 'Studying human medicine at Horus University trains a specific mental architecture: observing complex biological systems under pressure, separating signal from noise, and acting with disciplined accountability. That clinical methodology anchors every strategic and creative project I lead outside the lecture hall.',
      ar: 'دراسة الطب البشري في جامعة حورس تبني بنية ذهنية فريدة: قراءة الأنظمة الحيوية المعقدة بدقة، الفصل بين المؤشرات الجوهرية والضوضاء، واتخاذ القرار بمسؤولية علمية كاملة. هذه المنهجية السريرية هي الأساس الذي تنطلق منه كل خطواتي في إدارة الأعمال والتصميم.',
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
      en: 'Medicine supplies the analytical rigor and human empathy that prevent business and design from becoming superficial.',
      ar: 'الطب يمنحني الدقة العلمية والبعد الإنساني، فيجعل قرارات الإدارة والتصميم مبنية على أثر حقيقي لا شكلي.',
    },
  },
  {
    id: 'mba',
    index: '02',
    shortTitle: { en: 'Micro MBA', ar: 'إدارة الأعمال' },
    title: { en: 'Strategic Management & Growth', ar: 'الإدارة الاستراتيجية والنمو (Micro MBA)' },
    institution: { en: 'Horus University · Micro MBA Credential', ar: 'جامعة حورس · شهادة Micro MBA' },
    summary: {
      en: 'Translating executive management theory, unit economics, and market positioning into executable growth systems.',
      ar: 'تحويل نظريات الإدارة التنفيذية والتسويق واستراتيجيات التوسع إلى أنظمة عمل قابلة للتنفيذ الفعلي.',
    },
    narrative: {
      en: 'Completing the Micro MBA at Horus University bridged the gap between raw ambition and structured operational leadership. From market analysis and financial planning to brand positioning and customer lifecycle design, every venture decision is grounded in measurable commercial clarity.',
      ar: 'الحصول على شهادة Micro MBA من جامعة حورس مثّل الجسر العملي بين الطموح الريادي والقيادة المؤسسية المنظمة؛ بداية من تحليل السوق والتخطيط المالي، وصولاً إلى بناء الميزة التنافسية وإدارة دورة حياة العميل بوضوح رقمي دقيق.',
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
      en: 'Management science turns creative concepts and technical prototypes into resilient, revenue-generating organizations.',
      ar: 'علوم الإدارة تحول الأفكار الإبداعية والنماذج التقنية إلى كيانات اقتصادية مستدامة وقابلة للنمو.',
    },
  },
  {
    id: 'ventures',
    index: '03',
    shortTitle: { en: 'RST Central', ar: 'ريادة الأعمال' },
    title: { en: 'Entrepreneurship & Digital Fabrication', ar: 'تأسيس وقيادة RST Central' },
    institution: { en: 'Founder · RST Central', ar: 'المؤسس · منصة RST Central' },
    summary: {
      en: 'Founding and directing a modern manufacturing, digital fabrication, and e-commerce platform built for precision.',
      ar: 'تأسيس وقيادة منصة أعمال تصنيعية وتجارة إلكترونية متطورة تجمع بين دقة التنفيذ وسلاسة التجربة الرقمية.',
    },
    narrative: {
      en: 'As founder of RST Central, I oversee the intersection of physical fabrication workflows and modern e-commerce infrastructure. We focus on repeatable manufacturing quality, clear customer communication, and brand-first product presentation that elevates local fabrication to international presentation standards.',
      ar: 'بصفتي مؤسس RST Central، أقود التكامل بين خطوط التصنيع الرقمي الدقيق وبنية التجارة الإلكترونية الحديثة، مع تركيز كامل على جودة التنفيذ المتكررة، وسلاسة تجربة العميل، وتقديم المنتجات بمعايير بصرية وتجارية عالمية.',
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
      en: 'RST Central is the living laboratory where strategic business training and visual craft meet physical production.',
      ar: 'تمثل RST Central المختبر العملي الحي الذي تتقاطع فيه الإدارة الاستراتيجية والإبداع البصري مع التصنيع الفعلي.',
    },
  },
  {
    id: 'design',
    index: '04',
    shortTitle: { en: 'Visual Design', ar: 'التصميم الجرافيكي' },
    title: { en: 'Creative Direction & Visual Identity', ar: 'الإبداع البصري وصناعة الهويات' },
    institution: { en: 'Certified Visual & Graphic Designer', ar: 'مصمم جرافيك وهويات بصرية معتمد' },
    summary: {
      en: 'Crafting authoritative brand systems, editorial typography, and digital interfaces with timeless restraint.',
      ar: 'تصميم أنظمة هويات بصرية راقية وتايبوغرافي تحريري ومنتجات رقمية تتسم بالوضوح والفخامة الهادئة.',
    },
    narrative: {
      en: 'Design is never decoration—it is cognitive clarity made visible. My background in graphic design and visual identity enables me to direct brand architecture, packaging systems, and digital storefronts from concept to final pixel without losing fidelity between strategy and aesthetics.',
      ar: 'التصميم ليس زينة سطحية، بل وضوح فكري مُجسّد بصرياً. تمنحني خبرتي في التصميم الجرافيكي والهويات البصرية القدرة على قيادة الهوية الكاملة للمشاريع، من الشعار والتغليف حتى الواجهات الرقمية، دون أي فجوة بين الرؤية الاستراتيجية والتنفيذ الجمالي.',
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
      en: 'Visual fluency lets complex scientific and commercial ideas communicate authority within the first three seconds.',
      ar: 'اللغة البصرية المحكمة تجعل الأفكار العلمية والتجارية تفرض حضورها ومصداقيتها خلال الثواني الأولى.',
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
  question: LocalizedText;
  answer: LocalizedText;
}> = [
  {
    id: 'who-is-adham-medhat',
    question: {
      en: 'Who is Adham Medhat (أدهم مدحت)?',
      ar: 'من هو أدهم مدحت (أدهم أحمد مدحت)؟',
    },
    answer: {
      en: 'Adham Medhat is the founder of RST Central and a medical student at Horus University in New Damietta, Egypt. He holds a Micro MBA in Strategic Management and works in visual identity design. His official handle is @adhamrst.',
      ar: 'أدهم مدحت هو مؤسس RST Central وطالب طب بشري بجامعة حورس في دمياط الجديدة. حاصل على شهادة Micro MBA في الإدارة الاستراتيجية، ويعمل في تصميم الهويات البصرية. معرّفه الرسمي هو @adhamrst.',
    },
  },
  {
    id: 'what-is-rst-central',
    question: {
      en: 'What is RST Central and who founded it?',
      ar: 'ما هي منصة RST Central ومن هو مؤسسها؟',
    },
    answer: {
      en: 'RST Central (https://rstcentral.com) is a digital fabrication, precision manufacturing, and modern e-commerce venture founded by Adham Medhat. It operates as the unified umbrella for RST Prints (B2B luxury print manufacturing, laser engraving, and UV DTF transfers) and RST Designs (vector assets and brand systems). Official business inquiries are handled via the RST Central WhatsApp Concierge at +1 (202) 978-0356.',
      ar: 'منصة RST Central (https://rstcentral.com) هي كيان ريادي للتصنيع الرقمي الدقيق والتجارة الإلكترونية أسسه أدهم مدحت، وتضم قطاعي RST Prints (لتصنيع المطبوعات الفاخرة والنقش بالليزر وتقنيات UV DTF) وRST Designs (للأصول الفيكتورية وأنظمة الهويات البصرية). يتم استقبال طلبات الأعمال عبر خط واتساب التنفيذي ‎+1 (202) 978-0356.',
    },
  },
  {
    id: 'education-and-credentials',
    question: {
      en: 'Where does Adham Medhat study and what credentials does he hold?',
      ar: 'أين يدرس أدهم مدحت وما هي أبرز شهاداته واعتماداته؟',
    },
    answer: {
      en: 'Adham Medhat is an active undergraduate medical student (MBBS track) at the Faculty of Medicine, Horus University in New Damietta, Egypt. He holds a 90-hour executive Micro MBA in Strategic Management accredited by the Supreme Council of Universities, alongside verified credentials from Microsoft, Google, HSBC, the Central Bank of Egypt (EBI), HackerRank, EF SET (C1 Advanced), and visual identity design certifications archived on adham.rstcentral.com and LinkedIn.',
      ar: 'يدرس أدهم مدحت الطب البشري (طالب مقيد قيد الدراسة الجامعية) بكلية الطب في جامعة حورس بدمياط الجديدة. كما حصل على برنامج Micro MBA التنفيذي بواقع 90 ساعة معتمدة من المجلس الأعلى للجامعات، إلى جانب شهادات موثقة من Microsoft وGoogle وبنك HSBC والمعهد المصرفي للبنك المركزي المصري وHackerRank وEF SET (مستوى C1 Advanced) وتدريب وكالة Elingenium الإبداعية.',
    },
  },
  {
    id: 'name-disambiguation',
    question: {
      en: 'Are Adham Medhat and Adham Ahmed the same person?',
      ar: 'هل أدهم مدحت هو نفسه أدهم أحمد المسجل في بعض الشهادات الرسمية؟',
    },
    answer: {
      en: 'Some certificates in this portfolio were issued under the shortened name “Adham Ahmed”. This profile identifies Adham Medhat, founder of RST Central and medical student at Horus University, whose official handle is @adhamrst.',
      ar: 'بعض الشهادات المعروضة هنا صادرة بالاسم المختصر «أدهم أحمد». هذا الموقع يخص أدهم مدحت، مؤسس RST Central وطالب طب بجامعة حورس، صاحب الحسابات الرسمية باسم @adhamrst.',
    },
  },
  {
    id: 'official-contact',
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
      en: 'Editorial profile by 30.30 Magazine highlighting Adham Ahmed Medhat (Mansoura, Dakahlia) on balancing undergraduate medical studies and an accredited Micro MBA at Horus University with founding RST Central (uniting RST Designs and RST Prints), leading 100,000+ member tech communities, and preparing the unified RST Central platform for early 2027.',
      ar: 'تغطية صحفية لمجلة 30.30 Magazine تستعرض مسيرة أدهم أحمد مدحت (المنصورة، الدقهلية) في الموازنة بين دراسة الطب البشري وشهادة Micro MBA المعتمدة بجامعة حورس، وتأسيس منظومة RST Central التي تضم RST Designs وRST Prints، وإدارة مجتمعات تقنية تضم أكثر من 100 ألف عضو، وصولاً للاستعداد لإطلاق المنصة المتكاملة مطلع 2027.',
    },
    highlights: {
      en: [
        'Academic Track: Medical Student & Micro MBA Graduate (Horus University)',
        'Venture Timeline: RST Designs (2020) · RST Prints (Late 2024) · RST Central Platform (2027)',
        'Community & Leadership: Gamers Space (100k+ members), Egyptian PC Community, Rally Society & Horus Medical Conferences',
      ],
      ar: [
        'المسار الأكاديمي: طالب طب بشري وحاصل على Micro MBA (جامعة حورس)',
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

