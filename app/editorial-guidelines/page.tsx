import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import site from "@/data/site.json";
import { pageMeta, pageSchema } from "@/lib/meta";

const page = {
  title: "Editorial Guidelines",
  description: `The rules ${site.name} follows when it writes personality quizzes, tests and guides: original work, fair results, honest claims and quick corrections.`,
  path: "/editorial-guidelines/",
};

export const metadata = pageMeta(page);

export default function EditorialPage() {
  return (
    <>
      <JsonLd data={pageSchema("WebPage", page)} />
      <Breadcrumbs trail={[{ name: "Editorial guidelines", path: page.path }]} />
      <article className="wrap section article">
        <h1 className="page-title">Editorial guidelines</h1>
        <p className="note">Last updated: {site.updated}</p>
        <p className="lead">These are the rules we follow for every quiz, test, game and guide on {site.name}. If something on the website breaks one of them, please tell us.</p>

        <h2>1. Original work</h2>
        <p>We write our own questions, results and guides. We don’t copy questions from other tests, websites or books. The only exception is the Big Five test, which uses 50 statements from the International Personality Item Pool. They are in the public domain, and we say so on the test page.</p>
        <p>Every character is our own drawing. We don’t use characters, logos or pictures from films, series, games or anime.</p>
        <p>We use digital tools, including AI writing and design tools, to help us draft and check our work. A person reviews and tests every quiz before it goes live.</p>

        <h2>2. Fair results</h2>
        <p>Every result in a quiz should be possible to get, and no result should be much easier to get than the others. Before a quiz goes live, we check that each result is reachable and that the answers are balanced between the results.</p>
        <p>Every result has a good side. We never describe a player as stupid, broken or worthless, even in a joke quiz.</p>

        <h2>3. Honest claims</h2>
        <p>We say clearly what each quiz is. Most of our quizzes are for fun. Where a test uses research, such as the Big Five, we name the source. We never say that a quiz is scientifically validated or clinically tested when it isn’t.</p>
        <p>No quiz on this website gives a medical or psychological diagnosis, and we say so on every quiz page.</p>

        <h2>4. Sensitive topics</h2>
        <p>Some topics, such as stress, relationships or attachment, can matter a lot to people. For these, we use calm and careful words, we avoid labels that could hurt, and we suggest talking to a professional when it could help.</p>
        <p>We don’t make quizzes about illnesses, about a person’s worth, or about groups of people defined by religion, ethnicity, gender or sexuality.</p>

        <h2>5. Names that belong to others</h2>
        <p>Some topics use names that belong to other people or companies, such as Myers-Briggs. We only use such names to explain what something is, and we say that we are not connected with the owner.</p>
        <p>Our fan quizzes, such as the Harry Potter house quiz or the South Park personality test, use the names of stories and their characters to say what the quiz is about. Each one is marked as an unofficial fan quiz. We describe the stories in our own words, we never copy text or quotes from them, and every drawing is our own original character.</p>

        <h2>6. Plain language</h2>
        <p>We write short sentences and everyday words, so that people who are young, tired or still learning English can enjoy the quizzes too.</p>

        <h2>7. Corrections and updates</h2>
        <p>If you find a mistake, write to us through the <Link href="/contact">contact page</Link>. We check every report. When we change how a quiz is scored, we update the <Link href="/quiz-methodology">quiz methodology</Link> page.</p>

        <h2>8. Advertising</h2>
        <p>Results never depend on advertising or payment. Nobody can pay us to change a result or a guide.</p>

        <p>Read more about <Link href="/how-our-quizzes-work">how our quizzes work</Link> and our <Link href="/disclaimer">disclaimer</Link>.</p>
      </article>
    </>
  );
}
