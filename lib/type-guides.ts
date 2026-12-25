/** The 16 type codes, used for guide slugs such as intp-personality-test. */
export const TYPE_CODES = ["INTJ", "INTP", "ENTJ", "ENTP", "INFJ", "INFP", "ENFJ", "ENFP", "ISTJ", "ISFJ", "ESTJ", "ESFJ", "ISTP", "ISFP", "ESTP", "ESFP"] as const;

export type TypeCode = (typeof TYPE_CODES)[number];

/** Guide address for one type: INTP -> intp-personality-test */
export function typeGuideSlug(code: string) {
  return `${code.toLowerCase()}-personality-test`;
}

/** INTP from intp-personality-test, or undefined if this is not a type guide. */
export function typeCodeFromGuideSlug(slug: string) {
  const match = slug.match(/^([a-z]{4})-personality-test$/);
  const code = match?.[1].toUpperCase();
  return code && (TYPE_CODES as readonly string[]).includes(code) ? code : undefined;
}

export function typeGuidePath(code: string) {
  return `/guides/${typeGuideSlug(code)}/`;
}
