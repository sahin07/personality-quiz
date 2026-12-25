import JsonLd from "@/components/JsonLd";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMeta, pageSchema } from "@/lib/meta";
import Link from "next/link";
import site from "@/data/site.json";

const page = {
  title: "Terms of Use",
  description: `The terms for using ${site.name}: what the quizzes are for, sharing results, our content, fan quizzes and your responsibilities.`,
  path: "/terms/",
};

export const metadata = pageMeta(page);

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

const sections: LegalSection[] = [
  {
    id: "agreement",
    heading: "About these terms",
    body: (
      <>
        <p>These terms apply to your use of {site.name} at {site.domain}, including its quizzes, tests, Personality Quest, daily question, guides and result pages (together, “the website”). The website is run by <a href={site.runByUrl} rel="noopener">{site.runBy}</a> (“we”, “us”).</p>
        <p>By using the website, you agree to these terms and to our <Link href="/privacy-policy">privacy policy</Link>. If you don’t agree, please don’t use the website.</p>
      </>
    ),
  },
  {
    id: "who-can-use",
    heading: "Who can use the website",
    body: <p>The website is free and open to everyone, with no account needed. You must be at least 13 years old to send us a message or accept analytics cookies. Younger visitors should use the website with a parent or guardian. If you are under the age of majority where you live, please read these terms with a parent or guardian.</p>,
  },
  {
    id: "purpose",
    heading: "Entertainment and self-reflection only",
    body: (
      <>
        <p>Our quizzes, tests, games and guides are for entertainment and self-reflection. They are not medical, psychological, career, financial, legal or relationship advice, and no result is a diagnosis. Read our <Link href="/disclaimer">disclaimer</Link> for more.</p>
        <p>Please don’t use any result to make decisions about other people, such as hiring, firing, admitting, grading or excluding someone.</p>
      </>
    ),
  },
  {
    id: "results",
    heading: "Your results and shared links",
    body: (
      <>
        <p>When you finish a quiz, we save your result and give it a random link. Anyone with that link can view the result, so share it only with people you choose. You may share your result, your result card and our page links on social media, in messages and on your own website.</p>
        <p>We may remove results that are old, broken or misused, and you can ask us to delete yours at any time through the <Link href="/contact">contact page</Link>.</p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    body: (
      <>
        <p>When you use the website, please don’t:</p>
        <ul>
          <li>try to break, overload or gain unauthorised access to the website or its servers;</li>
          <li>send automated or bulk requests, scrape our content or submit fake results;</li>
          <li>send spam, abusive messages or content that is illegal or harmful;</li>
          <li>copy our quizzes, articles or artwork and present them as your own;</li>
          <li>use the website in a way that breaks any law or harms other people.</li>
        </ul>
        <p>We may block access for anyone who breaks these rules.</p>
      </>
    ),
  },
  {
    id: "our-content",
    heading: "Our content",
    body: (
      <>
        <p>The quizzes, questions, results, articles, guides, characters, drawings, logo and design of the website belong to {site.runBy} or are used with permission, and are protected by copyright and other laws. You may use them for your own personal, non-commercial purposes, and share your own result cards and links.</p>
        <p>You may not copy, republish, sell or build a competing service from our content without our written permission. You are welcome to quote a short passage with a link back to the page.</p>
        <p>The 50 statements in our Big Five personality test come from the International Personality Item Pool and are in the public domain.</p>
      </>
    ),
  },
  {
    id: "fan-quizzes",
    heading: "Fan quizzes and trademarks",
    body: <p>Some quizzes are unofficial fan quizzes inspired by books, films, TV shows, anime and games. They are not endorsed by, sponsored by or connected with the creators, publishers or studios of those works. Names, titles and trademarks belong to their owners and are used only to describe what a quiz is about. All characters on the website are our own original drawings.</p>,
  },
  {
    id: "messages",
    heading: "Messages you send us",
    body: <p>When you send us a message, you confirm that it is your own and doesn’t break anyone’s rights. You allow us to use it to answer you and, if it contains an idea or suggestion, to use that idea to improve the website without owing you anything. Please don’t send personal details you don’t want us to have.</p>,
  },
  {
    id: "third-parties",
    heading: "Third-party services and links",
    body: <p>The website uses Google Tag Manager, and Google Analytics if you accept analytics cookies, and some pages link to other websites, such as research sources. We don’t control those services or websites and aren’t responsible for their content or practices. Their own terms and privacy policies apply.</p>,
  },
  {
    id: "changes-to-service",
    heading: "Changes to the website",
    body: <p>We may add, change or remove quizzes, features and pages at any time, and we may pause or stop the website. We try to keep result links working, but we can’t promise that every result will always be available.</p>,
  },
  {
    id: "no-warranty",
    heading: "No warranty",
    body: <p>We work hard to keep the website accurate, safe and available, but it is provided “as is” and “as available”. To the extent the law allows, we make no promises that it will always be error-free, uninterrupted or suitable for a particular purpose.</p>,
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    body: <p>To the extent the law allows, {site.runBy} will not be liable for any indirect or consequential loss, or for any decision you make based on a quiz result, article or other content on the website. The website is free, and nothing in these terms limits any liability that cannot be limited by law.</p>,
  },
  {
    id: "changes-to-terms",
    heading: "Changes to these terms",
    body: <p>We may update these terms from time to time. When we do, we will change the date at the top of this page. If you keep using the website after a change, you accept the updated terms.</p>,
  },
  {
    id: "contact",
    heading: "Contact us",
    body: <p>If you have a question or a problem, please contact us first at {mail} or through our <Link href="/contact">contact page</Link>. Most issues can be solved quickly by talking to us.</p>,
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={pageSchema("WebPage", page)} />
      <LegalPage
        title="Terms of use"
        crumb="Terms of use"
        path={page.path}
        updated={site.updated}
        intro={<p>These are the rules for using {site.name}. They are written to be read, not skimmed past, so we have kept them as short and clear as we can.</p>}
        sections={sections}
      />
    </>
  );
}
