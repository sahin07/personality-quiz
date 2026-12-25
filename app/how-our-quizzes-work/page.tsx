import JsonLd from "@/components/JsonLd";
import { pageMeta, pageSchema } from "@/lib/meta";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

const page = {
  title: "How Our Personality Quizzes Work",
  description: "How we write our personality quizzes and tests, how results are calculated, and how seriously to take them.",
  path: "/how-our-quizzes-work/",
};

export const metadata = pageMeta(page);

export default function HowPage() {
  return (
    <>
      <JsonLd data={pageSchema("WebPage", page)} />
      <Breadcrumbs trail={[{ name: "How our quizzes work", path: page.path }]} />
      <article className="wrap section article">
        <h1 className="page-title">How our personality quizzes work</h1>
        <p className="lead">Every quiz should be fun to take, clear about what it is, and fair in how it counts your answers. This is how we try to do that.</p>
        <h2>Personality quizzes</h2>
        <p>In a quiz, every answer belongs to one result. We count your answers, and the result you chose most often is yours. If two results tie, the one you chose later wins. “Your mix” shows how often you chose each result, so you can see what came second.</p>
        <p>We write the questions ourselves. Each result gets the same number of chances, or one fewer when the numbers can’t divide evenly, so no result is much easier to get than another.</p>
        <p>Every picture quiz comes in two versions. The quick quiz has 7 to 10 questions and is made for fun. The full test has 35 to 40 questions. In the full test every result gets exactly the same number of chances, and because your result rests on many more answers, one unusual answer changes it much less.</p>
        <p>Every scale test that has fewer than 35 statements also offers a full version with 36 to 40 statements, from the personality test to the love language and attachment style tests. The Big Five, 16 types, Enneagram and archetype tests are longer, so their quick version uses a balanced part of the statements (20 to 27) and their full version uses all of them (36 to 50). If you stop halfway, your place in each version is kept separately on your device.</p>
        <p>Some quizzes, such as the Harry Potter house quiz, are unofficial fan quizzes. We describe the stories in our own words, and every drawing is our own original character.</p>
        <h2>The Big Five personality test</h2>
        <p>This test is different. It uses 50 statements from the <a href="https://ipip.ori.org/">International Personality Item Pool</a>, a public collection made for personality research. Each trait has ten statements, and some count backwards. Your score shows where you are between the lowest and the highest possible answer. It does not compare you with other people.</p>
        <h2>Our other scale tests</h2>
        <p>Tests such as the 16 personality types test, the Enneagram, the emotional intelligence test and the love language test use statements we wrote ourselves. You rate each one from “strongly disagree” to “strongly agree”, and every trait gets a score from 0 to 100. Most give you your strongest trait. The attachment style quiz and the moral alignment test combine two scores instead.</p>
        <h2>Personality Quest</h2>
        <p><Link href="/quest">Personality Quest</Link> is a game. Your choices move five traits up or down and lead to one of 11 endings. Advanced mode, unlocked after your first finish, adds harder choices and a two-part ending. Enjoy it as a story, not as a measurement.</p>
        <h2>“How rare is it?”</h2>
        <p>When at least 20 people have finished a quiz, we show how many of them got the same result as you. The number is about our players only, not about everyone in the world.</p>
        <h2>What a quiz can’t do</h2>
        <p>No quiz on this website has been tested as a medical or psychological instrument, and none of them can give you a diagnosis. Please don’t use a result to choose who to hire, who to date or what someone is able to do.</p>
        <h2>More details</h2>
        <p>For the exact scoring rules, read our <Link href="/quiz-methodology">quiz methodology</Link>. For the rules we follow when we write, read our <Link href="/editorial-guidelines">editorial guidelines</Link>.</p>
        <h2>Found a mistake?</h2>
        <p>Please <Link href="/contact">tell us</Link>, and we will check it.</p>
      </article>
    </>
  );
}
