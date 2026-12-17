import { PUBLIC_MEDIA_ASSETS } from './entityConfig';

export type Language = 'en' | 'ar';
export type CredentialCategoryId = 'all' | 'business' | 'technology' | 'design' | 'entrepreneurship' | 'medical';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface JourneyPillar {
  id: string;
  index: string;
  shortTitle: LocalizedText;
  title: LocalizedText;
  institution: LocalizedText;
  summary: LocalizedText;
  narrative: LocalizedText;
  focusAreas: { en: string[]; ar: string[] };
  synthesisNote: LocalizedText;
}

export interface CredentialItem {
  id: string;
  categoryId: Exclude<CredentialCategoryId, 'all'>;
  title: LocalizedText;
  category: LocalizedText;
  issuer: LocalizedText;
  year: string;
  issuedTo: string;
  image: string;
  imageAlt: LocalizedText;
  description: LocalizedText;
  highlights: { en: string[]; ar: string[] };
  linkedinUrl: string;
  verifyUrl?: string;
  verifyLabel?: LocalizedText;
  isUserUploaded?: boolean;
}

export interface VentureItem {
  id: string;
  size: 'featured' | 'standard';
  eyebrow: LocalizedText;
  title: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  detailBody: LocalizedText;
  capabilities: { en: string[]; ar: string[] };
  image: string;
  imageAlt: LocalizedText;
  externalUrl?: string;
  externalLabel?: LocalizedText;
}

export interface SocialLinkItem {
  id: 'linkedin' | 'telegram' | 'instagram' | 'youtube' | 'facebook' | 'whatsapp';
  name: string;
  handle: string;
  role: LocalizedText;
  url: string;
}

export interface PressFeatureItem {
  id: string;
  outlet: string;
  author: LocalizedText;
  dateLabel: LocalizedText;
  dateIso: string;
  headline: LocalizedText;
  summary: LocalizedText;
  highlights: { en: string[]; ar: string[] };
  quote: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  articleUrl: string;
}

export const ASSETS = {
  portrait: PUBLIC_MEDIA_ASSETS.portraitWebp,
  portraitJpg: PUBLIC_MEDIA_ASSETS.portrait,
  ogCover: PUBLIC_MEDIA_ASSETS.ogCover,
  certMicroMba: PUBLIC_MEDIA_ASSETS.certMicroMba,
  certGraphicDesign: PUBLIC_MEDIA_ASSETS.certGraphicDesign,
  certMedical: PUBLIC_MEDIA_ASSETS.certMedical,
  ventureRst: PUBLIC_MEDIA_ASSETS.ventureRst,
  ventureDesign: PUBLIC_MEDIA_ASSETS.ventureDesign,
  certificates: PUBLIC_MEDIA_ASSETS.certificates,
} as const;


export const IDENTITY_METRICS: Array<{
  label: LocalizedText;
  value: LocalizedText;
  sublabel: LocalizedText;
}> = [
  {
    label: { en: 'Academic Track', ar: 'المسار الأكاديمي' },
    value: { en: 'Horus University', ar: 'جامعة حورس' },
    sublabel: { en: 'Faculty of Medicine (MBBS)', ar: 'كلية الطب البشري' },
  },
  {
    label: { en: 'Executive Education', ar: 'التعليم الإداري' },
    value: { en: 'Micro MBA', ar: 'مايكرو MBA' },
    sublabel: { en: 'Strategic Business Management', ar: 'الإدارة الاستراتيجية للأعمال' },
  },
  {
    label: { en: 'Venture Leadership', ar: 'ريادة الأعمال' },
    value: { en: 'RST Central', ar: 'RST Central' },
    sublabel: { en: 'Founder · Digital Fabrication', ar: 'المؤسس · التصنيع الرقمي' },
  },
  {
    label: { en: 'Unified Handle', ar: 'الهوية الرقمية الموحدة' },
    value: { en: '@adhamrst', ar: '@adhamrst' },
    sublabel: { en: 'Adham Ahmed Medhat', ar: 'أدهم أحمد مدحت' },
  },
];


