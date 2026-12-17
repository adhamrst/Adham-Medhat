const MEASUREMENT_ID = 'G-H8WKVX7S8P';
const CONSENT_KEY = 'adham_analytics_consent_v1';
const DISABLE_FLAG = `ga-disable-${MEASUREMENT_ID}` as const;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [DISABLE_FLAG]?: boolean;
};

function getAnalyticsWindow(): AnalyticsWindow | null {
  return typeof window === 'undefined' ? null : (window as AnalyticsWindow);
}

export type AnalyticsConsent = 'granted' | 'denied';
let consent: AnalyticsConsent | null = null;

export type AdhamContentType =
  | 'adham_social'
  | 'adham_venture'
  | 'adham_credential'
  | 'adham_contact';

export function hasGlobalPrivacyControl(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function getAnalyticsConsent(): AnalyticsConsent | null {
  if (typeof window === 'undefined') return null;
  if (hasGlobalPrivacyControl()) return 'denied';
  if (consent) return consent;
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored === 'granted' || stored === 'denied') return stored;
  } catch {
    // A choice still applies to the current page when browser storage is unavailable.
  }
  return null;
}

function applyAnalyticsConsent(choice: AnalyticsConsent | null): void {
  const win = getAnalyticsWindow();
  if (!win) return;
  const enabled = choice === 'granted' && !hasGlobalPrivacyControl()
    && win.location.hostname === 'adham.rstcentral.com';
  win[DISABLE_FLAG] = !enabled;
  const settings = {
    analytics_storage: enabled ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };
  if (win.gtag) {
    win.gtag('consent', 'update', settings);
    return;
  }
  if (!enabled) return;
  win.gtag = function () {
    (win.dataLayer ??= []).push(arguments);
  };
  win.gtag('consent', 'default', settings);
  win.gtag('js', new Date());
  win.gtag('config', MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: win.location.hostname,
    // Attribute referrals without forwarding conversation paths or query strings.
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function setAnalyticsConsent(choice: AnalyticsConsent): void {
  consent = hasGlobalPrivacyControl() ? 'denied' : choice;
  try {
    localStorage.setItem(CONSENT_KEY, consent);
  } catch {
    // Fall back to an in-memory choice.
  }
  applyAnalyticsConsent(consent);
}

export function watchAnalyticsConsent(onChange?: (choice: AnalyticsConsent | null) => void): () => void {
  const sync = () => {
    const choice = getAnalyticsConsent();
    applyAnalyticsConsent(choice);
    onChange?.(choice);
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== CONSENT_KEY && event.key !== null) return;
    consent = null;
    sync();
  };
  sync();
  window.addEventListener('storage', onStorage);
  const onRestore = (event: PageTransitionEvent) => {
    if (event.persisted) {
      consent = null;
      sync();
    }
  };
  window.addEventListener('pageshow', onRestore);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('pageshow', onRestore);
  };
}

export function trackSelectContent(
  contentType: AdhamContentType,
  contentId: string,
  extra?: Record<string, unknown>
): void {
  const win = getAnalyticsWindow();
  if (!win || typeof win.gtag !== 'function') return;
  if (getAnalyticsConsent() !== 'granted' || win[DISABLE_FLAG]) return;
  try {
    win.gtag('event', 'select_content', {
      content_type: contentType,
      content_id: contentId,
      transport_type: 'beacon',
      ...extra,
    });
  } catch {
    // Ignore
  }
}

export function trackWhatsAppClick(source: 'hero' | 'ventures' | 'social_hub' | 'composer'): void {
  const win = getAnalyticsWindow();
  if (!win || typeof win.gtag !== 'function') return;
  if (getAnalyticsConsent() !== 'granted' || win[DISABLE_FLAG]) return;
  try {
    win.gtag('event', 'whatsapp_click', {
      contact_source: source,
      transport_type: 'beacon',
    });
  } catch {
    // Ignore
  }
  trackSelectContent('adham_contact', `whatsapp:${source}`, { contact_source: source });
}
