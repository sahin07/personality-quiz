"use client";

import { OPEN_SETTINGS } from "@/lib/consent";

/** Opens the cookie banner again, so visitors can change their choice at any time. */
export default function CookieSettingsButton() {
  return (
    <button type="button" className="footer-link-button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))}>
      Cookie settings
    </button>
  );
}
