import suggestions from "@/data/suggestions.json";
import { playable } from "./content";
import { quest } from "./quest";
import type { Catalog, Suggestion } from "./rank";

export type { Suggestion } from "./rank";

/** Every quiz and the ones that go well after each, for pages that rank suggestions in the browser. */
export const catalog: Catalog = { all: [...playable, { title: quest.title, quiz: quest.slug }], related: suggestions };

/** Quizzes that go well after this one, best first, each with a short reason. Then every other quiz. */
export function suggestFor(slug: string): Suggestion[] {
  const titleOf = (s: string) => catalog.all.find((p) => p.quiz === s)?.title ?? s;
  const picks = (catalog.related[slug] ?? []).map(([quiz, why]) => ({ quiz, title: titleOf(quiz), why }));
  const rest = catalog.all.filter((p) => p.quiz !== slug && !picks.some((s) => s.quiz === p.quiz));
  return [...picks, ...rest.map((p) => ({ ...p, why: "" }))];
}
