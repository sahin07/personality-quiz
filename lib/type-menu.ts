import typesTest from "@/data/types-test.json";
import guides from "@/data/guides.json";
import { typeGuidePath, typeGuideSlug } from "@/lib/type-guides";

/** The 16 types in four groups, for the header menu. Names and taglines are our own (data/types-test.json). */
export type MenuType = { code: string; name: string; tagline: string; href: string };
export type MenuGroup = { id: string; name: string; letters: string; line: string; types: MenuType[] };

const GROUPS = [
  { id: "nt", name: "Intuitive thinkers", letters: "NT", line: "Big-picture minds who love ideas, logic and solving hard problems.", codes: ["INTJ", "INTP", "ENTJ", "ENTP"] },
  { id: "nf", name: "Intuitive feelers", letters: "NF", line: "Warm idealists who care about meaning, people and doing good.", codes: ["INFJ", "INFP", "ENFJ", "ENFP"] },
  { id: "sj", name: "Practical organisers", letters: "SJ", line: "Steady, loyal people who keep plans, promises and teams on track.", codes: ["ISTJ", "ISFJ", "ESTJ", "ESFJ"] },
  { id: "sp", name: "Practical doers", letters: "SP", line: "Hands-on, in-the-moment people who learn by trying things.", codes: ["ISTP", "ISFP", "ESTP", "ESFP"] },
];

const guideSlugs = new Set((guides as { slug: string }[]).map((g) => g.slug));

/** The type's guide if there is one, otherwise its place on the 16 types test page. */
export function typeHref(code: string) {
  const slug = typeGuideSlug(code);
  return guideSlugs.has(slug) ? typeGuidePath(code) : `/${typesTest.slug}/#type-${code.toLowerCase()}`;
}

export const typeMenu: MenuGroup[] = GROUPS.map(({ codes, ...g }) => ({
  ...g,
  types: codes.map((code) => {
    const t = typesTest.types.find((x) => x.code === code)!;
    return { code, name: t.name.replace(/^The /, ""), tagline: t.tagline, href: typeHref(code) };
  }),
}));
