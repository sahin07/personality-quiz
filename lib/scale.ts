import bigFiveData from "@/data/big-five.json";
import alignmentData from "@/data/alignment-test.json";
import archetypeData from "@/data/archetype-test.json";
import attachmentData from "@/data/attachment-test.json";
import communicationData from "@/data/communication-test.json";
import eqData from "@/data/eq-test.json";
import friendshipData from "@/data/friendship-test.json";
import loveData from "@/data/love-test.json";
import socialData from "@/data/social-test.json";
import thinkingData from "@/data/thinking-test.json";
import enneagramData from "@/data/enneagram.json";
import introvertData from "@/data/introvert-test.json";
import personalityData from "@/data/personality-test.json";
import typesData from "@/data/types-test.json";
import cognitiveData from "@/data/cognitive-test.json";

/** Tests where you rate statements from 1 to 5. */
export type ScaleTrait = { id: string; name: string; low?: string; high?: string; lowLetter?: string; highLetter?: string; about: string };
export type ScaleTest = {
  slug: string;
  title: string;
  intro: string;
  note: string;
  description: string;
  scale: string[];
  /** The character is redrawn after each chapter of this many statements. */
  chapter: number;
  traits: ScaleTrait[];
  items: { text: string; trait: string; reverse: boolean }[];
  /** "strongest": the result is the highest trait, or "balanced" when all are close. */
  outcome?: string;
  /** The name of the overall score, such as "EQ score", when the test has one. */
  scoreName?: string;
  /** The words before the result name, such as "Your love language is". */
  resultIntro?: string;
  /** For "quadrant" tests: a score at or above this counts as high. */
  cutoff?: number;
};

/** One possible result, as shown on the result page and in the list of all results. */
export type ScaleType = {
  key: string;
  /** Shown above the name, such as "INFJ" or "Type 4". */
  label?: string;
  name: string;
  tagline: string;
  text: string;
  daily: string;
  power: string;
  watch: string;
  wants?: string;
};

export const typesTest = typesData;
export const enneagram = enneagramData;
export const personalityTest = personalityData;
export const introvertTest = introvertData;
/** Tests whose result is their strongest trait. */
const strongestTests: (ScaleTest & { types: ScaleType[] })[] = [eqData, thinkingData, socialData, loveData, friendshipData, communicationData, archetypeData, cognitiveData];
export const cognitiveTest = cognitiveData;
export const scaleTests: ScaleTest[] = [bigFiveData, typesData, enneagramData, personalityData, introvertData, ...strongestTests, attachmentData, alignmentData];
/** Tests with named results. The Big Five only has scores. */
export const typedScaleTests = [personalityData, introvertData, typesData, enneagramData, ...strongestTests, attachmentData, alignmentData].map((t) => t.slug);
const strongestOf = (slug: string) => strongestTests.find((t) => t.slug === slug);
export const getScaleTest = (slug: string) => scaleTests.find((t) => t.slug === slug);

export function isValidScale(test: ScaleTest, answers: unknown): answers is number[] {
  return (
    Array.isArray(answers) &&
    answers.length === test.items.length &&
    answers.every((a) => Number.isInteger(a) && a >= 1 && a <= test.scale.length)
  );
}

/** Reversed statements count backwards. Each trait is the average of its statements, from 0 to 100. A trait with no answers yet is 50. */
export function scoreScale(test: ScaleTest, answers: number[]) {
  const points = test.scale.length;
  return test.traits.map((trait) => {
    const values = answers.flatMap((answer, i) => {
      const item = test.items[i];
      if (item.trait !== trait.id) return [];
      return item.reverse ? points + 1 - answer : answer;
    });
    if (!values.length) return 50;
    const average = values.reduce((sum, v) => sum + v, 0) / values.length;
    return Math.round(((average - 1) / (points - 1)) * 100);
  });
}

// ---- 16 personality types

/** Four letters such as INFJ. Exactly 50 counts as the second letter of each pair (E, N, F, J). */
export function typeCode(scores: number[]) {
  return typesData.traits.map((t, i) => (scores[i] >= 50 ? t.highLetter : t.lowLetter)).join("");
}

export const getPersonalityType = (code: string) => typesData.types.find((t) => t.code === code) ?? typesData.types[0];

// ---- Enneagram

/** The highest score is your type. Your wing is the higher of the two types next to it on the circle. Ties go to the lower number. */
export function enneagramResult(scores: number[]) {
  const main = scores.indexOf(Math.max(...scores));
  const left = (main + 8) % 9;
  const right = (main + 1) % 9;
  const wing = scores[right] > scores[left] || (scores[right] === scores[left] && right < left) ? right : left;
  return { type: enneagramData.types[main], wing: enneagramData.types[wing] };
}

