import type { Quiz } from "./content";

export type MixItem = { type: string; percent: number };

/** True when there is exactly one valid answer number for every question. */
export function isValidAnswers(quiz: Quiz, answers: unknown): answers is number[] {
  return (
    Array.isArray(answers) &&
    answers.length === quiz.questions.length &&
    answers.every(
      (a, i) => Number.isInteger(a) && a >= 0 && a < quiz.questions[i].answers.length,
    )
  );
}

/** Counts the answers per type. On a tie, the type picked most recently wins. */
export function scoreQuiz(quiz: Quiz, answers: number[]) {
  const picked = answers.map((a, i) => quiz.questions[i].answers[a].type);
  const count = (type: string) => picked.filter((p) => p === type).length;
  const ranked = quiz.types
    .map((t) => t.id)
    .filter((id) => count(id) > 0)
    .sort((a, b) => count(b) - count(a) || picked.lastIndexOf(b) - picked.lastIndexOf(a));
  const mix: MixItem[] = ranked.slice(0, 3).map((type) => ({
    type,
    percent: Math.round((count(type) / picked.length) * 100),
  }));
  return { type: ranked[0], mix };
}
