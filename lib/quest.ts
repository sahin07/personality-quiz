import data from "@/data/quest.json";
import { bigFive, type TraitScores } from "./big-five";

type Effects = Record<string, number>;
export type Choice = { text: string; effects: Effects; image?: string };
export type Memory = { trait: string; high: string; low: string };
export type Step =
  | { kind: "choice"; text: string; options: Choice[]; memory?: Memory }
  | { kind: "plan"; text: string; hours: number; tasks: { text: string; hours: number; effects: Effects }[] }
  | { kind: "share"; text: string; coins: number; people: { text: string; effects: Effects }[] }
  | { kind: "rank"; text: string; items: { text: string; effects: Effects }[] };
export type Level = {
  id: string;
  name: string;
  image: string;
  play: string;
  reveals: string;
  intro: string;
  outro: string;
  steps: Step[];
  /** Seconds for each choice, and what happens when time runs out. */
  seconds?: number;
  late?: Effects;
  /** Harder steps added in advanced mode. */
  advanced?: Step[];
};
/** A choice is its number (or -1 if time ran out), a plan is the chosen task numbers, a share is the coins for each person, a rank is the item numbers from first to last. */
export type Pick = number | number[];

export const quest = { slug: data.slug, title: data.title, description: data.description };
export const levels = data.levels as unknown as Level[];
/** Advanced mode: each world with its harder steps, then the secret eighth world. */
export const advancedLevels: Level[] = [...levels.map((l) => ({ ...l, steps: [...l.steps, ...(l.advanced ?? [])] })), data.secret as unknown as Level];
export const levelsFor = (advanced: boolean) => (advanced ? advancedLevels : levels);
export const TIME_OUT = -1;

const traitIds = bigFive.traits.map((t) => t.id);
const whole = (n: unknown, max: number): n is number => Number.isInteger(n) && (n as number) >= 0 && (n as number) <= max;

function isValidPick(level: Level, step: Step, pick: unknown): pick is Pick {
  if (step.kind === "choice") return whole(pick, step.options.length - 1) || (pick === TIME_OUT && !!level.seconds);
  if (!Array.isArray(pick)) return false;
  if (step.kind === "rank") return pick.length === step.items.length && step.items.every((_, i) => pick.includes(i)) && pick.every((n) => whole(n, step.items.length - 1));
  if (step.kind === "plan") {
    const hours = pick.reduce((sum, i) => sum + (step.tasks[i]?.hours ?? Infinity), 0);
    return pick.length > 0 && new Set(pick).size === pick.length && hours <= step.hours;
  }
  return (
    pick.length === step.people.length &&
    pick.every((n) => whole(n, step.coins)) &&
    pick.reduce((sum, n) => sum + n, 0) === step.coins
  );
}

/** True when `picks` holds valid picks for the first `picks.length` levels. */
export function isValidQuest(picks: unknown, advanced = false): picks is Pick[][] {
  const all = levelsFor(advanced);
  return (
    Array.isArray(picks) &&
    picks.length <= all.length &&
    picks.every((level, i) =>
      Array.isArray(level) &&
      level.length === all[i].steps.length &&
      level.every((pick, n) => isValidPick(all[i], all[i].steps[n], pick)),
    )
  );
}

const effect = (effects: Effects | undefined, trait: string) => effects?.[trait] ?? 0;

const average = (values: number[]) => values.reduce((sum, v) => sum + v, 0) / values.length;

/** How far a step moved one trait compared with an average pick, with the lowest and highest it could have been. */
function measure(level: Level, step: Step, pick: Pick, trait: string) {
  if (step.kind === "rank") {
    // First place counts 3, then 2, 1 and 0.
    const weights = step.items.map((_, place) => step.items.length - 1 - place);
    const all = step.items.map((item) => effect(item.effects, trait));
    const usual = average(weights) * all.reduce((a, b) => a + b, 0);
    const value = (pick as number[]).reduce((sum, item, place) => sum + weights[place] * all[item], 0);
    const sorted = [...all].sort((a, b) => b - a);
    const max = sorted.reduce((sum, v, place) => sum + weights[place] * v, 0);
    const min = [...sorted].reverse().reduce((sum, v, place) => sum + weights[place] * v, 0);
    return [value - usual, min - usual, max - usual];
  }
  if (step.kind === "plan") {
    const total = step.tasks.reduce((sum, task) => sum + task.hours, 0);
    const usual = step.tasks.reduce((sum, task) => sum + effect(task.effects, trait), 0) * (step.hours / total);
    const value = (pick as number[]).reduce((sum, i) => sum + effect(step.tasks[i].effects, trait), 0);
    return [Math.max(-3, Math.min(3, value - usual)), -3, 3];
  }
  const all = step.kind === "choice" ? step.options.map((o) => effect(o.effects, trait)) : step.people.map((p) => effect(p.effects, trait));
  const usual = average(all);
  const value =
    step.kind === "share"
      ? (pick as number[]).reduce((sum, coins, i) => sum + (coins / step.coins) * all[i], 0)
      : pick === TIME_OUT
        ? effect(level.late, trait)
        : all[pick as number];
  return [value - usual, Math.min(...all) - usual, Math.max(...all) - usual];
}

/** Turns the picks so far into five scores from 0 to 100. No picks is 50 for each. */
export function scoreQuest(picks: Pick[][], advanced = false): TraitScores {
  const levels = levelsFor(advanced);
  return traitIds.map((trait) => {
    let sum = 0, low = 0, high = 0;
    picks.forEach((level, i) =>
      level.forEach((pick, n) => {
        const [value, min, max] = measure(levels[i], levels[i].steps[n], pick, trait);
        sum += value;
        low += min;
        high += max;
      }),
    );
    const part = sum >= 0 ? (high ? sum / high : 0) : low ? -sum / low : 0;
    return Math.round(50 + 50 * Math.max(-1, Math.min(1, part * 1.3)));
  });
}

/** The trait that stands out most picks the ending, such as "extraversion-high". */
export function findEnding(scores: TraitScores) {
  const strength = scores.map((s) => Math.abs(s - 50));
  const top = strength.indexOf(Math.max(...strength));
  return strength[top] < 10 ? "balanced" : `${traitIds[top]}-${scores[top] > 50 ? "high" : "low"}`;
}

/** In advanced mode, the second strongest trait adds a second part, such as "agreeableness-high". */
export function findSecond(scores: TraitScores) {
  const strength = scores.map((s) => Math.abs(s - 50));
  const order = strength.map((_, i) => i).sort((a, b) => strength[b] - strength[a]);
  const second = order[1];
  return strength[order[0]] < 10 || strength[second] < 5 ? undefined : `${traitIds[second]}-${scores[second] > 50 ? "high" : "low"}`;
}

export function getEnding(id: string | undefined) {
  const [trait, side] = (id ?? "").split("-");
  const endings = data.endings as Record<string, Record<string, { title: string; text: string }>>;
  return endings[trait]?.[side] ?? data.balanced;
}

export function rememberedText(memory: Memory, scores: TraitScores) {
  return scores[traitIds.indexOf(memory.trait)] >= 50 ? memory.high : memory.low;
}

/** How alike two sets of scores are, from 0 to 100. */
export function matchPercent(a: TraitScores, b: TraitScores) {
  return Math.round(100 - a.reduce((sum, score, i) => sum + Math.abs(score - b[i]), 0) / a.length);
}
