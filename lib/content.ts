import { scaleTests } from "./scale";
import categoriesJson from "@/data/categories.json";
import faqJson from "@/data/faq.json";
import guidesJson from "@/data/guides.json";
import quizPagesJson from "@/data/quiz-pages.json";
import popularJson from "@/data/popular.json";
import quizzesJson from "@/data/quizzes.json";
import siteJson from "@/data/site.json";

export type Answer = { text: string; type: string };
export type Question = { text: string; image: string; answers: Answer[] };
export type ResultType = {
  id: string;
  name: string;
  tagline: string;
  text: string;
  power: string;
  /** What this type is like on a normal day, and its weak spot. */
  daily: string;
  watch: string;
  sideQuest: string;
  /** Optional job ideas, shown on the result page. */
  jobs?: string[];
  image: string;
};
export type Quiz = {
  slug: string;
  title: string;
  /** Set to true when results read "You are Pride", not "You are a Pride". */
  noArticle?: boolean;
  /** Results read "My <word> is X" instead of "I am a X", such as "aesthetic". */
  resultIs?: string;
  /** Exact words before the result name, such as { me: "I am from", you: "You are from" }. */
  resultWords?: { me: string; you: string };
  intro: string;
  note: string;
  description: string;
  explain: { title: string; text: string };
  types: ResultType[];
  questions: Question[];
};
export type QuizLink = { title: string; quiz: string };
export type Faq = { question: string; answer: string }[];
/** Search title, description, heading and the long text of a quiz page. */
export type QuizPage = {
  title: string;
  h1: string;
  description: string;
  guide: string;
  /** The heading above "about", for tests without a list of quiz results. */
  aboutTitle?: string;
  about: string[];
  results?: string;
  how: string;
  faq: Faq;
};
export type Category = {
  id: string;
  slug: string;
  title: string;
  description: string;
  text: string[];
  faq: Faq;
  name: string;
  heading: string;
  line: string;
  tone: string;
  image: string;
  quizzes: QuizLink[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  quiz: string;
  sections: { heading: string; text: string }[];
};

export const quizzes: Quiz[] = quizzesJson;
/** Titles in categories.json without a "quiz" are ideas for later, so the site leaves them out. */
export const categories: Category[] = categoriesJson.map((category) => ({
  ...category,
  quizzes: category.quizzes.filter((q): q is QuizLink => "quiz" in q),
}));
export const popular = popularJson;
export const guides: Guide[] = guidesJson;
export const faq: Faq = faqJson;
export const quizPages: Record<string, QuizPage> = quizPagesJson;

// Set NEXT_PUBLIC_SITE_URL for a test server. Without it, links and the sitemap use the real domain.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || `https://${siteJson.domain}`).replace(/\/+$/, "");

/** "a" for Wolf, "an" for Owl, nothing for Pride. */
/** "I am a" or, for quizzes with resultIs, "My aesthetic is". For "you", "You are a" or "Your aesthetic is". */
export function resultLead(quiz: Quiz, name: string, who: "me" | "you") {
  if (quiz.resultWords) return quiz.resultWords[who];
  if (quiz.resultIs) return `${who === "me" ? "My" : "Your"} ${quiz.resultIs} is`;
  return `${who === "me" ? "I am" : "You are"} ${article(quiz, name)}`.trim();
}

export function article(quiz: Quiz, name: string) {
  if (quiz.noArticle) return "";
  return /^[aeiou]/i.test(name) ? "an " : "a ";
}

/** Every finished quiz, for menus and "Play another". */
export const playable = [...quizzes, ...scaleTests].map(({ title, slug }) => ({ title, quiz: slug }));

/** The category that lists this quiz. */
export function categoryOf(slug: string) {
  return categories.find((c) => c.quizzes.some((q) => q.quiz === slug)) ?? categories[0];
}

export function getQuiz(slug: string) {
  return quizzes.find((quiz) => quiz.slug === slug);
}
