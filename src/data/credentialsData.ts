import { ASSETS, CredentialCategoryId, CredentialItem, LocalizedText } from './coreData';

export const LINKEDIN_CERTIFICATIONS_URL =
  'https://linkedin.com/in/adhamrst/details/certifications/';

export const CREDENTIAL_CATEGORIES: Array<{
  id: CredentialCategoryId;
  label: LocalizedText;
}> = [
  { id: 'all', label: { en: 'All Credentials', ar: 'جميع الشهادات' } },
  { id: 'business', label: { en: 'Business & Finance', ar: 'الأعمال والمالية' } },
  { id: 'technology', label: { en: 'AI & Engineering', ar: 'الذكاء الاصطناعي والتقنية' } },
  { id: 'design', label: { en: 'Design & Media', ar: 'التصميم والميديا' } },
  { id: 'entrepreneurship', label: { en: 'Ventures', ar: 'ريادة الأعمال' } },
  { id: 'medical', label: { en: 'Academic Studies (Medicine)', ar: 'المسار الجامعي (الطب)' } },
];


export const CREDENTIALS: CredentialItem[] = [
  // --- Business & Finance (Tier-1 Executive Credentials) ---
  {
    id: 'micro-mba',
    categoryId: 'business',
    title: {
      en: 'Micro MBA Training Certificate (90 Hours)',
      ar: 'شهادة تدريب Micro MBA (90 ساعة)',
    },
    category: { en: 'Executive Training Program', ar: 'برنامج تدريبي تنفيذي' },
    issuer: { en: 'Horus University · ETC Center', ar: 'جامعة حورس · مركز ريادة الأعمال والتدريب' },
    year: '2026',
    issuedTo: 'Issued to: Adham Ahmed Medhat · أدهم أحمد مدحت',
    image: ASSETS.certificates.microMba,
    imageAlt: {
      en: 'Horus University ETC Micro MBA Program certificate awarded to Adham Medhat',
      ar: 'شهادة برنامج مايكرو MBA المعتمدة من مركز ريادة الأعمال والتدريب بجامعة حورس لأدهم أحمد مدحت',
    },
    description: {
      en: 'Horus University’s Entrepreneurship and Training Center issued my Micro MBA training certificate on April 1, 2026. I completed 90 hours of training, including a final business pitch. The Supreme Council of Universities accredits the center. The program does not award an academic MBA degree.',
      ar: 'أصدر مركز ريادة الأعمال والتدريب بجامعة حورس شهادة إتمام برنامج Micro MBA في 1 أبريل 2026. أتممت 90 ساعة تدريبية شملت عرض مشروع أعمال ختامي. المركز معتمد من المجلس الأعلى للجامعات. لا يمنح البرنامج درجة ماجستير أكاديمية.',
    },
    highlights: {
      en: [
        'Business Environment & Organizational Context — 6 hours',
        'Strategic Management — 6 hours',
        'Financial Management — 6 hours',
        'Marketing Management — 6 hours',
        'Project Management — 6 hours',
        'Entrepreneurship & New Venture Creation — 6 hours',
        'Operations & Supply Chain Management — 6 hours',
        'Digital Transformation & Emerging Technologies — 6 hours',
        'Innovation & Change Management — 6 hours',
        'Leadership & Organizational Behavior — 6 hours',
        'Integrated Business Applications — 24 hours',
        'Capstone Project: Business Pitch — 6 hours',
      ],
      ar: [
        'بيئة الأعمال والسياق التنظيمي — 6 ساعات',
        'الإدارة الاستراتيجية — 6 ساعات',
        'الإدارة المالية — 6 ساعات',
        'إدارة التسويق — 6 ساعات',
        'إدارة المشاريع — 6 ساعات',
        'ريادة الأعمال وتأسيس المشاريع الجديدة — 6 ساعات',
        'إدارة العمليات وسلاسل الإمداد — 6 ساعات',
        'التحول الرقمي والتقنيات الناشئة — 6 ساعات',
        'الابتكار وإدارة التغيير — 6 ساعات',
        'القيادة والسلوك التنظيمي — 6 ساعات',
        'تطبيقات الأعمال المتكاملة — 24 ساعة',
        'المشروع الختامي: عرض فكرة مشروع — 6 ساعات',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'mckinsey-forward',
    categoryId: 'business',
    title: {
      en: 'McKinsey.org Forward Program',
      ar: 'برنامج McKinsey.org Forward التنفيذي',
    },
    category: { en: 'Executive Leadership & Problem-Solving', ar: 'القيادة وحل المشكلات المنهجي' },
    issuer: { en: 'McKinsey.org', ar: 'مؤسسة McKinsey.org' },
    year: '2026',
    issuedTo: 'Issued to: Adham Ahmed Medhat · أدهم أحمد مدحت',
    image: ASSETS.certificates.mckinseyForward,
    imageAlt: {
      en: 'McKinsey.org Forward online learning program certificate awarded to Adham Ahmed Medhat on December 11, 2026',
      ar: 'شهادة إتمام برنامج McKinsey.org Forward باسم أدهم أحمد مدحت بتاريخ 11 ديسمبر 2026',
    },
    description: {
      en: 'Completed the McKinsey.org Forward online learning program focused on practical skills for the future of work: structured problem-solving via the McKinsey approach, effective and influential communication, adaptability and resilience mindsets, and planning a foundational digital toolkit. (Non-accredited professional learning program.)',
      ar: 'إتمام برنامج McKinsey.org Forward التدريبي لبناء المهارات العملية لمستقبل العمل: تطبيق منهجية ماكنزي في حل المشكلات، التواصل الفعّال والمؤثر، بناء مرونة التفكير والقدرة على التكيف، وتطوير مجموعة أدوات رقمية عملية. (برنامج تطوير مهني غير معتمد أكاديمياً.)',
    },
    highlights: {
      en: [
        'McKinsey Approach to Structured Problem-Solving',
        'Effective & Influential Communication',
        'Adaptable & Resilient Mindsets and Habits',
        'Foundational Digital Toolkit Planning',
      ],
      ar: [
        'تطبيق منهجية ماكنزي في حل المشكلات المعقدة',
        'مهارات التواصل الفعّال والتأثير القيادي',
        'ترسيخ المرونة الذهنية وعادات التكيف المهني',
        'التخطيط لبناء حزمة أدوات رقمية تأسيسية',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
    verifyUrl: 'https://www.credly.com/badges/7e44e8c3-1d17-45eb-b0da-b6f0fb4ae712/public_url',
    verifyLabel: { en: 'Credly', ar: 'توثيق Credly' },
  },
  {
    id: 'google-digital-marketing',
    categoryId: 'business',
    title: {
      en: 'The Fundamentals of Digital Marketing',
      ar: 'أساسيات التسويق الرقمي المعتمدة',
    },
    category: { en: 'Global Industry Credential', ar: 'اعتماد دولي معترف به عالمياً' },
    issuer: { en: 'Google & IAB Europe', ar: 'جوجل والمجلس الأوروبي للإعلانات التفاعلية' },
    year: '2023',
    issuedTo: 'Issued to: Adham Ahmed Medhat · أدهم أحمد مدحت',
    image: ASSETS.certificates.digitalMarketingGoogle,
    imageAlt: {
      en: 'Google and IAB Europe Fundamentals of Digital Marketing certification awarded to Adham Ahmed Medhat',
      ar: 'شهادة أساسيات التسويق الرقمي المعتمدة من جوجل و IAB Europe باسم أدهم أحمد مدحت',
    },
    description: {
      en: 'Comprehensive 26-module professional certification accredited by Interactive Advertising Bureau (IAB Europe) covering search optimization, digital strategy, analytics, and omnichannel conversion funnels.',
      ar: 'شهادة احترافية دولية معتمدة من Google و IAB Europe تتضمن 26 وحدة دراسية في تهيئة محركات البحث، استراتيجيات التسويق الرقمي، تحليلات البيانات، ومسارات التحويل متكاملة القنوات.',
    },
    highlights: {
      en: [
        'Search Engine Optimization & Paid Search Strategy',
        'Omnichannel Marketing & Web Analytics',
      ],
      ar: [
        'تحسين محركات البحث واستراتيجيات الحملات الممولة',
        'التسويق متعدد القنوات وتحليلات الويب',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'hsbc-global-banking',
    categoryId: 'business',
    title: {
      en: 'Global Banking & Markets Simulation',
      ar: 'محاكاة أسواق المال والخدمات المصرفية العالمية',
    },
    category: { en: 'Institutional Finance Simulation', ar: 'محاكاة مصرفية وتمويل مؤسسي' },
    issuer: { en: 'HSBC & Forage', ar: 'بنك HSBC ومؤسسة Forage الدولية' },
    year: '2024',
    issuedTo: 'Issued to: Adham Ahmed',
    image: ASSETS.certificates.globalBankingHsbc,
    imageAlt: {
      en: 'HSBC Global Banking and Markets Job Simulation Certificate of Completion awarded to Adham Ahmed',
      ar: 'شهادة محاكاة أسواق المال والمصارف العالمية من HSBC باسم أدهم أحمد',
    },
    description: {
      en: 'Practical institutional banking simulation analyzing debt financing opportunities, offshore expansion targets, debt capital markets updates, trade processing, and tailored corporate structuring.',
      ar: 'محاكاة مهنية متقدمة لبنك HSBC العالمي لتحليل فرص تمويل الديون، أهداف التوسع الخارجي، أسواق رأس المال، تداول الأوراق المالية، وهيكلة الحلول التمويلية للشركات.',
    },
    highlights: {
      en: [
        'Debt Financing & Capital Markets Analysis',
        'Offshore Corporate Expansion Targeting',
      ],
      ar: [
        'تحليل تمويل الديون وأسواق رأس المال',
        'دراسة التوسع الخارجي واستراتيجيات التمويل',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'central-bank-egypt',
    categoryId: 'business',
    title: {
      en: 'Banking & Financial Systems Leadership',
      ar: 'المنظومة المصرفية والمالية الحديثة',
    },
    category: { en: 'Central Banking Credential', ar: 'اعتماد المعهد المصرفي المصري' },
    issuer: { en: 'Central Bank of Egypt · EBI', ar: 'البنك المركزي المصري · المعهد المصرفي' },
    year: '2024',
    issuedTo: 'Issued to: Adham Ahmed · أدهم أحمد',
    image: ASSETS.certificates.centralBankEgypt,
    imageAlt: {
      en: 'Egyptian Banking Institute Central Bank of Egypt financial credential awarded to Adham Ahmed',
      ar: 'شهادة المعهد المصرفي المصري التابع للبنك المركزي المصري باسم أدهم أحمد',
    },
    description: {
      en: 'Executive training by the official training arm of the Central Bank of Egypt focusing on banking regulations, financial compliance, liquidity governance, and modern institutional finance.',
      ar: 'برنامج معتمد من الذراع التدريبي الرسمي للبنك المركزي المصري يركز على السياسات المصرفية، الامتثال المالي، إدارة السيولة، وحوكمة التعاملات المالية المؤسسية.',
    },
    highlights: {
      en: [
        'Banking Frameworks & Monetary Governance',
        'Institutional Risk Assessment & Compliance',
        'Official EBI Central Bank Certification',
      ],
      ar: [
        'السياسات المصرفية والحوكمة النقدية',
        'إدارة المخاطر والامتثال المؤسسي',
        'اعتماد رسمي من المعهد المصرفي المصري',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'strategic-marketing',
    categoryId: 'business',
    title: {
      en: 'Strategic Marketing & Commercial Growth',
      ar: 'التسويق الاستراتيجي وتطوير النمو التجاري',
    },
    category: { en: 'LinkedIn Verified Credential', ar: 'اعتماد موثّق عبر LinkedIn' },
    issuer: { en: 'Horus University · Executive Track', ar: 'جامعة حورس · المسار التنفيذي' },
    year: '2025',
    issuedTo: 'Issued to: Adham Ahmed (Adham Medhat)',
    image: ASSETS.certMicroMba,
    imageAlt: {
      en: 'Strategic marketing and commercial growth credential awarded to Adham Ahmed (Adham Medhat)',
      ar: 'شهادة التسويق الاستراتيجي والنمو التجاري لأدهم أحمد مدحت',
    },
    description: {
      en: 'Applied frameworks for go-to-market positioning, audience segmentation, value-proposition engineering, and high-trust digital acquisition.',
      ar: 'أطر عملية لخطط دخول السوق، تحليل الشرائح المستهدفة، صياغة القيمة التنافسية، وبناء قنوات استحواذ رقمية عالية الثقة.',
    },
    highlights: {
      en: [
        'Go-to-Market Strategy & Positioning',
        'Brand Trust & Funnel Conversion Design',
        'Customer Retention & Lifetime Value',
      ],
      ar: [
        'استراتيجيات دخول السوق والتموضع',
        'تصميم مسارات التحويل وبناء الثقة',
        'الاحتفاظ بالعملاء وتعظيم القيمة',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'hp-selling-online',
    categoryId: 'business',
    title: {
      en: 'E-Commerce & Digital Sales Strategy',
      ar: 'استراتيجيات البيع الرقمي والتجارة الإلكترونية',
    },
    category: { en: 'HP Foundation Credential', ar: 'اعتماد مؤسسة HP العالمية' },
    issuer: { en: 'HP LIFE Foundation', ar: 'مؤسسة HP العالمية (HP LIFE)' },
    year: '2022',
    issuedTo: 'Issued to: Adham Ahmed',
    image: ASSETS.certificates.sellingOnlineHp,
    imageAlt: {
      en: 'HP LIFE Foundation Selling Online Certificate of Completion awarded to Adham Ahmed',
      ar: 'شهادة البيع عبر الإنترنت المعتمدة من مؤسسة HP باسم أدهم أحمد',
    },
    description: {
      en: 'Professional development curriculum on digital storefront architecture, product listing optimization, conversion-driven positioning, and client lifecycle management.',
      ar: 'برنامج احترافي في هندسة المتاجر الرقمية، تحسين عروض المنتجات، استراتيجيات التسعير، وإدارة تجربة العميل لتحقيق معدلات تحويل مستدامة.',
    },
    highlights: {
      en: [
        'Online Sales Optimization & Product Placement',
        'Customer Service & Post-Purchase Retention',
      ],
      ar: [
        'تحسين المبيعات وعرض المنتجات الرقمية',
        'خدمة العملاء وبناء ولاء المستهلك',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'hp-social-media',
    categoryId: 'business',
    title: {
      en: 'Social Media Strategy & Paid Acquisition',
      ar: 'استراتيجيات التسويق والإعلانات عبر المنصات الرقمية',
    },
    category: { en: 'HP Foundation Credential', ar: 'اعتماد مؤسسة HP العالمية' },
    issuer: { en: 'HP LIFE Foundation', ar: 'مؤسسة HP العالمية (HP LIFE)' },
    year: '2022',
    issuedTo: 'Issued to: Adham Ahmed',
    image: ASSETS.certificates.socialMediaHp,
    imageAlt: {
      en: 'HP LIFE Foundation Social Media Marketing Certificate awarded to Adham Ahmed',
      ar: 'شهادة التسويق عبر وسائل التواصل من مؤسسة HP باسم أدهم أحمد',
    },
    description: {
      en: 'Frameworks for multi-platform advertising campaigns, audience targeting, creative asset testing, and performance metrics calibration.',
      ar: 'منهجية إدارة الحملات الإعلانية المدفوعة، الاستهداف الدقيق للجمهور، واختبار الأصول الإعلانية لتعظيم العائد على الإنفاق.',
    },
    highlights: {
      en: [
        'Targeted Multi-Channel Ad Campaigns',
        'Creative Copywriting & Audience Persona Modeling',
      ],
      ar: [
        'إدارة الحملات الإعلانية الموجهة',
        'صياغة الرسائل التسويقية وبناء شخصية العميل',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'efset-english',
    categoryId: 'business',
    title: {
      en: 'EF SET English Certificate — C1 Advanced',
      ar: 'شهادة إتقان اللغة الإنجليزية — C1 Advanced (EF SET)',
    },
    category: { en: 'CEFR Standardized Assessment', ar: 'تقييم معياري وفق الإطار الأوروبي CEFR' },
    issuer: { en: 'EF Standard English Test (EF SET)', ar: 'مؤسسة EF الدولية لاختبارات اللغة' },
    year: '2023',
    issuedTo: 'Issued to: Adham Ahmed',
    image: ASSETS.certificates.englishEfset,
    imageAlt: {
      en: 'EF SET English Certificate C1 Advanced (68/100) and C2 Proficient Listening awarded to Adham Ahmed',
      ar: 'شهادة EF SET لإتقان اللغة الإنجليزية بمستوى C1 Advanced واستماع C2 باسم أدهم أحمد',
    },
    description: {
      en: 'Standardized assessment certifying an overall score of 68/100 (C1 Advanced) with Listening proficiency evaluated at 76/100 (C2 Proficient), demonstrating executive fluency across global commercial and scientific discourse.',
      ar: 'تقييم دولي معتمد يثبت مستوى C1 Advanced بنتيجة إجمالية 68/100 مع تحقيق درجة C2 Proficient (76/100) في الاستماع والفهم، مما يضمن كفاءة تواصل تنفيذية وأكاديمية كاملة باللغة الإنجليزية.',
    },
    highlights: {
      en: [
        'CEFR C1 Advanced Overall Rating (Score: 68/100)',
        'CEFR C2 Proficient Listening Comprehension (76/100)',
        'Official Verification: cert.efset.org/TerEUU',
      ],
      ar: [
        'تصنيف C1 Advanced وفق الإطار الأوروبي (النتيجة: 68/100)',
        'مستوى C2 Proficient في مهارات الاستماع (76/100)',
        'رابط التحقق الرسمي المعتمد: cert.efset.org/TerEUU',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },

  // --- AI & Engineering / Technology ---
  {
    id: 'msft-genai-career',
    categoryId: 'technology',
    title: {
      en: 'Career Essentials in Generative AI',
      ar: 'المسار الاحترافي في الذكاء الاصطناعي التوليدي',
    },
    category: { en: 'Microsoft Certified Professional Path', ar: 'مسار احترافي معتمد من مايكروسوفت ولينكد إن' },
    issuer: { en: 'Microsoft & LinkedIn Learning', ar: 'مايكروسوفت ولينكد إن للتعليم' },
    year: '2024',
    issuedTo: 'Issued to: Adham Ahmed',
    image: ASSETS.certificates.generativeAiMicrosoft,
    imageAlt: {
      en: 'Microsoft and LinkedIn Learning Career Essentials in Generative AI credential awarded to Adham Ahmed',
      ar: 'شهادة المسار الاحترافي في الذكاء الاصطناعي التوليدي من مايكروسوفت باسم أدهم أحمد',
    },
    description: {
      en: 'Comprehensive 5-hour professional curriculum curated by Microsoft and LinkedIn covering generative AI architectures, ethics, prompt engineering, search engine evolution, and enterprise copilots.',
      ar: 'مسار احترافي شامل لمدة 5 ساعات من مايكروسوفت ولينكد إن يغطي بنيات نماذج الذكاء الاصطناعي التوليدي، أخلاقيات الـ AI، هندسة الأوامر (Prompting)، وتوظيف المساعدات الذكية في قطاع الأعمال.',
    },
    highlights: {
      en: [
        'Generative AI Foundations & Ethics Frameworks',
        'Enterprise Copilot Workflows & Search Evolution',
      ],
      ar: [
        'أسس وبنيات الذكاء الاصطناعي وأخلاقيات الاستخدام',
        'أتمتة الأعمال باستخدام أنظمة Copilot الحديثة',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'asean-ai-career',
    categoryId: 'technology',
    title: {
      en: 'AI Career Readiness & Applied Competencies',
      ar: 'الجاهزية المهنية وتطبيقات الذكاء الاصطناعي',
    },
    category: { en: 'ASEAN & LinkedIn AI Credential', ar: 'اعتماد مؤسسة آسيان ولينكد إن في الذكاء الاصطناعي' },
    issuer: { en: 'ASEAN Foundation & LinkedIn', ar: 'مؤسسة آسيان (ASEAN Foundation) وشبكة LinkedIn' },
    year: '2026',
    issuedTo: 'Issued to: Adham Medhat',
    image: ASSETS.certificates.aiCareerAsean,
    imageAlt: {
      en: 'ASEAN Foundation and LinkedIn Certificate of Completion for AI Career Readiness Training awarded to Adham Medhat',
      ar: 'شهادة إتمام التدريب المهني في الذكاء الاصطناعي من مؤسسة آسيان ولينكد إن باسم أدهم مدحت',
    },
    description: {
      en: 'Professional training program hosted by the ASEAN Foundation with LinkedIn support (ASEAN Ahead) focused on practical generative AI toolchains, workforce digital literacy, and applied AI competencies.',
      ar: 'برنامج تدريبي مهني متقدم تنظمه مؤسسة آسيان (ASEAN Foundation) بدعم من LinkedIn (مبادرة ASEAN Ahead) يركز على أدوات الذكاء الاصطناعي التوليدي، تعزيز الكفاءة الرقمية، وتطبيقات الـ AI في بيئات العمل الحديثة.',
    },
    highlights: {
      en: [
        'Organised by ASEAN Foundation with LinkedIn Support',
        'Certified by Executive Director Dr. Piti Srisangnam',
        'Verified via ada.aseanfoundation.org',
      ],
      ar: [
        'تنظيم مؤسسة آسيان (ASEAN) بدعم من شبكة LinkedIn',
        'اعتماد المدير التنفيذي د. بيتي سريسانجنام',
        'توثيق معتمد عبر بوابة ada.aseanfoundation.org',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'hackerrank-sql',
    categoryId: 'technology',
    title: {
      en: 'SQL Database Assessment & Query Logic',
      ar: 'تقييم واستعلام قواعد البيانات العلائقية SQL',
    },
    category: { en: 'Standardized Technical Assessment', ar: 'تقييم كفاءة تقنية معتمد' },
    issuer: { en: 'HackerRank (CTO Certified)', ar: 'منصة HackerRank العالمية' },
    year: '2024',
    issuedTo: 'Issued to: Adham Ahmed',
    image: ASSETS.certificates.sqlHackerrank,
    imageAlt: {
      en: 'HackerRank SQL Basic Assessment Certificate awarded to Adham Ahmed signed by CTO Harishankaran K',
      ar: 'شهادة تقييم قواعد البيانات SQL من HackerRank بتوقيع المدير التقني للمنصة باسم أدهم أحمد',
    },
    description: {
      en: 'Rigorously verified assessment evaluating relational database design, relational algebra, multi-table joins, subqueries, aggregation, and query optimization, signed by HackerRank CTO Harishankaran K.',
      ar: 'تقييم عملي دقيق يثبت إتقان منطق قواعد البيانات العلائقية، ربط الجداول المعقد (Joins)، الاستعلامات الفرعية، وتجميع وتحليل البيانات الضخمة، بتوقيع المدير التقني لهكررانك.',
    },
    highlights: {
      en: [
        'Relational Data Modeling & Multi-Table Joins',
        'Complex Aggregations & Query Optimization',
      ],
      ar: [
        'نمذجة البيانات العلائقية والربط بين الجداول',
        'الاستعلامات التجميعية المعقدة وتحسين الأداء',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'google-image-gen',
    categoryId: 'technology',
    title: {
      en: 'Introduction to Generative Image Models',
      ar: 'مقدمة في نماذج توليد وتصميم الصور بالذكاء الاصطناعي',
    },
    category: { en: 'Google Cloud Course Certificate', ar: 'شهادة مسار Google Cloud' },
    issuer: { en: 'Google Cloud & Simplilearn', ar: 'جوجل كلاود ومنصة Simplilearn' },
    year: '2024',
    issuedTo: 'Issued to: Adham Ahmed',
    image: ASSETS.certificates.imageGenGoogleCloud,
    imageAlt: {
      en: 'Google Cloud and Simplilearn Introduction to Image Generation Certificate awarded to Adham Ahmed',
      ar: 'شهادة نماذج توليد الصور من Google Cloud و Simplilearn باسم أدهم أحمد',
    },
    description: {
      en: 'Deep-dive into generative diffusion models, latent space representations, image synthesis algorithms, and visual prompt engineering across cloud infrastructure.',
      ar: 'دراسة تطبيقية لنماذج الانتشار (Diffusion Models)، الفضاء الكامن لتمثيل البيانات البصرية، وخوارزميات توليد وتحرير الصور وتوظيفها عبر السحابة.',
    },
    highlights: {
      en: [
        'Diffusion Architecture & Latent Space Logic',
        'Visual Prompt Engineering & Model Alignment',
      ],
      ar: [
        'بنية نماذج الانتشار والتمثيل البصري الكامن',
        'هندسة الأوامر البصرية وتوجيه النماذج',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'icdl-base-specialization',
    categoryId: 'technology',
    title: {
      en: 'International Computer Driving Licence (ICDL Base)',
      ar: 'الرخصة الدولية لقيادة الحاسوب (ICDL Base المتكاملة)',
    },
    category: { en: 'Digital Literacy Specialization', ar: 'شهادة التخصص الشاملة المعتمدة' },
    issuer: { en: 'Edraak (منصة إدراك)', ar: 'مؤسسة الملكة رانيا · منصة إدراك' },
    year: '2024',
    issuedTo: 'Issued to: Adham Ahmed Medhat · أدهم أحمد مدحت',
    image: ASSETS.certificates.icdlEdraak,
    imageAlt: {
      en: 'Edraak ICDL Base Specialization Comprehensive Certificate awarded to Adham Ahmed Medhat',
      ar: 'شهادة تخصص الرخصة الدولية لقيادة الحاسوب ICDL Base الشاملة باسم أدهم أحمد مدحت',
    },
    description: {
      en: 'Unified specialization credential consolidating full mastery in Computer Essentials, Word Processing, Advanced Excel Spreadsheets, and Internet & Secure Cloud Messaging.',
      ar: 'شهادة تخصص مجمعة ومعتمدة تثبت الكفاءة الكاملة في أساسيات الحاسوب، معالجة النصوص، الجداول الإلكترونية المتقدمة Excel، وأساسيات الإنترنت والمراسلات السحابية الآمنة.',
    },
    highlights: {
      en: [
        'Consolidated 4-Track Comprehensive Specialization',
        'Spreadsheet Data Analysis & Functions (Excel)',
        'Awarded September 14, 2024',
      ],
      ar: [
        'شهادة تخصص شاملة تضم 4 مسارات حاسوبية كاملة',
        'تحليل البيانات والدوال الرياضية المعقدة (Excel)',
        'تاريخ المنح: 14 سبتمبر 2024',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },

  // --- Design & Visual Media ---
  {
    id: 'graphic-design',
    categoryId: 'design',
    title: {
      en: 'Visual Identity & Graphic Design Certification',
      ar: 'شهادة احترافية في التصميم الجرافيكي والهوية البصرية',
    },
    category: { en: 'Creative Direction Accreditation', ar: 'اعتماد الإبداع والتصميم البصري' },
    issuer: { en: 'Verified on LinkedIn', ar: 'موثّقة على LinkedIn' },
    year: '2024',
    issuedTo: 'Issued to: Adham Ahmed (Adham Medhat)',
    image: ASSETS.certGraphicDesign,
    imageAlt: {
      en: 'Visual Identity and Graphic Design Professional Certification awarded to Adham Ahmed (Adham Medhat)',
      ar: 'شهادة التصميم الجرافيكي والهوية البصرية باسم أدهم أحمد (أدهم مدحت)',
    },
    description: {
      en: 'Specialized mastery in modernist grid architecture, brand mark construction, editorial typography, print production standards, and cohesive digital design systems.',
      ar: 'تخصص متقدم في بناء الشبكات التصميمية، هندسة الشعارات والهويات البصرية، التايبوغرافي التحريري، ومعايير الطباعة والتصميم الرقمي المتكامل.',
    },
    highlights: {
      en: [
        'Brand Identity Systems & Logo Geometry',
        'Swiss Editorial Grid & Typographic Hierarchy',
        'Commercial Packaging & Digital Art Direction',
      ],
      ar: [
        'أنظمة الهويات البصرية وهندسة الشعارات',
        'الشبكات التحريرية والتسلسل التايبوغرافي',
        'تصميم التغليف والإخراج الفني الرقمي',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'm3aarf-premiere',
    categoryId: 'design',
    title: {
      en: 'Professional Video Editing & Motion Craft',
      ar: 'المونتاج وصناعة المحتوى المرئي (Adobe Premiere Pro)',
    },
    category: { en: 'Video Production Accreditation', ar: 'اعتماد صناعة المونتاج الرقمي' },
    issuer: { en: 'M3aarf Platform · Haytham Hassan', ar: 'منصة معارف بالتعاون مع هيثم حسن' },
    year: '2022',
    issuedTo: 'Issued to: Adham Ahmed Medhat · أدهم أحمد مدحت',
    image: ASSETS.certificates.videoPremiereM3aarf,
    imageAlt: {
      en: 'M3aarf Adobe Premiere from beginning to professional certificate awarded to Adham Ahmed Medhat',
      ar: 'شهادة احتراف أدوبي بريمير من البداية للاحتراف باسم أدهم أحمد مدحت',
    },
    description: {
      en: 'Professional training in non-linear editing, narrative pacing, color correction, audio mastering, and digital motion workflows using Adobe Premiere Pro.',
      ar: 'تدريب احترافي في تقنيات المونتاج غير الخطي، ضبط إيقاع السرد البصري، تصحيح الألوان (Color Grading)، وهندسة الصوت باستخدام Adobe Premiere Pro.',
    },
    highlights: {
      en: [
        'Non-Linear Video Editing & Visual Pacing',
        'Color Grading & Audio Master Engineering',
      ],
      ar: [
        'المونتاج الرقمي المتقدم وإيقاع السرد',
        'تصحيح ومعايرة الألوان وهندسة الصوت',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'brand-monographs',
    categoryId: 'design',
    title: {
      en: 'Brand Architecture & Editorial Typography',
      ar: 'هندسة العلامات التجارية والتايبوغرافي التحريري',
    },
    category: { en: 'LinkedIn Verified Credential', ar: 'اعتماد موثّق عبر LinkedIn' },
    issuer: { en: 'LinkedIn Certifications Archive', ar: 'أرشيف شهادات LinkedIn' },
    year: '2024',
    issuedTo: 'Issued to: Adham Ahmed (Adham Medhat)',
    image: ASSETS.ventureDesign,
    imageAlt: {
      en: 'Brand architecture and editorial typography portfolio certification for Adham Medhat',
      ar: 'اعتماد هندسة العلامات التجارية والتصميم التحريري لأدهم مدحت',
    },
    description: {
      en: 'Advanced methodology in visual identity guidelines, bilingual Arabic-Latin typographic pairing, luxury print collateral, and cohesive brand books.',
      ar: 'منهجية متقدمة في بناء أدلة الهوية البصرية، مواءمة الخطوط العربية واللاتينية، وتصميم المطبوعات والكتب التعريفية للعلامات التجارية.',
    },
    highlights: {
      en: [
        'Complete Brand Books & Usage Systems',
        'Bilingual Arabic & English Typography',
        'Art Direction for Digital & Physical Touchpoints',
      ],
      ar: [
        'إعداد أدلة الهوية البصرية الشاملة',
        'التناغم بين الخطوط العربية والإنجليزية',
        'الإخراج الفني للمنتجات الرقمية والمطبوعة',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'elingenium-internship',
    categoryId: 'design',
    title: {
      en: 'Summer Internship — Creative Agency Practice',
      ar: 'التدريب الصيفي في الإبداع وتطوير العلامات التجارية',
    },
    category: { en: 'Creative Agency Internship', ar: 'تدريب عملي معتمد في وكالة إبداعية' },
    issuer: { en: 'Elingenium Creative Agency', ar: 'وكالة إلينجينيوم الإبداعية (Elingenium)' },
    year: '2025',
    issuedTo: 'Issued to: Adham ahmed Medhat',
    image: ASSETS.certificates.elingeniumInternship,
    imageAlt: {
      en: 'Elingenium Creative Agency Summer Internship Vol.3 certificate awarded to Adham ahmed Medhat',
      ar: 'شهادة إتمام التدريب الصيفي في وكالة إلينجينيوم الإبداعية لأدهم أحمد مدحت',
    },
    description: {
      en: 'Professional creative agency summer internship demonstrating exceptional dedication, cross-media campaign execution, visual brand design, and rapid creative problem solving.',
      ar: 'برنامج تدريب صيفي احترافي في وكالة Elingenium الإبداعية لتطوير الحملات الإعلانية متعددة الوسائط، تصميم هويات العلامات التجارية، وحلول التواصل البصري الحديث.',
    },
    highlights: {
      en: [
        'Elingenium Summer Internship Vol.3 Completion',
        'Visual Identity Systems & Brand Collateral Production',
        'Signed by Co-Founders Mohamed & Eslam El Desoki (2025)',
      ],
      ar: [
        'إتمام برنامج التدريب الصيفي المكثف Vol.3',
        'إنتاج أصول الهويات البصرية ومواد الحملات الإعلانية',
        'معتمدة من الشركاء المؤسسين محمد وإسلام الدسوقي (2025)',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },

  // --- Entrepreneurship & Ventures ---
  {
    id: 'kkux-freelancing',
    categoryId: 'entrepreneurship',
    title: {
      en: 'Freelancing & Independent Venture Strategy',
      ar: 'ريادة العمل الحر وإدارة المشاريع المستقلة',
    },
    category: { en: 'University & Enterprise Credential', ar: 'اعتماد جامعي وشراكة ريادية' },
    issuer: { en: 'King Khalid University (KKUx) & Hsoub', ar: 'جامعة الملك خالد (KKUx) ومنصة حسوب' },
    year: '2024',
    issuedTo: 'Issued to: Adham Ahmed Medhat · أدهم أحمد مدحت',
    image: ASSETS.certificates.freelancingKkux,
    imageAlt: {
      en: 'King Khalid University platform KKUx and Hsoub Freelancing Certificate awarded to Adham Ahmed Medhat',
      ar: 'شهادة العمل الحر المعتمدة من منصة KKUx بجامعة الملك خالد وحسوب باسم أدهم أحمد مدحت',
    },
    description: {
      en: 'Strategic program developed by King Khalid University in partnership with Hsoub focusing on freelancing business operations, client contract negotiation, digital consulting, and micro-agency scaling.',
      ar: 'برنامج استراتيجي من جامعة الملك خالد بالشراكة مع منصة حسوب لتأسيس وإدارة مشاريع العمل الحر، التفاوض وصياغة العقود الرقمية، وبناء مكاتب التصميم والاستشارات المستقلة.',
    },
    highlights: {
      en: [
        'Client Acquisition & High-Ticket Retainers',
        'Digital Contract Structuring & Value Pricing',
        'Official KKUx & Hsoub Joint Accreditation',
      ],
      ar: [
        'استقطاب وإدارة العملاء وعقود العمل الحر',
        'هيكلة العقود الرقمية والتسعير القائم على القيمة',
        'اعتماد مشترك بين جامعة الملك خالد وحسوب',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'ecommerce-fabrication',
    categoryId: 'entrepreneurship',
    title: {
      en: 'Digital Commerce & Production Management',
      ar: 'إدارة التجارة الرقمية وعمليات الإنتاج الحديث',
    },
    category: { en: 'Venture Operations Record', ar: 'سجل إدارة العمليات والمشاريع' },
    issuer: { en: 'RST Central Operations', ar: 'عمليات RST Central' },
    year: '2025',
    issuedTo: 'Issued to: Adham Ahmed (Adham Medhat)',
    image: ASSETS.ventureRst,
    imageAlt: {
      en: 'Digital commerce and precision production management for RST Central',
      ar: 'إدارة التجارة الرقمية والإنتاج الدقيق في RST Central',
    },
    description: {
      en: 'Designing scalable order pipelines, automated business concierge support, and precision quality assurance for custom fabrication clients.',
      ar: 'تصميم مسارات طلبات قابلة للتوسع، أتمتة خدمة عملاء الأعمال، وضبط معايير الجودة لعملاء التصنيع الرقمي المخصص.',
    },
    highlights: {
      en: [
        'Automated Client Concierge & Order Intake',
        'Quality Control & Small-Batch Production',
        'End-to-End Customer Delivery Experience',
      ],
      ar: [
        'أتمتة استقبال الطلبات وخدمة العملاء',
        'ضبط الجودة والإنتاج المخصص',
        'إدارة تجربة العميل حتى التسليم',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'rst-leadership',
    categoryId: 'entrepreneurship',
    title: {
      en: 'RST Central — Founding & Fabrication Operations',
      ar: 'تأسيس وقيادة عمليات التصنيع الرقمي — RST Central',
    },
    category: { en: 'Entrepreneurial Record', ar: 'سجل ريادة الأعمال والتأسيس' },
    issuer: { en: 'RST Central Enterprise', ar: 'مؤسسة RST Central' },
    year: 'Founder',
    issuedTo: 'Issued to: Adham Ahmed (Adham Medhat)',
    image: ASSETS.ventureRst,
    imageAlt: {
      en: 'RST Central precision digital fabrication and manufacturing studio led by Adham Medhat',
      ar: 'استوديو التصنيع الرقمي الدقيق لمنصة RST Central التي أسسها أدهم مدحت',
    },
    description: {
      en: 'End-to-end founding leadership of RST Central, bridging precision digital fabrication, product engineering workflows, and direct-to-client e-commerce.',
      ar: 'قيادة تأسيس وتشغيل RST Central لربط تقنيات التصنيع الرقمي الدقيق وتطوير المنتجات بمنصة تجارة إلكترونية حديثة موجهة للعملاء.',
    },
    highlights: {
      en: [
        'End-to-End Digital Fabrication Pipeline',
        'Brand Strategy & E-Commerce Fulfillment',
        'Client Prototyping & Custom Production',
      ],
      ar: [
        'سلسلة متكاملة للتصنيع الرقمي الدقيق',
        'استراتيجية العلامة التجارية والتجارة الإلكترونية',
        'تنفيذ النماذج الأولية والإنتاج المخصص',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },

  // --- Academic Studies & Clinical Track (STRICTLY AT THE END OF THE ARRAY) ---
  {
    id: 'horus-medical-organizer',
    categoryId: 'medical',
    title: {
      en: 'Annual Medical Student Conference — Lead Organizer',
      ar: 'تنظيم المؤتمر السنوي لطلاب كلية الطب البشري بجامعة حورس',
    },
    category: { en: 'Academic Medical Leadership & Organizing', ar: 'قيادة وتنظيم المؤتمرات الطبية الأكاديمية' },
    issuer: { en: 'Horus University · Faculty of Medicine', ar: 'جامعة حورس · كلية الطب البشري' },
    year: '2025',
    issuedTo: 'Honoring: Adham Medhat · أدهم مدحت (Organizer)',
    image: ASSETS.certificates.medicalOrganizerHorus,
    imageAlt: {
      en: 'Horus University Faculty of Medicine Certificate of Attendance as Organizer presented to Adham Medhat',
      ar: 'شهادة تنظيم مؤتمر طلاب الطب بجامعة حورس باسم أدهم مدحت',
    },
    description: {
      en: 'Official recognition for active leadership and organizing of the 1st Annual Medical Student Conference: "Innovation and Impact: Medical Students Leading the Change" at Horus University Faculty of Medicine, New Damietta.',
      ar: 'تكريم رسمي للجهود القيادية والتنظيمية في إدارة وتنسيق المؤتمر السنوي الأول لطلاب كلية الطب البشري: "الابتكار والأثر: طلاب الطب يقودون التغيير" بجامعة حورس بدمياط الجديدة.',
    },
    highlights: {
      en: [
        'Conference Organization & Scientific Logistics',
        'Medical Student Community Leadership',
        'Held at Horus University Faculty of Medicine',
      ],
      ar: [
        'تنظيم الفعاليات واللوجستيات العلمية للمؤتمر',
        'القيادة والمشاركة الفعالة في المجتمع الطبي الطلابي',
        'عُقد بكلية الطب البشري — جامعة حورس',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'horus-medical-honor',
    categoryId: 'medical',
    title: {
      en: 'Letter of Commendation & Appreciation — Medical Leadership',
      ar: 'شهادة شكر وتقدير للمساهمة القيادية والتنظيمية (طب جامعة حورس)',
    },
    category: { en: 'Dean & Leadership Commendation', ar: 'تكريم رسمي من عمادة الكلية وإدارة المؤتمر' },
    issuer: { en: 'Horus University · Dean of Faculty of Medicine', ar: 'جامعة حورس · عمادة كلية الطب البشري' },
    year: '2025',
    issuedTo: 'Honoring: Adham Medhat · أدهم مدحت',
    image: ASSETS.certificates.medicalHonorHorus,
    imageAlt: {
      en: 'Horus University Faculty of Medicine Certificate of Appreciation and Commendation awarded to Adham Medhat',
      ar: 'شهادة شكر وتقدير من كلية الطب بجامعة حورس للطالب أدهم مدحت لمساهمته الفعالة في المؤتمر',
    },
    description: {
      en: 'Official commendation from Dean Prof. Maha Maher and Vice Dean Prof. Amr El-Karef honoring Adham Medhat for outstanding dedication and impactful contributions to the scientific and organizational success of the 1st Annual Medical Student Conference.',
      ar: 'شهادة شكر وتقدير رسمية موقعة من عميد الكلية أ.د. مها ماهر ووكيل الكلية لشئون التعليم والطلاب أ.د. عمرو الكارف تقديراً للمشاركة الفعالة في شتى جوانب المؤتمر التنظيمية والعلمية.',
    },
    highlights: {
      en: [
        'Commendation Signed by Dean Prof. Maha Maher',
        'Scientific & Operational Execution Honors',
        'Faculty of Medicine · Horus University (April 2025)',
      ],
      ar: [
        'تكريم رسمي بتوقيع عميد الكلية أ.د. مها ماهر',
        'تقدير للمساهمة الفعالة في الجوانب التنظيمية والعلمية',
        'كلية الطب البشري — جامعة حورس (أبريل 2025)',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'horus-medical-attendance',
    categoryId: 'medical',
    title: {
      en: 'Annual Medical Student Conference — Scientific Sessions',
      ar: 'حضور الجلسات العلمية لمؤتمر طلاب الطب (جامعة حورس)',
    },
    category: { en: 'Academic Conference Attendance', ar: 'حضور مؤتمر علمي طبي معتمد' },
    issuer: { en: 'Horus University · Faculty of Medicine', ar: 'جامعة حورس · كلية الطب البشري' },
    year: '2025',
    issuedTo: 'Presented to: Adham Ahmed Medhat · أدهم أحمد مدحت',
    image: ASSETS.certificates.medicalAttendanceHorus,
    imageAlt: {
      en: 'Horus University Faculty of Medicine 1st Annual Conference Attendance certificate presented to Adham Ahmed Medhat',
      ar: 'شهادة حضور المؤتمر السنوي الأول لطلاب طب جامعة حورس باسم أدهم أحمد مدحت',
    },
    description: {
      en: 'Participation in cutting-edge clinical discussions and medical research presentations during the 1st Annual Medical Student Conference at Horus University Egypt.',
      ar: 'المشاركة الفعالة في الجلسات العلمية وحلقات النقاش السريرية والبحثية المتقدمة بالمؤتمر السنوي الأول لطلاب الطب بجامعة حورس.',
    },
    highlights: {
      en: [
        'Clinical Insights & Student Healthcare Initiatives',
        'Medical Research Presentations & Case Reviews',
        'Certified by Dean Prof. Al Said Abdel-Hady',
      ],
      ar: [
        'الرؤى السريرية والمبادرات الصحية المبتكرة',
        'استعراض الأبحاث الطبية والحالات السريرية',
        'معتمدة من عميد الكلية أ.د. السعيد عبد الهادي',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'mansoura-future-medicine',
    categoryId: 'medical',
    title: {
      en: 'The Future of Medicine & Healthcare: Scientific Conference',
      ar: 'مؤتمر مستقبل الطب والرعاية الصحية (جامعة المنصورة الأهلية)',
    },
    category: { en: 'National Medical Conference Attendance', ar: 'حضور مؤتمر طبي علمي وطني' },
    issuer: { en: 'Mansoura National University · Faculty of Medicine', ar: 'جامعة المنصورة الأهلية · كلية الطب' },
    year: '2025',
    issuedTo: 'Presented to: Adham Ahmed Madhat',
    image: ASSETS.certificates.futureMedicineMansoura,
    imageAlt: {
      en: 'Faculty of Medicine Mansoura National University 2nd Annual Scientific Conference certificate awarded to Adham Ahmed Madhat',
      ar: 'شهادة حضور المؤتمر العلمي السنوي الثاني لطب المنصورة الأهلية باسم أدهم أحمد مدحت',
    },
    description: {
      en: 'Participation in the 2nd Annual Scientific Conference "The Future of Medicine and Healthcare: Insights from Research" organized by the Faculty of Medicine, Mansoura National University, focusing on translational medicine, oncology research, and next-generation clinical therapies.',
      ar: 'المشاركة في المؤتمر العلمي السنوي الثاني "مستقبل الطب والرعاية الصحية: رؤى من واقع البحث العلمي" الذي نظمته كلية الطب بجامعة المنصورة الأهلية لمناقشة أحدث التطورات الطبية والبحثية.',
    },
    highlights: {
      en: [
        'Translational Medical Insights & Clinical Innovation',
        'Healthcare Advancements & Research Methodology',
        'Organized by MNU Faculty of Medicine (April 2025)',
      ],
      ar: [
        'أحدث مخرجات الأبحاث الطبية والسريرية التطبيقية',
        'الابتكار في الرعاية الصحية ومنهجيات العلاج الحديث',
        'تنظيم كلية الطب — جامعة المنصورة الأهلية',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'prof-shokeir-research',
    categoryId: 'medical',
    title: {
      en: 'Medical Research Methodology & Editorial Ethics',
      ar: 'منهجية وأخلاقيات البحث العلمي والنشر الطبي (أ.د. أحمد شقير)',
    },
    category: { en: 'Advanced Medical Research Workshop', ar: 'ورشة عمل بحثية طبية متقدمة' },
    issuer: { en: 'Prof. Ahmed Shokeir · Arab Journal of Urology', ar: 'أ.د. أحمد شقير · المجلة العربية لجراحة المسالك' },
    year: '2025',
    issuedTo: 'Presented to: Adham Ahmed Madhat',
    image: ASSETS.certificates.researchWorkshopShokeir,
    imageAlt: {
      en: 'Certificate of Attendance for workshop How to be a good researcher by Prof. Ahmed Shokeir awarded to Adham Ahmed Madhat',
      ar: 'شهادة ورشة عمل منهجية البحث الطبي مع البروفيسور أحمد شقير باسم أدهم أحمد مدحت',
    },
    description: {
      en: 'Intensive workshop "Step by step from A to Z: How to be a good researcher, Advice from an editor" lectured by world-renowned Prof. Ahmed Shokeir (former Director of Mansoura Urology & Nephrology Center, Editor-in-Chief of the Arab Journal of Urology, Member of the Supreme Committee for Research Ethics).',
      ar: 'ورشة عمل تدريبية مكثفة "خطوة بخطوة من الألف إلى الياء: كيف تكون باحثاً متميزاً — نصائح من رئيس التحرير" بإشراف العالم الجليل أ.د. أحمد شقير (مدير مركز الكلى والمسالك البولية بالمنصورة ورئيس تحرير المجلة العربية للمسالك البولية وعضو اللجنة العليا لأخلاقيات البحث العلمي).',
    },
    highlights: {
      en: [
        'Medical Research Design & Peer-Review Standards',
        'Scientific Paper Structuring & Publication Ethics',
        'Lectured by World-Renowned Prof. Ahmed Shokeir',
      ],
      ar: [
        'تصميم الأبحاث الطبية ومعايير التحكيم الدولي',
        'صياغة الأوراق العلمية وأخلاقيات النشر الطبي',
        'بإشراف العالم الجليل أ.د. أحمد شقير',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'horus-medical-2nd-annual',
    categoryId: 'medical',
    title: {
      en: '2nd Annual Student Medical Conference (The Future Physician)',
      ar: 'المؤتمر العلمي السنوي الثاني لطلاب طب جامعة حورس (The Future Physician)',
    },
    category: { en: 'Academic Conference Attendance', ar: 'حضور مؤتمر علمي طبي معتمد' },
    issuer: { en: 'Horus University · Faculty of Medicine', ar: 'جامعة حورس · كلية الطب البشري' },
    year: '2026',
    issuedTo: 'Presented to: Adham Ahmed Medhat · أدهم أحمد مدحت',
    image: ASSETS.certificates.medicalConference2ndHorus,
    imageAlt: {
      en: 'Horus University Faculty of Medicine 2nd Annual Conference Attendance certificate presented to Adham Ahmed Medhat',
      ar: 'شهادة حضور المؤتمر السنوي الثاني لطلاب طب جامعة حورس باسم أدهم أحمد مدحت',
    },
    description: {
      en: 'Participation in the 2nd Annual Student Medical Conference "The Future Physician: Mind, Innovation and Responsible Care" organized by the Faculty of Medicine at Horus University Egypt, exploring future healthcare frameworks, clinical paradigms, and biomedical innovations.',
      ar: 'المشاركة الفعالة في فعاليات المؤتمر العلمي السنوي الثاني لطلاب كلية الطب البشري بجامعة حورس: "The Future Physician: Mind, Innovation and Responsible Care"، لمناقشة أحدث التطورات الطبية والجراحية والابتكار المسؤول في الرعاية الصحية.',
    },
    highlights: {
      en: [
        'Theme: The Future Physician: Mind, Innovation & Care',
        'Clinical Practice & Biomedical Advancements',
        'Faculty of Medicine · Horus University (April 2026)',
      ],
      ar: [
        'شعار المؤتمر: طبيب المستقبل، الابتكار والرعاية المسؤولة',
        'تطورات الممارسة السريرية والبحث الطبي التطبيقي',
        'كلية الطب البشري — جامعة حورس (أبريل 2026)',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'horus-medical-2nd-annual-organizer',
    categoryId: 'medical',
    title: {
      en: '2nd Annual Student Medical Conference — Organizer',
      ar: 'تنظيم المؤتمر السنوي الثاني لطلاب طب جامعة حورس',
    },
    category: { en: 'Academic Medical Leadership & Organizing', ar: 'تنظيم المؤتمرات الطبية الأكاديمية' },
    issuer: { en: 'Horus University · Faculty of Medicine', ar: 'جامعة حورس · كلية الطب البشري' },
    year: '2026',
    issuedTo: 'Presented to: Adham Ahmed Medhat · أدهم أحمد مدحت',
    image: ASSETS.certificates.medicalConference2ndOrganizerHorus,
    imageAlt: {
      en: 'Certificate of Appreciation for Adham Ahmed Medhat as an organizer of the 2nd Annual Student Medical Conference at Horus University',
      ar: 'شهادة تقدير لأدهم أحمد مدحت بصفته منظّمًا للمؤتمر السنوي الثاني لطلاب طب جامعة حورس',
    },
    description: {
      en: 'Certificate of Appreciation for organizing “The Future Physician: Mind, Innovation and Responsible Care,” held on April 16, 2026, at Horus University Faculty of Medicine. Adham handled attendee registration as part of the student organizing committee.',
      ar: 'شهادة تقدير للمشاركة في تنظيم مؤتمر «طبيب المستقبل: الفكر والابتكار والرعاية المسؤولة»، المنعقد في ١٦ أبريل ٢٠٢٦ بكلية الطب البشري بجامعة حورس. تولّى أدهم تسجيل الحضور ضمن لجنة التنظيم الطلابية.',
    },
    highlights: {
      en: ['Student organizing committee', 'Attendee registration', 'Horus University Faculty of Medicine · April 16, 2026'],
      ar: ['لجنة التنظيم الطلابية', 'تسجيل الحضور', 'كلية الطب البشري بجامعة حورس · ١٦ أبريل ٢٠٢٦'],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
  {
    id: 'medical-studies',
    categoryId: 'medical',
    title: {
      en: 'Faculty of Medicine — Undergraduate Academic Studies',
      ar: 'كلية الطب البشري — قيد الدراسة الأكاديمية (طالب حالي)',
    },
    category: { en: 'Current Undergraduate Track (MBBS)', ar: 'طالب مقيد — كلية الطب البشري (قيد الدراسة)' },
    issuer: { en: 'Horus University (جامعة حورس)', ar: 'جامعة حورس (دمياط الجديدة)' },
    year: 'In Progress',
    issuedTo: 'Enrolled Student: Adham Ahmed (Adham Medhat) · طالب مقيد',
    image: ASSETS.certMedical,
    imageAlt: {
      en: 'Faculty of Medicine Horus University academic folder representing Adham Medhat undergraduate medical studies',
      ar: 'ملف كلية الطب البشري بجامعة حورس الخاص بدراسة الطالب أدهم مدحت',
    },
    description: {
      en: 'Currently enrolled undergraduate student in the Bachelor of Medicine and Surgery (MBBS) program at Horus University Faculty of Medicine. Representing foundational medical education, clinical inquiry, and evidence-based diagnostic methodology.',
      ar: 'طالب مقيد حالياً لدراسة بكالوريوس الطب والجراحة (MBBS) بكلية الطب البشري بجامعة حورس بدمياط الجديدة. يوثّق هذا المسار مرحلة الدراسة والتدريب الأكاديمي والسريري الحالية وليس شهادة تخرج.',
    },
    highlights: {
      en: [
        'Biomedical Foundations & Pathophysiology',
        'Clinical Diagnostic Methodology',
        'Active Undergraduate Academic Standing',
      ],
      ar: [
        'العلوم الطبية الحيوية والأسس التشخيصية',
        'المنهجية السريرية المبنية على الدليل',
        'قيد دراسي جامعي منتظم (طالب)',
      ],
    },
    linkedinUrl: LINKEDIN_CERTIFICATIONS_URL,
  },
];

