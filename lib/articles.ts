import dere from "@/data/articles/dere-personality-test.json";
import bigFive from "@/data/articles/big-five-personality-test.json";
import types16 from "@/data/articles/16-personality-types-test.json";
import enneagram from "@/data/articles/enneagram-test.json";
import loveLanguage from "@/data/articles/love-language-test.json";
import harryPotter from "@/data/articles/harry-potter-house-quiz.json";
import animal from "@/data/articles/what-animal-am-i.json";
import sins from "@/data/articles/7-deadly-sins-test.json";
import career from "@/data/articles/career-personality-test.json";
import abcd from "@/data/articles/type-a-b-c-d-personality-test.json";
import personalityTest from "@/data/articles/personality-test.json";
import attachment from "@/data/articles/attachment-style-quiz.json";
import heroVillain from "@/data/articles/hero-or-villain-quiz.json";
import rpg from "@/data/articles/rpg-class-quiz.json";
import texting from "@/data/articles/texting-style-quiz.json";
import introvert from "@/data/articles/introvert-or-extrovert-test.json";
import eq from "@/data/articles/emotional-intelligence-test.json";
import thinking from "@/data/articles/thinking-style-test.json";
import social from "@/data/articles/social-personality-test.json";
import friendship from "@/data/articles/friendship-personality-test.json";
import communication from "@/data/articles/communication-style-test.json";
import archetype from "@/data/articles/personality-archetype-test.json";
import alignment from "@/data/articles/moral-alignment-test.json";
import aesthetic from "@/data/articles/what-is-my-aesthetic.json";
import dog from "@/data/articles/dog-personality-quiz.json";
import cat from "@/data/articles/cat-personality-quiz.json";
import bird from "@/data/articles/bird-personality-quiz.json";
import animeCharacter from "@/data/articles/anime-character-personality-quiz.json";
import animeArchetype from "@/data/articles/anime-archetype-quiz.json";
import hungerGames from "@/data/articles/hunger-games-personality-quiz.json";
import jojo from "@/data/articles/jojo-personality-test.json";
import southPark from "@/data/articles/south-park-personality-test.json";
import movie from "@/data/articles/which-movie-character-are-you.json";
import superpower from "@/data/articles/superpower-personality-test.json";
import pokemon from "@/data/articles/pokemon-personality-test.json";
import kpop from "@/data/articles/k-pop-role-quiz.json";
import color from "@/data/articles/color-personality-test.json";
import cognitive from "@/data/articles/cognitive-functions-test.json";
import dune from "@/data/articles/dune-personality-test.json";
import avengers from "@/data/articles/which-avenger-are-you.json";
import lotr from "@/data/articles/lord-of-the-rings-personality-quiz.json";
import tv from "@/data/articles/tv-show-character-quiz.json";

/** One part of an article section: a paragraph, a small heading, a list or a table. */
export type Block = string | { h3: string } | { ul: string[] } | { table: { head: string[]; rows: string[][] } };
export type Section = { id: string; heading: string; blocks: Block[] };
export type Source = { text: string; url?: string };
export type ArticleData = {
  headline: string;
  keywords: string[];
  published: string;
  updated: string;
  sections: Section[];
  sources: Source[];
};

/** Long articles shown on quiz pages, one file per quiz in data/articles. Add new ones here. */
export const articles: Record<string, ArticleData> = {
  "dere-personality-test": dere,
  "big-five-personality-test": bigFive,
  "16-personality-types-test": types16,
  "enneagram-test": enneagram,
  "love-language-test": loveLanguage,
  "harry-potter-house-quiz": harryPotter,
  "what-animal-am-i": animal,
  "7-deadly-sins-test": sins,
  "career-personality-test": career,
  "type-a-b-c-d-personality-test": abcd,
  "personality-test": personalityTest,
  "attachment-style-quiz": attachment,
  "hero-or-villain-quiz": heroVillain,
  "rpg-class-quiz": rpg,
  "texting-style-quiz": texting,
  "introvert-or-extrovert-test": introvert,
  "emotional-intelligence-test": eq,
  "thinking-style-test": thinking,
  "social-personality-test": social,
  "friendship-personality-test": friendship,
  "communication-style-test": communication,
  "personality-archetype-test": archetype,
  "moral-alignment-test": alignment,
  "what-is-my-aesthetic": aesthetic,
  "dog-personality-quiz": dog,
  "cat-personality-quiz": cat,
  "bird-personality-quiz": bird,
  "anime-character-personality-quiz": animeCharacter,
  "anime-archetype-quiz": animeArchetype,
  "hunger-games-personality-quiz": hungerGames,
  "jojo-personality-test": jojo,
  "south-park-personality-test": southPark,
  "which-movie-character-are-you": movie,
  "tv-show-character-quiz": tv,
  "superpower-personality-test": superpower,
  "pokemon-personality-test": pokemon,
  "k-pop-role-quiz": kpop,
  "color-personality-test": color,
  "cognitive-functions-test": cognitive,
  "dune-personality-test": dune,
  "which-avenger-are-you": avengers,
  "lord-of-the-rings-personality-quiz": lotr,
} as Record<string, ArticleData>;

/** Words in an article, for checks. */
export function wordCount(a: ArticleData) {
  const text = a.sections.flatMap((s) => [s.heading, ...s.blocks.map((b) => (typeof b === "string" ? b : "h3" in b ? b.h3 : "ul" in b ? b.ul.join(" ") : [...b.table.head, ...b.table.rows.flat()].join(" ")))]).join(" ");
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").split(/\s+/).filter(Boolean).length;
}
