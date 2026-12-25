import { guides } from "./content";
import { enneagram, typesTest } from "./scale";
import { typeGuideSlug } from "./type-guides";
import enneagramArticle from "@/data/articles/enneagram-test.json";

/** A link from a scale test result to the guide or article section that explains it, when there is one. */
export function resultGuideLink(slug: string, key: string): { href: string; text: string } | undefined {
  if (slug === typesTest.slug) {
    const guide = guides.find((g) => g.slug === typeGuideSlug(key));
    return guide ? { href: `/guides/${guide.slug}/`, text: `Read the full ${key} guide` } : undefined;
  }
  if (slug === enneagram.slug) {
    const section = enneagramArticle.sections.find((s) => s.id === `enneagram-${key}`);
    return section ? { href: `/${enneagram.slug}/#${section.id}`, text: `Read: ${section.heading}` } : undefined;
  }
  return undefined;
}
