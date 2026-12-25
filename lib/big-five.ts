import data from "@/data/big-five.json";

export type Trait = (typeof data.traits)[number];
/** Scores from 0 to 100, in the same order as `traits` in big-five.json. */
export type TraitScores = number[];

export const bigFive = data;

const POINTS = data.scale.length; // 5 choices: 1 (strongly disagree) to 5 (strongly agree)

export function isValidBigFive(answers: unknown): answers is number[] {
  return (
    Array.isArray(answers) &&
    answers.length === data.items.length &&
    answers.every((a) => Number.isInteger(a) && a >= 1 && a <= POINTS)
  );
}

/**
 * Standard IPIP scoring: reversed statements count backwards (5 becomes 1), then
 * each trait is the average of its statements, shown here from 0 to 100.
 * Works on unfinished tests too. A trait with no answers yet is 50.
 */
export function scoreBigFive(answers: number[]): TraitScores {
  return data.traits.map((trait) => {
    const points = answers.flatMap((answer, i) => {
      const item = data.items[i];
      if (item.trait !== trait.id) return [];
      return item.reverse ? POINTS + 1 - answer : answer;
    });
    if (!points.length) return 50;
    const average = points.reduce((sum, p) => sum + p, 0) / points.length;
    return Math.round(((average - 1) / (POINTS - 1)) * 100);
  });
}

export function traitWord(index: number, score: number) {
  const trait = data.traits[index];
  if (score < 40) return trait.low;
  return score > 60 ? trait.high : "Balanced";
}

export function traitText(index: number, score: number) {
  const trait = data.traits[index];
  if (score < 40) return trait.lowText;
  return score > 60 ? trait.highText : trait.midText;
}

/** A short headline from the two strongest traits, such as "Outgoing and curious". */
export function describe(scores: TraitScores) {
  const words = scores
    .map((score, i) => ({ strength: Math.abs(score - 50), word: traitWord(i, score) }))
    .filter((t) => t.word !== "Balanced")
    .sort((a, b) => b.strength - a.strength)
    .map((t) => t.word);
  if (words.length >= 2) return `${words[0]} and ${words[1].toLowerCase()}`;
  return words.length ? `Mostly ${words[0].toLowerCase()}` : "Perfectly balanced";
}
