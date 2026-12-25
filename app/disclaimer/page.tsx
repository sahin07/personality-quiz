import JsonLd from "@/components/JsonLd";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMeta, pageSchema } from "@/lib/meta";
import Link from "next/link";
import site from "@/data/site.json";

const page = {
  title: "Disclaimer",
  description: `What the quizzes, tests and guides on ${site.name} are for, how accurate they are and what they are not.`,
  path: "/disclaimer/",
};

export const metadata = pageMeta(page);

const sections: LegalSection[] = [
  {
    id: "entertainment",
    heading: "For entertainment and self-reflection",
    body: <p>Everything on {site.name}, including our quizzes, personality tests, Personality Quest, daily question, articles and guides, is made for entertainment and self-reflection. A result is a starting point for thinking about yourself, not a fixed label or a final answer.</p>,
  },
  {
    id: "not-advice",
    heading: "Not professional advice",
    body: (
      <>
        <p>Nothing on this website is medical, psychological, psychiatric, career, financial, legal or relationship advice, and no result is a diagnosis of any condition. Our content can’t replace a qualified professional who knows your situation.</p>
        <p>Please don’t use a result to make important decisions about your health, your relationships, your studies or your career on its own, and never use a result to judge, hire or reject another person.</p>
      </>
    ),
  },
  {
    id: "get-help",
    heading: "If you need help",
    body: <p>If you are worried about your mental or physical health, please speak to a doctor or another qualified professional. If you feel unsafe or are thinking about harming yourself, contact your local emergency number or a crisis line in your country straight away.</p>,
  },
  {
    id: "accuracy",
    heading: "How accurate are the results?",
    body: (
      <>
        <p>Our accuracy varies by type of quiz, and we try to be honest about it:</p>
        <ul>
          <li><strong>Picture quizzes</strong>, such as the animal or dere quizzes, are written for fun. They are not scientific measurements.</li>
          <li><strong>Scale tests</strong>, such as the Big Five or love language tests, are based on published models, but they are simplified. Scores compare you with the scale itself, not with a large population sample, and they are not professionally validated instruments.</li>
          <li><strong>Results can change</strong> with your mood, your situation and how you read a question. Full versions with more questions are usually more reliable than quick versions, but no online test is perfect.</li>
        </ul>
        <p>Read <Link href="/how-our-quizzes-work">how our quizzes work</Link> and our <Link href="/quiz-methodology">quiz methodology</Link> for the details.</p>
      </>
    ),
  },
  {
    id: "research",
    heading: "Research and sources",
    body: <p>Our articles summarise published research and cite their sources. The summaries are our own, written in plain English, and they may leave out detail or become out of date as new research appears. If something matters to you, read the original source and speak to an expert.</p>,
  },
  {
    id: "statistics",
    heading: "Player statistics",
    body: <p>Some result pages show how many players got a result. These numbers come only from people who played on {site.name}. They are not a scientific survey and don’t represent the general population.</p>,
  },
  {
    id: "fan-content",
    heading: "Fan quizzes, names and trademarks",
    body: <p>{site.name} is an independent website. Our fan quizzes are unofficial and are not connected with, endorsed by or sponsored by any author, publisher, film or TV studio, anime studio, game maker or test publisher. Names such as Myers-Briggs and MBTI, and the titles of books, films and shows, belong to their owners. We use them only to describe what a quiz or article is about.</p>,
  },
  {
    id: "artwork",
    heading: "Our characters and artwork",
    body: <p>All characters and drawings on this website are original artwork made for {site.name}. Any resemblance to existing characters is limited to general styles and character types that are common across many stories.</p>,
  },
  {
    id: "external-links",
    heading: "External links",
    body: <p>Some pages link to other websites, such as research papers and organisations. We don’t control those websites and aren’t responsible for their content, accuracy or privacy practices.</p>,
  },
  {
    id: "contact",
    heading: "Questions or corrections",
    body: <p>If you think something on the website is wrong or unclear, please tell us at <a href={`mailto:${site.email}`}>{site.email}</a> or through our <Link href="/contact">contact page</Link>. We review every correction we receive.</p>,
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd data={pageSchema("WebPage", page)} />
      <LegalPage
        title="Disclaimer"
        crumb="Disclaimer"
        path={page.path}
        updated={site.updated}
        intro={<p>{site.name} is a place to have fun and learn a little about yourself. This page explains what our quizzes and tests can and can’t tell you.</p>}
        sections={sections}
      />
    </>
  );
}
