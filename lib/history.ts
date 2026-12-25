"use client";

import { useEffect, useState } from "react";

/** One finished quiz, remembered on this device so the profile can list it. */
export type Played = { id: string; quiz: string; at: string };

const KEY = "my-results";
const EVENT = "results-changed";
/** Result ids are 10 letters and digits. */
export const ID = /^[a-z0-9]{10}$/;
/** The most results a profile keeps, so the list and the links stay small. */
const LIMIT = 60;

export function readHistory(): Played[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(list) ? list.filter((p) => p && ID.test(p.id) && typeof p.quiz === "string") : [];
  } catch {
    return [];
  }
}

function write(list: Played[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(-LIMIT)));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Private browsing can block storage. The result is still saved on the site.
  }
}

/** Adds results, skipping ones that are already in the list. */
export function addPlayed(...items: Played[]) {
  const list = readHistory();
  const known = new Set(list.map((p) => p.id));
  write([...list, ...items.filter((p) => !known.has(p.id))].sort((a, b) => a.at.localeCompare(b.at)));
}

export function removePlayed(id: string) {
  write(readHistory().filter((p) => p.id !== id));
}

export function clearPlayed() {
  write([]);
}

/** The newest result for each quiz, newest first. */
export function latestPerQuiz(list: Played[]) {
  const seen = new Set<string>();
  return [...list].reverse().filter((p) => !seen.has(p.quiz) && seen.add(p.quiz));
}

/** The results on this device. Null until the page has read them, so nothing flashes. */
export function useHistory() {
  const [list, setList] = useState<Played[] | null>(null);
  useEffect(() => {
    const update = () => setList(readHistory());
    update();
    window.addEventListener("storage", update);
    window.addEventListener(EVENT, update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener(EVENT, update);
    };
  }, []);
  return list;
}

/** Reads result ids from a link, such as "abc…-def…". */
export function idsFrom(value: string | null) {
  return [...new Set((value ?? "").split(/[-+ ,]/).filter((id) => ID.test(id)))].slice(0, LIMIT);
}