// ---- Personality test: the trait furthest from the middle decides. Ties go to the first trait.

function personalityKey(scores: number[]) {
  const strengths = scores.map((s) => Math.abs(s - 50));
  const i = strengths.indexOf(Math.max(...strengths));
  return `${personalityData.traits[i].id}-${scores[i] >= 50 ? "high" : "low"}`;
}

// ---- Tests whose result is the strongest trait. Scores within 12 points of each other count as balanced.

export const BALANCED_GAP = 12;
export const averageScore = (scores: number[]) => Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
function strongestKey(test: ScaleTest, scores: number[]) {
  const top = Math.max(...scores);
  if (top - Math.min(...scores) < BALANCED_GAP) return "balanced";
  return test.traits[scores.indexOf(top)].id;
}

// ---- Cognitive functions: the top function leads. Its partner is the stronger of the two functions that can follow it
// (a judging function after a perceiving one and the other way round, pointing the other way), which gives a 16 type.

const STACKS: Record<string, string> = {
  "ne-fi": "ENFP", "ne-ti": "ENTP", "ni-fe": "INFJ", "ni-te": "INTJ", "se-fi": "ESFP", "se-ti": "ESTP", "si-fe": "ISFJ", "si-te": "ISTJ",
  "fe-ni": "ENFJ", "fe-si": "ESFJ", "te-ni": "ENTJ", "te-si": "ESTJ", "fi-ne": "INFP", "fi-se": "ISFP", "ti-ne": "INTP", "ti-se": "ISTP",
};
export function cognitiveStack(scores: number[]) {
  const ids = cognitiveData.traits.map((t) => t.id);
  const at = (id: string) => scores[ids.indexOf(id)];
  const lead = ids[scores.indexOf(Math.max(...scores))];
  const flip = lead[1] === "e" ? "i" : "e";
  const options = (["n", "s"].includes(lead[0]) ? ["t", "f"] : ["n", "s"]).map((x) => x + flip);
  const partner = at(options[0]) >= at(options[1]) ? options[0] : options[1];
  const code = STACKS[`${lead}-${partner}`];
  const name = (id: string) => cognitiveData.traits[ids.indexOf(id)].name;
  return { lead, partner, code, leadName: name(lead), partnerName: name(partner) };
}

// ---- Attachment style: two scores, each high or low, give four styles.

function attachmentKey(scores: number[]) {
  const [anxiety, avoidance] = scores.map((s) => s >= attachmentData.cutoff);
  return anxiety ? (avoidance ? "fearful" : "anxious") : avoidance ? "avoidant" : "secure";
}

// ---- Moral alignment: each axis is low (under 40), middle or high (over 60), giving a 3 by 3 chart.

const level = (score: number, low: string, middle: string, high: string) => (score > 60 ? high : score < 40 ? low : middle);
function alignmentKey([law, good]: number[]) {
  const key = `${level(law, "chaotic", "neutral", "lawful")}-${level(good, "evil", "neutral", "good")}`;
  return key === "neutral-neutral" ? "true-neutral" : key;
}

// ---- Introvert or extrovert: the average of the three parts. Under 40 is introvert, over 60 is extrovert.

export const introvertAverage = (scores: number[]) => Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
const introvertKey = (scores: number[]) => {
  const average = introvertAverage(scores);
  return average < 40 ? "introvert" : average > 60 ? "extrovert" : "ambivert";
};

/** Every possible result of a test with named results. */
export function scaleTypes(slug: string): ScaleType[] {
  if (slug === typesData.slug) return typesData.types.map((t) => ({ ...t, key: t.code, label: t.code }));
  if (slug === enneagramData.slug) return enneagramData.types.map((t) => ({ ...t, key: String(t.number), label: `Type ${t.number}` }));
  if (slug === personalityData.slug) return personalityData.types;
  if (slug === introvertData.slug) return introvertData.types;
  if (slug === attachmentData.slug) return attachmentData.types;
  if (slug === alignmentData.slug) return alignmentData.types;
  return strongestOf(slug)?.types ?? [];
}

