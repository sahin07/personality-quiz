type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag expects the arguments object itself.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    } as Gtag;
  }
}

/** Loads Google Analytics 4 once, with ad features switched off. */
export function loadAnalytics(id: string) {
  ensureGtag();
  if (document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${id}"]`)) {
    window.gtag!("consent", "update", { analytics_storage: "granted" });
    return;
  }
  window.gtag!("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  window.gtag!("js", new Date());
  window.gtag!("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/** Loads Google Tag Manager once, using the site's GTM container. */
export function loadTagManager(id: string) {
  if (!id) return;
  ensureGtag();
  window.gtag!("js", new Date());
  if (document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${id}"]`)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}
