"use client";

import { useEffect, useState } from "react";
import type { Summary } from "./summary";

/** Loads short versions of these saved results. Null while loading. */
export function useSummaries(ids: string[] | null) {
  const key = ids?.join("-") ?? null;
  const [state, setState] = useState<{ key: string; results: Summary[]; failed: boolean } | null>(null);
  useEffect(() => {
    if (key === null) return;
    if (!key) {
      setState({ key, results: [], failed: false });
      return;
    }
    let live = true;
    fetch(`/api/profile/?ids=${key}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => live && setState({ key, results: data.results, failed: false }))
      .catch(() => live && setState({ key, results: [], failed: true }));
    return () => {
      live = false;
    };
  }, [key]);
  return state && state.key === key ? state : null;
}

/** Copies text, or shows the phone's share sheet when there is one. Returns a message for the page. */
export async function shareLink(link: string, title: string, useShareSheet: boolean) {
  try {
    if (useShareSheet && navigator.share) {
      await navigator.share({ title, url: link });
      return "";
    }
    await navigator.clipboard.writeText(link);
    return "Link copied. Paste it anywhere to send it.";
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return "";
    return `Copy this link: ${link}`;
  }
}
