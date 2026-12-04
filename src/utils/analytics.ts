const MEASUREMENT_ID = 'G-H8WKVX7S8P';
const CONSENT_KEY = 'adham_analytics_consent_v1';
const DISABLE_FLAG = `ga-disable-${MEASUREMENT_ID}` as const;
const PRODUCTION_ORIGIN = 'https://adham.rstcentral.com';
const aggregateToken = import.meta.env.VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN?.trim();
export const hasAggregateAnalytics = /^[a-f\d]{32}$/i.test(aggregateToken ?? '');
const analyticsWindow = window as Window & {
  dataLayer?: unknown[];
  [DISABLE_FLAG]?: boolean;
};

export type AnalyticsConsent = 'granted' | 'denied';
let consent: AnalyticsConsent | null = null;
let tagStarted = false;
let aggregateStarted = false;

export type AdhamContentType =
  | 'adham_social'
  | 'adham_venture'
  | 'adham_credential'
  | 'adham_contact';

export function hasGlobalPrivacyControl(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function getAnalyticsConsent(): AnalyticsConsent | null {
  if (hasGlobalPrivacyControl()) return 'denied';
  if (consent) return consent;
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored === 'granted' || stored === 'denied') return stored;
  } catch {
    // A choice still applies to the current page when browser storage is unavailable.
  }
  return /(?:^|;\s*)rst_consent=denied(?:;|$)/.test(document.cookie) ? 'denied' : null;
}

function gtag(..._args: unknown[]): void {
  (analyticsWindow.dataLayer ??= []).push(arguments);
}

function startAggregateAnalytics(): void {
  try {
    const existing = localStorage.getItem(CONSENT_KEY);
    // Ensure there is room to persist an opt-out before starting the beacon.
    localStorage.setItem(CONSENT_KEY, existing ?? 'pending');
  } catch {
    return;
  }

  aggregateStarted = true;
  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.dataset.cfBeacon = JSON.stringify({ token: aggregateToken, spa: false });
  document.head.appendChild(beacon);
}

function applyAnalyticsConsent(choice: AnalyticsConsent | null): void {
  const isProduction = location.origin === PRODUCTION_ORIGIN;
  const enabled = choice === 'granted' && isProduction;
  analyticsWindow[DISABLE_FLAG] = !enabled;

  if (hasAggregateAnalytics && isProduction && choice !== 'denied' && !aggregateStarted) {
    startAggregateAnalytics();
  }

  if (!enabled || tagStarted) return;

  tagStarted = true;
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: 'none',
    page_location: new URL(document.documentElement.lang === 'ar' ? '/ar/' : '/', location.origin).href,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function setAnalyticsConsent(choice: AnalyticsConsent): void {
  consent = hasGlobalPrivacyControl() ? 'denied' : choice;
  let saved = false;
  try {
    localStorage.setItem(CONSENT_KEY, consent);
    saved = true;
  } catch {
    // Fall back to an in-memory choice.
  }
  applyAnalyticsConsent(consent);
  if (saved && consent === 'denied' && aggregateStarted) location.reload();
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
    if (getAnalyticsConsent() === 'denied' && aggregateStarted) location.reload();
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
  if (!tagStarted || getAnalyticsConsent() !== 'granted') return;
  gtag('event', 'select_content', {
    content_type: contentType,
    content_id: contentId,
    transport_type: 'beacon',
    ...extra,
  });
}
