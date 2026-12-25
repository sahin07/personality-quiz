"use client";

import { useEffect, useState } from "react";
import { decodeLook, encodeLook, SAVE_KEY, type Look } from "./look";

/** Reads the visitor's character from this device. */
export function readLook(): Look | null {
  try {
    return decodeLook(localStorage.getItem(SAVE_KEY));
  } catch {
    return null;
  }
}

export function storeLook(look: Look | null) {
  try {
    if (look) localStorage.setItem(SAVE_KEY, encodeLook(look));
    else localStorage.removeItem(SAVE_KEY);
    window.dispatchEvent(new Event("look-changed"));
  } catch {
    // Private browsing can block storage. The character then lasts until the page closes.
  }
}

/** The visitor's saved character, or null. Updates when it changes in another tab or on this page. */
export function useLook() {
  const [look, setLook] = useState<Look | null>(null);
  useEffect(() => {
    const update = () => setLook(readLook());
    update();
    window.addEventListener("storage", update);
    window.addEventListener("look-changed", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("look-changed", update);
    };
  }, []);
  return look;
}
