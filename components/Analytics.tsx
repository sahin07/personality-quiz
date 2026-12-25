"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clearAnalyticsCookies, OPEN_SETTINGS, readConsent, saveConsent, type Consent } from "@/lib/consent";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Google Tag Manager container for this website. */
export const GTM_ID = "GTM-P4DG2TJ3";

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag expects the arguments object itself.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
}

/** Loads Google Analytics 4 once, with ad features switched off. */
function loadAnalytics(id: string) {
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
function loadTagManager(id: string) {
  ensureGtag();
  window.gtag!("js", new Date());
  if (document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${id}"]`)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/**
 * The cookie banner, Google Tag Manager and Google Analytics. Nothing loads until the visitor accepts.
 */
export default function Analytics({ id }: { id?: string }) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent | null>(null);
  const [open, setOpen] = useState(false);
  const enabled = Boolean(id || GTM_ID);

  useEffect(() => {
    if (!enabled) return;
    const saved = readConsent();
    setConsent(saved);
    setOpen(saved === null);
    const show = () => setOpen(true);
    window.addEventListener(OPEN_SETTINGS, show);
    return () => window.removeEventListener(OPEN_SETTINGS, show);
  }, [enabled]);

  useEffect(() => {
    if (!enabled || consent !== "granted") return;
    if (id) loadAnalytics(id);
    loadTagManager(GTM_ID);
  }, [enabled, id, consent]);

  // Count each page, including pages opened without a full reload.
  useEffect(() => {
    if (!id || consent !== "granted" || !window.gtag) return;
    window.gtag("event", "page_view", { page_path: pathname, page_location: window.location.href, page_title: document.title });
  }, [id, consent, pathname]);

  function choose(value: Consent) {
    saveConsent(value);
    setConsent(value);
    setOpen(false);
    if (value === "denied") {
      window.gtag?.("consent", "update", { analytics_storage: "denied" });
      clearAnalyticsCookies();
    }
  }

  if (!enabled || !open) return null;
  return (
    <section className="cookie-banner" role="region" aria-label="Cookie choice">
      <div className="wrap cookie-row">
        <p>
          We’d like to use Google Tag Manager and Google Analytics cookies to count visits and see which quizzes people enjoy. They are off unless you accept.{" "}
          <Link href="/privacy-policy#cookies">Read more</Link>
        </p>
        <div className="cookie-buttons">
          <button type="button" className="button button-black cookie-reject" onClick={() => choose("denied")}>Reject</button>
          <button type="button" className="button" onClick={() => choose("granted")}>Accept</button>
        </div>
      </div>
    </section>
  );
}
