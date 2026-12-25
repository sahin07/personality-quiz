import questions from "@/data/daily.json";

const DAY = 86_400_000;

/** Days change at midnight UTC, so everyone in the world gets the same question. */
export const today = () => new Date().toISOString().slice(0, 10);
export const dayBefore = (day: string) => new Date(Date.parse(day) - DAY).toISOString().slice(0, 10);

export function questionFor(day: string) {
  return questions[Math.floor(Date.parse(day) / DAY) % questions.length];
}
