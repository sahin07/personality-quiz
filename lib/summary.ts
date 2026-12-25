import { describe } from "./big-five";
import { getQuiz, playable } from "./content";
import type { SavedResult } from "./db";
import { getEnding, quest } from "./quest";
import { characterScores, getScaleTest, scaleOutcome, typedScaleTests } from "./scale";

/** A short version of a saved result, for the profile and friend compare pages. */
export type Summary = {
  id: string;
  quiz: string;
  quizTitle: string;
  /** Such as "Kuudere", "INFJ, The Advocate" or "Type 4w5". */
  name: string;
  tagline: string;
  createdAt: string;
  look?: string;
  /** A picture result has its own drawing. Other results draw the character from these scores. */
  art: { typeId: string; image: string } | { face: number[] };
  /** Numbers from 0 to 100 used to compare two people who took the same quiz. */
  compare: number[];
  /** "mix" values add up to 100. "scores" values are each 0 to 100. */
  scale: "mix" | "scores";
  /** A short label for the "at a glance" strip, such as "INFJ" or "Type 4". */
  badge: string;
};

const titleOf = (slug: string) => playable.find((p) => p.quiz === slug)?.title ?? (slug === quest.slug ? quest.title : slug);

export function summarize(saved: SavedResult): Summary | null {
  const base = { id: saved.id, quiz: saved.quiz, quizTitle: titleOf(saved.quiz), createdAt: saved.createdAt, look: saved.look };
  if ("type" in saved) {
    const quiz = getQuiz(saved.quiz);
    const type = quiz?.types.find((t) => t.id === saved.type);
    if (!quiz || !type) return null;
    const percent = Object.fromEntries(saved.mix.map((m) => [m.type, m.percent]));
    return {
      ...base,
      name: type.name,
      tagline: type.tagline,
      art: { typeId: type.id, image: type.image },
      compare: quiz.types.map((t) => percent[t.id] ?? 0),
      scale: "mix",
      badge: type.name,
    };
  }
  const { scores } = saved;
  if (saved.quiz === quest.slug) {
    const ending = getEnding(saved.ending);
    const advanced = "advanced" in saved && saved.advanced;
    return { ...base, quizTitle: advanced ? `${base.quizTitle} (advanced)` : base.quizTitle, name: ending.title, tagline: ending.text.split(/(?<=\.)\s/)[0], art: { face: scores }, compare: scores, scale: "scores", badge: ending.title };
  }
  if (typedScaleTests.includes(saved.quiz)) {
    const { type, short } = scaleOutcome(saved.quiz, scores);
    const badge = short.split(",")[0];
    return { ...base, name: short, tagline: type.tagline, art: { face: characterScores(saved.quiz, scores) }, compare: scores, scale: "scores", badge };
  }
  if (!getScaleTest(saved.quiz)) return null;
  const name = describe(scores);
  return { ...base, name, tagline: "Your Big Five scores", art: { face: scores }, compare: scores, scale: "scores", badge: name };
}