/** The result for a set of scores, with the words for the result page and the picture card. */
export function scaleOutcome(slug: string, scores: number[]) {
  const all = scaleTypes(slug);
  const find = (key: string) => all.find((t) => t.key === key) ?? all[0];
  if (slug === typesData.slug) {
    const type = find(typeCode(scores));
    return { type, intro: `You are ${type.key}`, short: `${type.key}, ${type.name}`, wing: undefined };
  }
  if (slug === enneagramData.slug) {
    const { type: main, wing } = enneagramResult(scores);
    const type = find(String(main.number));
    return { type, intro: `You are Type ${main.number}w${wing.number}`, short: `Type ${main.number}w${wing.number}, ${type.name}`, wing: find(String(wing.number)) };
  }
  const strongest = strongestOf(slug);
  if (strongest) {
    const type = find(strongestKey(strongest, scores));
    const score = strongest.scoreName ? { name: strongest.scoreName, value: averageScore(scores) } : undefined;
    return { type, intro: strongest.resultIntro ?? "You are", short: type.name, wing: undefined, score };
  }
  if (slug === alignmentData.slug) {
    const type = find(alignmentKey(scores));
    return { type, intro: alignmentData.resultIntro, short: type.name, wing: undefined, score: undefined };
  }
  if (slug === attachmentData.slug) {
    const type = find(attachmentKey(scores));
    return { type, intro: attachmentData.resultIntro, short: type.name, wing: undefined, score: undefined };
  }
  const type = find(slug === introvertData.slug ? introvertKey(scores) : personalityKey(scores));
  const article = /^[aeiou]/i.test(type.name) ? "an" : "a";
  const intro = slug === introvertData.slug ? `You are ${article}` : "You are";
  return { type, intro, short: type.name, wing: undefined };
}

/** One line per trait for the result page and the card, such as "Introverted 70%". */
export function scaleBars(slug: string, scores: number[]) {
  const test = getScaleTest(slug)!;
  return test.traits.map((t, i) => {
    const s = scores[i];
    if (slug === typesData.slug) {
      const word = s >= 50 ? `${t.high} ${s}%` : `${t.low} ${100 - s}%`;
      return { trait: t, value: s, word, short: s >= 50 ? t.high! : t.low!, cardValue: s >= 50 ? s : 100 - s };
    }
    if (slug === enneagramData.slug) return { trait: t, value: s, word: String(s), short: `Type ${i + 1}`, cardValue: s };
    const word = s < 40 ? t.low! : s > 60 ? t.high! : "In the middle";
    return { trait: t, value: s, word: `${word}, ${s}`, short: word, cardValue: s };
  });
}

// ---- The manga character, which is drawn from five Big Five-style traits

/** Openness, order, outgoing, warmth and calm for each Enneagram type, used only to draw the character. */
const ENNEAGRAM_LOOK = [
  [45, 90, 45, 45, 40], [50, 55, 70, 92, 50], [55, 80, 78, 45, 60],
  [88, 35, 35, 60, 25], [85, 55, 15, 35, 60], [35, 70, 45, 65, 22],
  [90, 25, 92, 55, 75], [50, 60, 80, 15, 70], [50, 35, 40, 88, 88],
];

export function characterScores(slug: string, scores: number[]): number[] {
  if (slug === typesData.slug) {
    const [energy, information, decisions, lifestyle] = scores;
    // Feeling types tilt their head a little, so T and F characters look different.
    return [information, lifestyle, energy, decisions, decisions >= 50 ? 40 : 90];
  }
  if (slug === enneagramData.slug) {
    // A mix of every type, weighted towards the strongest ones.
    const weights = scores.map((s) => Math.max(s, 1) ** 3);
    const total = weights.reduce((a, b) => a + b, 0);
    return [0, 1, 2, 3, 4].map((t) => Math.round(ENNEAGRAM_LOOK.reduce((sum, look, i) => sum + look[t] * weights[i], 0) / total));
  }
  // Each new test maps its traits onto openness, order, outgoing, warmth and calm.
  if (slug === eqData.slug) {
    const [awareness, control, drive, empathy, social] = scores;
    return [awareness, control, social, empathy, Math.round((control + drive) / 2)];
  }
  if (slug === thinkingData.slug) {
    const [logic, order, ideas, people] = scores;
    return [ideas, order, Math.round(30 + people * 0.6), people, logic];
  }
  if (slug === loveData.slug) {
    const [words, time, gifts, service, touch] = scores;
    return [gifts, service, words, touch, time];
  }
  if (slug === friendshipData.slug) {
    const [loyal, fun, support, adventure, honest] = scores;
    return [adventure, loyal, fun, support, honest];
  }
  if (slug === communicationData.slug) {
    const [direct, analytical, expressive, supportive] = scores;
    return [expressive, analytical, direct, supportive, Math.round((analytical + supportive) / 2)];
  }
  if (slug === cognitiveData.slug) {
    const at = (...ids: string[]) => Math.round(ids.reduce((sum, id) => sum + scores[cognitiveData.traits.findIndex((t) => t.id === id)], 0) / ids.length);
    return [at("ne", "ni"), at("si", "te"), at("ne", "se", "te", "fe"), at("fe", "fi"), at("ti", "ni", "si")];
  }
  if (slug === archetypeData.slug) {
    const at = (...ids: string[]) => Math.round(ids.reduce((sum, id) => sum + scores[archetypeData.traits.findIndex((t) => t.id === id)], 0) / ids.length);
    return [at("explorer", "creator", "magician", "rebel"), at("ruler", "sage", "hero"), at("jester", "hero", "lover"), at("caregiver", "lover", "everyman"), at("sage", "innocent", "ruler")];
  }
  if (slug === alignmentData.slug) {
    // Lawful shows as orderly and calm, chaotic as open and wild. Good shows as warm.
    const [law, good] = scores;
    return [Math.round(100 - law * 0.6), law, 60, good, Math.round(30 + law * 0.5)];
  }
  if (slug === attachmentData.slug) {
    // More worry shows as less calm. More need for distance shows as less outgoing and less warm.
    const [anxiety, avoidance] = scores;
    return [60, 55, 100 - avoidance, Math.round(100 - avoidance * 0.7), 100 - anxiety];
  }
  if (slug === socialData.slug) {
    const [energy, lead, care, fun] = scores;
    return [fun, lead, energy, care, Math.round((lead + fun) / 2)];
  }
  if (slug === introvertData.slug) {
    // Introverts get grey, neat hair. Extroverts get red, messy hair and a big smile.
    const average = introvertAverage(scores);
    return [Math.round(20 + average * 0.6), Math.round(70 - average * 0.4), average, 60, 60];
  }
  return scores;
}

