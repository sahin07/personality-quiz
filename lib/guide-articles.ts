import type { ArticleData } from "./articles";
import enfp from "@/data/guide-articles/enfp-personality-test.json";
import infp from "@/data/guide-articles/infp-personality-test.json";
import intj from "@/data/guide-articles/intj-personality-test.json";
import esfj from "@/data/guide-articles/esfj-personality-test.json";
import istj from "@/data/guide-articles/istj-personality-test.json";
import esfp from "@/data/guide-articles/esfp-personality-test.json";
import estp from "@/data/guide-articles/estp-personality-test.json";
import isfp from "@/data/guide-articles/isfp-personality-test.json";
import istp from "@/data/guide-articles/istp-personality-test.json";
import estj from "@/data/guide-articles/estj-personality-test.json";
import isfj from "@/data/guide-articles/isfj-personality-test.json";
import entp from "@/data/guide-articles/entp-personality-test.json";
import entj from "@/data/guide-articles/entj-personality-test.json";
import intp from "@/data/guide-articles/intp-personality-test.json";
import enfj from "@/data/guide-articles/enfj-personality-test.json";
import infj from "@/data/guide-articles/infj-personality-test.json";
import personalityTypes from "@/data/guide-articles/personality-types.json";
import bigFiveTraits from "@/data/guide-articles/big-five-traits.json";
import dereTypes from "@/data/guide-articles/dere-types.json";
import typeABCD from "@/data/guide-articles/type-a-b-c-d.json";
import animalPersonalities from "@/data/guide-articles/animal-personalities.json";

/** A long guide: an opening paragraph, then the same parts as a quiz page article. */
export type GuideArticle = ArticleData & { lead: string };

/** Long guides, one file per guide in data/guide-articles. A guide listed here shows this text instead of its short sections. */
export const guideArticles: Record<string, GuideArticle> = {
  "enfp-personality-test": enfp,
  "infp-personality-test": infp,
  "intj-personality-test": intj,
  "esfj-personality-test": esfj,
  "istj-personality-test": istj,
  "enfj-personality-test": enfj,
  "infj-personality-test": infj,
  "esfp-personality-test": esfp,
  "estp-personality-test": estp,
  "isfp-personality-test": isfp,
  "istp-personality-test": istp,
  "estj-personality-test": estj,
  "isfj-personality-test": isfj,
  "entp-personality-test": entp,
  "entj-personality-test": entj,
  "intp-personality-test": intp,
  "personality-types": personalityTypes,
  "big-five-traits": bigFiveTraits,
  "dere-types": dereTypes,
  "type-a-b-c-d": typeABCD,
  "animal-personalities": animalPersonalities,
};
