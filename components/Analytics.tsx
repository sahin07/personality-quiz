"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clearAnalyticsCookies, OPEN_SETTINGS, readConsent, saveConsent, type Consent } from "@/lib/consent";
import { isLocalHost } from "@/lib/host";

/**
 * The cookie banner, Google Tag Manager and Google Analytics. Nothing loads until the visitor accepts.
 * On localhost the IDs are omitted, so tag scanners cannot detect them.
 */
export default function Analytics({ id, gtmId }: { id?: string; gtmId?: string }) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent | null>(null);
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState(true);
  const enabled = Boolean(id || gtmId) && !local;

  useEffect(() => {
    setLocal(isLocalHost());
  }, []);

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
    if (!enabled || consent !== "granted" || isLocalHost()) return;
    let cancelled = false;
    void import("@/lib/load-tags").then((tags) => {
      if (cancelled || isLocalHost()) return;
      if (id) tags.loadAnalytics(id);
      if (gtmId) tags.loadTagManager(gtmId);
    });
    return () => {
      cancelled = true;
    };
  }, [enabled, id, gtmId, consent]);

  // Count each page, including pages opened without a full reload.
  useEffect(() => {
    if (!id || !enabled || consent !== "granted" || !window.gtag) return;
    window.gtag("event", "page_view", { page_path: pathname, page_location: window.location.href, page_title: document.title });
  }, [id, enabled, consent, pathname]);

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
