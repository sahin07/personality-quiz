import type { ArticleData } from "./articles";
import enfp from "@/data/guide-articles/what-does-enfp-mean.json";
import infp from "@/data/guide-articles/what-does-infp-mean.json";
import intj from "@/data/guide-articles/what-does-intj-mean.json";
import esfj from "@/data/guide-articles/what-does-esfj-mean.json";
import istj from "@/data/guide-articles/what-does-istj-mean.json";
import esfp from "@/data/guide-articles/what-does-esfp-mean.json";
import estp from "@/data/guide-articles/what-does-estp-mean.json";
import isfp from "@/data/guide-articles/what-does-isfp-mean.json";
import istp from "@/data/guide-articles/what-does-istp-mean.json";
import estj from "@/data/guide-articles/what-does-estj-mean.json";
import isfj from "@/data/guide-articles/what-does-isfj-mean.json";
import entp from "@/data/guide-articles/what-does-entp-mean.json";
import entj from "@/data/guide-articles/what-does-entj-mean.json";
import intp from "@/data/guide-articles/what-does-intp-mean.json";
import enfj from "@/data/guide-articles/what-does-enfj-mean.json";
import infj from "@/data/guide-articles/what-does-infj-mean.json";
import personalityTypes from "@/data/guide-articles/personality-types.json";
import bigFiveTraits from "@/data/guide-articles/big-five-traits.json";
import dereTypes from "@/data/guide-articles/dere-types.json";
import typeABCD from "@/data/guide-articles/type-a-b-c-d.json";
import animalPersonalities from "@/data/guide-articles/animal-personalities.json";

/** A long guide: an opening paragraph, then the same parts as a quiz page article. */
export type GuideArticle = ArticleData & { lead: string };

/** Long guides, one file per guide in data/guide-articles. A guide listed here shows this text instead of its short sections. */
export const guideArticles: Record<string, GuideArticle> = {
  "what-does-enfp-mean": enfp,
  "what-does-infp-mean": infp,
  "what-does-intj-mean": intj,
  "what-does-esfj-mean": esfj,
  "what-does-istj-mean": istj,
  "what-does-enfj-mean": enfj,
  "what-does-infj-mean": infj,
  "what-does-esfp-mean": esfp,
  "what-does-estp-mean": estp,
  "what-does-isfp-mean": isfp,
  "what-does-istp-mean": istp,
  "what-does-estj-mean": estj,
  "what-does-isfj-mean": isfj,
  "what-does-entp-mean": entp,
  "what-does-entj-mean": entj,
  "what-does-intp-mean": intp,
  "personality-types": personalityTypes,
  "big-five-traits": bigFiveTraits,
  "dere-types": dereTypes,
  "type-a-b-c-d": typeABCD,
  "animal-personalities": animalPersonalities,
};
