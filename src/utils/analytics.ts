declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: Record<string, string | number | boolean>) => void;
    };
  }
}

export type AdhamContentType =
  | 'adham_social'
  | 'adham_venture'
  | 'adham_credential'
  | 'adham_contact';

export type AnalyticsConsent = 'granted' | 'denied';

export function hasGlobalPrivacyControl(): boolean {
  return false;
}

export function getAnalyticsConsent(): AnalyticsConsent | null {
  return 'granted';
}

export function setAnalyticsConsent(_choice: AnalyticsConsent): void {
  // Cookie-less Umami requires no consent toggle.
}

export function watchAnalyticsConsent(onChange?: (choice: AnalyticsConsent | null) => void): () => void {
  onChange?.('granted');
  return () => {};
}

export function trackSelectContent(
  contentType: AdhamContentType,
  contentId: string,
  extra?: Record<string, unknown>
): void {
  if (typeof window === 'undefined' || !window.umami || typeof window.umami.track !== 'function') return;
  const clean: Record<string, string | number | boolean> = { contentType, contentId };
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        clean[k] = v;
      }
    }
  }
  try {
    window.umami.track(`cta_${contentType}`, clean);
  } catch {
    // Ignore
  }
}

export function trackWhatsAppClick(source: 'hero' | 'ventures' | 'social_hub' | 'composer'): void {
  if (typeof window !== 'undefined' && window.umami && typeof window.umami.track === 'function') {
    try {
      window.umami.track('cta_whatsapp_click', { source });
    } catch {
      // Ignore
    }
  }
  trackSelectContent('adham_contact', `whatsapp:${source}`, { contact_source: source });
}
