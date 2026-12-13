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

export function readSharedConsentCookie(): AnalyticsConsent | null {
  if (typeof document === 'undefined') return null;
  try {
    const match = document.cookie.match(/(?:^|;\s*)rst_consent=([^;]+)/);
    if (!match) return null;
    const val = decodeURIComponent(match[1]);
    return val === 'granted' || val === 'denied' ? val : null;
  } catch {
    return null;
  }
}

export function writeSharedConsentCookie(choice: AnalyticsConsent): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  try {
    const host = window.location.hostname;
    const isRstDomain = host === 'rstcentral.com' || host.endsWith('.rstcentral.com');
    const domainPart = isRstDomain ? '; Domain=.rstcentral.com; Secure' : '';
    document.cookie = `rst_consent=${choice}; Path=/; Max-Age=31536000; SameSite=Lax${domainPart}`;
  } catch {
    // Ignore cookie denial
  }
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
  return readSharedConsentCookie();
}

function dispatchGtag(...args: unknown[]): void {
  const win = getAnalyticsWindow();
  if (!win) return;
  if (typeof win.gtag === 'function') {
    win.gtag(...args);
    return;
  }
  (win.dataLayer ??= []).push(args);
}

function applyAnalyticsConsent(choice: AnalyticsConsent | null): void {
  const win = getAnalyticsWindow();
  if (!win) return;
  const explicitlyDenied = hasGlobalPrivacyControl() || choice === 'denied';
  win[DISABLE_FLAG] = explicitlyDenied;
  if (choice === 'granted' || choice === 'denied') {
    dispatchGtag('consent', 'update', {
      analytics_storage: choice,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
}

export function setAnalyticsConsent(choice: AnalyticsConsent): void {
  consent = hasGlobalPrivacyControl() ? 'denied' : choice;
  try {
    localStorage.setItem(CONSENT_KEY, consent);
  } catch {
    // Fall back to an in-memory choice.
  }
  writeSharedConsentCookie(consent);
  applyAnalyticsConsent(consent);
}

export function watchAnalyticsConsent(onChange: (choice: AnalyticsConsent | null) => void): () => void {
  const sync = () => {
    const choice = getAnalyticsConsent();
    applyAnalyticsConsent(choice);
    onChange(choice);
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== CONSENT_KEY && event.key !== null) return;
    consent = null;
    sync();
  };
  sync();
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}

export function trackSelectContent(
  contentType: AdhamContentType,
  contentId: string,
  extra?: Record<string, unknown>
): void {
  const win = getAnalyticsWindow();
  if (!win || typeof win.gtag !== 'function') return;
  if (getAnalyticsConsent() === 'denied') return;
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
  if (getAnalyticsConsent() === 'denied') return;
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
