import extra from "@/data/quiz-full.json";
import scaleExtra from "@/data/scale-full.json";
import type { ScaleTest } from "./scale";
import type { Question, Quiz } from "./content";

/**
 * Full versions of picture quizzes: the quick questions plus the extra ones in data/quiz-full.json.
 * Kept out of lib/content.ts so the extra questions never end up in the menu code sent to every page.
 */
const extras = extra as Record<string, Question[]>;

export function hasFull(slug: string) {
  return (extras[slug]?.length ?? 0) > 0;
}

/** The quiz with every question of its full version, or undefined if it has none. */
export function fullQuiz(quiz: Quiz): Quiz | undefined {
  const more = extras[quiz.slug];
  return more?.length ? { ...quiz, questions: [...quiz.questions, ...more] } : undefined;
}

type Statement = ScaleTest["items"][number];
const scaleExtras = scaleExtra as Record<string, Statement[]>;

/** Extra statements for the full version of a scale test, or undefined if it has none. */
export function fullScaleItems(slug: string): Statement[] | undefined {
  return scaleExtras[slug]?.length ? scaleExtras[slug] : undefined;
}

/** The scale test with every statement of its full version, or undefined if it has none. */
export function fullScaleTest(test: ScaleTest): ScaleTest | undefined {
  const more = fullScaleItems(test.slug);
  return more ? { ...test, items: [...test.items, ...more] } : undefined;
}