/** A typical character for each personality test result, chosen so they look different from each other. */
const PERSONALITY_LOOK: Record<string, number[]> = {
  "openness-high": [90, 60, 55, 55, 55], "openness-low": [15, 75, 45, 50, 60],
  "conscientiousness-high": [45, 92, 45, 55, 55], "conscientiousness-low": [65, 10, 70, 55, 60],
  "extraversion-high": [50, 50, 92, 60, 65], "extraversion-low": [25, 60, 10, 55, 50],
  "agreeableness-high": [55, 55, 55, 92, 55], "agreeableness-low": [45, 30, 60, 8, 70],
  "calm-high": [50, 70, 50, 50, 95], "calm-low": [70, 50, 40, 70, 15],
};

/** Openness, order, outgoing, warmth and calm for each cognitive function, so the eight result characters look different. */
const COGNITIVE_LOOK: Record<string, number[]> = {
  ne: [92, 20, 85, 60, 55], ni: [85, 60, 20, 50, 80], se: [45, 25, 95, 55, 60], si: [20, 90, 40, 60, 75],
  te: [50, 92, 80, 25, 60], ti: [70, 40, 15, 30, 90], fe: [50, 60, 80, 95, 50], fi: [80, 35, 25, 85, 30], balanced: [60, 55, 55, 60, 60],
};

/** Scores that draw a typical character for one result, for the result lists. */
export function exampleScores(slug: string, key: string): number[] {
  if (slug === typesData.slug) return characterScores(slug, typesData.traits.map((t, i) => (key[i] === t.highLetter ? 80 : 20)));
  if (slug === enneagramData.slug) return ENNEAGRAM_LOOK[Number(key) - 1];
  if (slug === introvertData.slug) {
    const v = { introvert: 15, ambivert: 50, extrovert: 85 }[key] ?? 50;
    return characterScores(slug, [v, v, v]);
  }
  if (slug === alignmentData.slug) {
    const [law, good] = key.replace("true-", "neutral-").split("-").map((part) => ({ lawful: 88, good: 88, neutral: 50, chaotic: 12, evil: 12 })[part] ?? 50);
    return characterScores(slug, [law, good]);
  }
  if (slug === attachmentData.slug) {
    const example: Record<string, number[]> = { secure: [22, 22], anxious: [82, 26], avoidant: [24, 82], fearful: [80, 80] };
    return characterScores(slug, example[key] ?? [50, 50]);
  }
  if (slug === cognitiveData.slug) return COGNITIVE_LOOK[key] ?? COGNITIVE_LOOK.balanced;
  const strongest = strongestOf(slug);
  if (strongest) {
    // The strong trait high and the others in the middle, or all fairly high when balanced.
    return characterScores(slug, strongest.traits.map((t, i) => (key === "balanced" ? 66 : t.id === key ? 92 : [42, 50, 36, 46, 40][i % 5])));
  }
  return PERSONALITY_LOOK[key] ?? [50, 50, 50, 50, 50];
}
