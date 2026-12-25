import type { MetadataRoute } from "next";
import { categories, guides, playable, siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "quest", "my-character", "daily", "guides", "about", "how-our-quizzes-work", "quiz-methodology", "editorial-guidelines", "contact", "privacy-policy", "terms", "disclaimer"];
  const paths = [...pages, ...categories.map((c) => c.slug), ...playable.map((q) => q.quiz), ...guides.map((g) => `guides/${g.slug}`)];
  return paths.map((path) => ({ url: path ? `${siteUrl}/${path}/` : `${siteUrl}/` }));
}