export const UI_COPY = {
  nav: {
    journey: { en: 'Journey', ar: 'المسار' },
    credentials: { en: 'Credentials', ar: 'الشهادات' },
    ventures: { en: 'RST Central', ar: 'RST Central' },
    press: { en: 'Press', ar: 'الإعلام' },
    connect: { en: 'Connect', ar: 'التواصل' },
    vcard: { en: 'Download vCard', ar: 'حفظ جهة الاتصال' },
    vcardSaved: { en: 'vCard Saved', ar: 'تم حفظ البطاقة' },
  },
  audio: {
    play: { en: 'Calm Jazz', ar: 'جاز هادئ' },
    playing: { en: 'Jazz Playing', ar: 'الجاز يعمل' },
    ariaPlay: { en: 'Play calm background jazz music', ar: 'تشغيل موسيقى جاز هادئة' },
    ariaPause: { en: 'Mute background jazz music', ar: 'إيقاف موسيقى الجاز' },
  },
  hero: {
    kicker: {
      en: 'Based in Egypt · Available Globally · Medical Student & Founder',
      ar: 'مصر · متاح للمشاريع عالمياً · طالب طب بشري ومؤسس RST Central',
    },
    displayName: {
      en: 'Adham Medhat',
      ar: 'أدهم مدحت',
    },
    tagline: {
      en: 'Founder of RST Central and medical student at Horus University.',
      ar: 'مؤسس RST Central وطالب طب بشري بجامعة حورس.',
    },
    description: {
      en: 'I design visual identities and bring them to life in print and laser engraving through RST Central. Alongside my medical studies in Egypt, I’ve completed a Micro MBA in Strategic Management.',
      ar: 'أصمّم الهويات البصرية وأحوّلها إلى مطبوعات ومنتجات محفورة بالليزر من خلال RST Central. وإلى جانب دراستي للطب في مصر، حصلت على شهادة Micro MBA في الإدارة الاستراتيجية.',
    },
    ctaPrimary: { en: 'Download vCard', ar: 'تحميل كارت التواصل' },
    ctaConnect: { en: 'Connect · @adhamrst', ar: 'تواصل عبر @adhamrst' },
    ctaExplore: { en: 'Explore Credentials', ar: 'معرض الشهادات' },
    portraitCaption: {
      en: 'Official Portrait · Adham Medhat (@adhamrst)',
      ar: 'الصورة الرسمية · أدهم مدحت (@adhamrst)',
    },
  },
  marquee: {
    en: [
      'Horus University Faculty of Medicine',
      'Micro MBA in Strategic Management',
      'Founder at RST Central',
      'Visual Identity & Graphic Design',
      'Digital Fabrication & E-Commerce',
      'Adham Ahmed Medhat · @adhamrst',
    ],
    ar: [
      'كلية الطب البشري بجامعة حورس',
      'شهادة Micro MBA في الإدارة الاستراتيجية',
      'مؤسس منصة RST Central',
      'التصميم الجرافيكي والهوية البصرية',
      'التصنيع الرقمي والتجارة الإلكترونية',
      'أدهم أحمد مدحت · @adhamrst',
    ],
  },
  journey: {
    kicker: { en: 'My journey', ar: 'مساري' },
    heading: {
      en: 'What I study and what I build',
      ar: 'بين دراستي وشغلي',
    },
    lead: {
      en: 'Explore my medical studies, management training and work in design and production at RST Central.',
      ar: 'هنا هتلاقي تفاصيل دراستي للطب والإدارة، وشغلي في التصميم والإنتاج في RST Central.',
    },
    focusHeading: { en: 'Core Focus Areas', ar: 'مجالات التركيز الأساسية' },
    synthesisHeading: { en: 'Cross-Disciplinary Link', ar: 'نقطة الترابط' },
  },
  credentials: {
    kicker: { en: 'Credentials and experience', ar: 'المؤهلات والخبرات' },
    heading: {
      en: 'Training, studies and projects',
      ar: 'الدراسة والتدريب والمشروعات',
    },
    lead: {
      en: 'Filter by subject or search by name. Open an entry to see its details and full-size image.',
      ar: 'اختار المجال أو ابحث بالاسم، وافتح أي صورة عشان تشوفها بالحجم الكامل مع التفاصيل.',
    },
    addCertificate: {
      en: 'Owner Publisher Studio',
      ar: 'استوديو المالك للنشر',
    },
    lockOwnerMode: {
      en: 'Lock Owner Mode',
      ar: 'إغلاق وضع المالك',
    },
    searchPlaceholder: {
      en: 'Search certificates, issuer, or year...',
      ar: 'ابحث باسم الشهادة أو الجهة المانحة أو السنة...',
    },
    clearSearch: {
      en: 'Clear search',
      ar: 'مسح البحث',
    },
    emptyTitle: {
      en: 'No credentials match your filter',
      ar: 'لا توجد شهادات مطابقة لنتيجة البحث',
    },
    emptyReset: {
      en: 'Reset filters',
      ar: 'عرض كل الشهادات',
    },
    copyCertLink: {
      en: 'Copy Link',
      ar: 'نسخ رابط الشهادة',
    },
    copiedCertLink: {
      en: 'Link Copied',
      ar: 'تم نسخ الرابط',
    },
    uploadModalTitle: {
      en: 'Owner Certificate & Entity Studio',
      ar: 'استوديو المالك — الشهادات و Knowledge Panel',
    },
    uploadModalNote: {
      en: 'Private owner-only tool (hidden from visitors). Automatically formats certificate filenames, Cloudinary public_id, SEO/GEO alt tags, and Schema.org JSON-LD.',
      ar: 'أداة خاصة بصاحب الموقع فقط (مخفية تماماً عن الزوار). تضبط تلقائياً اسم ملف الشهادة ومعرّف Cloudinary ووسوم الـ SEO والـ GEO وكود Schema.org.',
    },
    uploadImageLabel: { en: 'Certificate Image', ar: 'صورة الشهادة' },
    uploadImageHint: {
      en: 'Select PNG, JPG, or WebP from your device',
      ar: 'اختر صورة الشهادة (PNG أو JPG أو WebP)',
    },
    uploadTitleLabel: { en: 'Certificate Title', ar: 'اسم الشهادة' },
    uploadTitlePlaceholder: {
      en: 'e.g., Clinical Leadership & Healthcare Management',
      ar: 'مثال: شهادة القيادة السريرية وإدارة الرعاية الصحية',
    },
    uploadIssuerLabel: { en: 'Issuing Organization', ar: 'الجهة المانحة' },
    uploadIssuerPlaceholder: {
      en: 'e.g., Horus University / Coursera / LinkedIn Learning',
      ar: 'مثال: جامعة حورس / Coursera / LinkedIn Learning',
    },
    uploadYearLabel: { en: 'Year', ar: 'السنة' },
    uploadCategoryLabel: { en: 'Discipline', ar: 'التخصص' },
    uploadUrlLabel: {
      en: 'LinkedIn Credential URL (optional)',
      ar: 'رابط الشهادة على LinkedIn (اختياري)',
    },
    uploadSubmit: { en: 'Preview in Gallery & Generate Code', ar: 'معاينة في المعرض وتوليد الكود' },
    uploadErrorTitle: { en: 'Please enter the certificate title.', ar: 'يرجى كتابة اسم الشهادة.' },
    uploadErrorIssuer: { en: 'Please enter the issuing organization.', ar: 'يرجى كتابة الجهة المانحة.' },
    uploadErrorImage: { en: 'Please select a certificate image or paste a Cloudinary URL.', ar: 'يرجى اختيار صورة أو لصق رابط Cloudinary.' },
    removeUploaded: { en: 'Remove Preview', ar: 'إزالة المعاينة' },
    viewAllLinkedin: {
      en: 'Full LinkedIn Archive',
      ar: 'كل الشهادات على LinkedIn',
    },
    inspectButton: { en: 'Inspect', ar: 'تكبير' },
    autoplayPause: { en: 'Pause', ar: 'إيقاف' },
    autoplayPlay: { en: 'Autoplay', ar: 'تشغيل' },
    prevLabel: { en: 'Previous credential', ar: 'الشهادة السابقة' },
    nextLabel: { en: 'Next credential', ar: 'الشهادة التالية' },
    lightboxClose: { en: 'Close lightbox', ar: 'إغلاق نافذة التكبير' },
    lightboxZoomIn: { en: 'Zoom In', ar: 'تكبير إضافي' },
    lightboxZoomOut: { en: 'Reset Zoom', ar: 'الحجم الطبيعي' },
    entityAlignmentNote: {
      en: 'Official Identity Alignment: Adham Ahmed · Adham Medhat · أدهم مدحت',
      ar: 'توثيق تطابق الهوية الرقمية: Adham Ahmed · Adham Medhat · أدهم مدحت',
    },
  },
  qrPass: {
    buttonLabel: { en: 'QR Pass', ar: 'بطاقة QR' },
    modalTitle: { en: 'Digital Contact Pass', ar: 'بطاقة التواصل الرقمية (QR)' },
    modalSubtitle: {
      en: 'Scan directly from any phone camera to open the official website or save Adham Medhat to contacts.',
      ar: 'امسح الكود مباشرة من كاميرا أي هاتف لفتح الموقع الرسمي أو حفظ بيانات أدهم مدحت فوراً في جهات الاتصال.',
    },
    modeWebsite: { en: 'Official Website', ar: 'الموقع الرسمي' },
    modeVcard: { en: 'Direct Contact (vCard)', ar: 'حفظ جهة الاتصال (vCard)' },
    downloadPng: { en: 'Save QR Image', ar: 'حفظ صورة الـ QR' },
    copyUrl: { en: 'Copy Link', ar: 'نسخ الرابط' },
    copiedUrl: { en: 'Link Copied', ar: 'تم النسخ' },
    sharePass: { en: 'Share Pass', ar: 'مشاركة البطاقة' },
    close: { en: 'Close QR Pass', ar: 'إغلاق بطاقة QR' },
  },
  faq: {
    kicker: { en: 'FAQ', ar: 'أسئلة شائعة' },
    heading: {
      en: 'Questions about my work and studies',
      ar: 'أسئلة عن شغلي ودراستي',
    },
    lead: {
      en: 'Find out what I study at Horus University, what RST Central does and how to get in touch.',
      ar: 'هنا هتلاقي إجابات عن دراستي في جامعة حورس، وخدمات RST Central، وطرق التواصل.',
    },
  },
  ventures: {
    kicker: { en: 'Flagship Venture · Founder', ar: 'المشروع الرئيسي · المؤسس' },
    heading: {
      en: 'RST Central: design, print and laser engraving',
      ar: 'RST Central: التصميم والطباعة والحفر بالليزر',
    },
    viewBrief: { en: 'Read Brief', ar: 'عرض التفاصيل' },
    closeBrief: { en: 'Close Brief', ar: 'إغلاق التفاصيل' },
    capabilitiesHeading: { en: 'Core Operations', ar: 'القدرات التشغيلية' },
  },
  press: {
    kicker: { en: 'Press & Editorial Features', ar: 'الظهور الإعلامي والتغطيات الصحفية' },
    heading: {
      en: 'In the press',
      ar: 'في الصحافة',
    },
    lead: {
      en: 'Read the original feature or download my portrait and a short biography for publication.',
      ar: 'اقرأ المقال الأصلي، أو افتح الملف الصحفي لنبذة قصيرة وصورة شخصية للتحميل.',
    },
    readFeature: { en: 'Read Full Feature', ar: 'قراءة المقال كاملاً' },
    byLabel: { en: 'By', ar: 'بقلم' },
    highlightsHeading: { en: 'Key Milestones Covered', ar: 'أبرز المحاور في التغطية' },
    toggleBriefOpen: { en: 'View Article Brief', ar: 'عرض ملخص المقال' },
    toggleBriefClose: { en: 'Hide Article Brief', ar: 'إخفاء الملخص' },
  },
  connect: {
    kicker: { en: 'Official profiles · RST Central Bot', ar: 'الحسابات الرسمية · وبوت RST Central' },
    heading: {
      en: 'Get in touch',
      ar: 'تواصل معايا',
    },
    lead: {
      en: 'Message me on Telegram or LinkedIn. For a print or design order, send the project details to RST Central on WhatsApp.',
      ar: 'راسلني على تيليجرام أو لينكد إن. لطلبات الطباعة أو التصميم، ابعت تفاصيل المشروع لـ RST Central على واتساب.',
    },
    composerHeading: {
      en: 'RST Central Executive Line',
      ar: 'الخط التنفيذي المباشر · RST Central',
    },
    composerSubnote: {
      en: 'Official Direct Line: +1 (202) 978-0356 · Personal direct messaging via Telegram @adhamrst',
      ar: 'الخط المباشر المعتمد: ‎+1 (202) 978-0356 · وللتواصل الشخصي المباشر عبر تيليجرام @adhamrst',
    },
    composerTopicLabel: { en: 'Inquiry Topic', ar: 'موضوع التواصل' },
    composerMessageLabel: { en: 'Your message', ar: 'رسالتك' },
    composerPlaceholder: {
      en: 'Share your RST Central order, brand identity project, or collaboration inquiry...',
      ar: 'اكتب تفاصيل طلب RST Central أو مشروع الهوية البصرية أو مقترح التعاون...',
    },
    composerError: {
      en: 'Please enter a brief message before preparing your concierge link.',
      ar: 'يرجى كتابة رسالة مختصرة قبل تجهيز رابط المحادثة.',
    },
    composerSubmit: { en: 'Open WhatsApp Chat', ar: 'فتح المحادثة على واتساب' },
    telegramDirect: {
      en: 'Personal Direct: @adhamrst on Telegram',
      ar: 'التواصل الشخصي المباشر: @adhamrst على تيليجرام',
    },
    copyHandle: { en: 'Copy @adhamrst', ar: 'نسخ @adhamrst' },
    copiedHandle: { en: 'Copied @adhamrst', ar: 'تم النسخ' },
  },
  footer: {
    rights: {
      en: 'Adham Medhat (Adham Ahmed Medhat). Official Personal Website.',
      ar: 'أدهم مدحت (أدهم أحمد مدحت). الموقع الرسمي والهوية الرقمية.',
    },
    affiliations: {
      en: 'Based in Egypt · Available Globally · Horus University · Founder, RST Central',
      ar: 'مصر · متاح للمشاريع عالمياً · جامعة حورس · مؤسس منصة RST Central',
    },
    backToTop: { en: 'Back to top', ar: 'العودة للأعلى' },
  },
} as const;

