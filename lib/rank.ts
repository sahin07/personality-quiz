/** `after` names the quiz this one was suggested after, on the profile. */
export type Suggestion = { quiz: string; title: string; why: string; after?: string };
export type Catalog = { all: { quiz: string; title: string }[]; related: Record<string, string[][]> };

/**
 * The best quizzes to play next for someone who played these, newest first.
 * A quiz suggested after several of them, or high in a list, comes first.
 */
export function rankFor(played: string[], { all, related }: Catalog, count = 4): Suggestion[] {
  const titleOf = (slug: string) => all.find((p) => p.quiz === slug)?.title ?? slug;
  const done = new Set(played);
  const score = new Map<string, { points: number; why: string; from: string }>();
  played.forEach((slug, age) => {
    (related[slug] ?? []).forEach(([quiz, why], place) => {
      if (done.has(quiz)) return;
      const points = (4 - place) * (age < 3 ? 2 : 1);
      const now = score.get(quiz);
      if (!now) score.set(quiz, { points, why, from: slug });
      else now.points += points;
    });
  });
  const ranked = [...score.entries()]
    .sort((a, b) => b[1].points - a[1].points)
    .map(([quiz, s]) => ({ quiz, title: titleOf(quiz), why: s.why, after: titleOf(s.from) }));
  const rest = all.filter((p) => !done.has(p.quiz) && !score.has(p.quiz)).map((p) => ({ ...p, why: "" }));
  return [...ranked, ...rest].slice(0, count);
}
