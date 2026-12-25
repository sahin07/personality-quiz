"use client";

import { useEffect, useState } from "react";
import { OPEN_SETTINGS } from "@/lib/consent";
import { isLocalHost } from "@/lib/host";

/** Opens the cookie banner again, so visitors can change their choice at any time. */
export default function CookieSettingsButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(!isLocalHost());
  }, []);

  if (!show) return null;
  return (
    <button type="button" className="footer-link-button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))}>
      Cookie settings
    </button>
  );
}
