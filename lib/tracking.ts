// Conversion tracking helpers
// All events flow through gtag when GA_ID is set; no-op otherwise

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

function gtag(event: string, params: Record<string, string | number | boolean>) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}

export function trackNewsletterSignup(source: string) {
  gtag('newsletter_signup', { event_category: 'conversion', event_label: source });
}

export function trackAffiliateClick(productName: string, href: string) {
  gtag('affiliate_click', { event_category: 'monetization', event_label: productName, destination: href });
}

export function trackCTAClick(ctaLabel: string, location: string) {
  gtag('cta_click', { event_category: 'engagement', event_label: ctaLabel, location });
}

export function trackLeadMagnetDownload(resourceTitle: string) {
  gtag('lead_magnet_download', { event_category: 'conversion', event_label: resourceTitle });
}

export function trackButtonClick(label: string, location: string) {
  gtag('button_click', { event_category: 'engagement', event_label: label, location });
}
