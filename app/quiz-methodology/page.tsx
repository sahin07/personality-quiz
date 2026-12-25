import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import site from "@/data/site.json";
import { pageMeta, pageSchema } from "@/lib/meta";

const page = {
  title: "Quiz Methodology: How Results Are Calculated",
  description: `The exact scoring rules behind every ${site.name} quiz and test: how answers are counted, how ties are broken, and what the results can and can’t tell you.`,
  path: "/quiz-methodology/",
  exactTitle: true,
};

export const metadata = pageMeta(page);

const TESTS = [
  ["Big Five personality test", "20 or 50 statements", "4 or 10 per trait, about half count backwards", "A score from 0 to 100 for each of five traits"],
  ["16 personality types test", "24 or 40 statements", "6 or 10 per letter pair, half for each side", "Four letters and a percentage for each pair"],
  ["Enneagram test", "27 or 45 statements", "3 or 5 per type", "Your main type, your wing and nine scores"],
  ["Personality test", "20 statements", "4 per Big Five trait, half count backwards", "Your trait furthest from the middle, high or low: 10 possible results"],
  ["Introvert or extrovert test", "15 statements", "5 for each of three parts", "Introvert (average under 40), ambivert or extrovert (over 60)"],
  ["Emotional intelligence test", "25 statements", "5 per skill, 2 count backwards", "Your strongest skill and an EQ score: the average of five scores"],
  ["Thinking style test", "20 statements", "5 per style, 2 count backwards", "Your strongest style, or balanced"],
  ["Social personality test", "20 statements", "5 per side, 2 count backwards", "Your strongest side, or balanced"],
  ["Love language test", "20 statements", "4 per language, 1 counts backwards", "Your strongest love language, or balanced"],
  ["Friendship personality test", "20 statements", "4 per side, 1 counts backwards", "Your strongest side, or balanced"],
  ["Communication style test", "20 statements", "5 per style, 1 counts backwards", "Your strongest style, or balanced"],
  ["Personality archetype test", "24 or 36 statements", "2 or 3 per archetype", "Your strongest of 12 archetypes, or balanced"],
  ["Cognitive functions test", "24 statements", "3 per function, 1 counts backwards", "Your strongest of 8 functions, or balanced, plus the 16 type that matches your top two"],
  ["Attachment style quiz", "16 statements", "8 for worry, 8 for distance, 6 count backwards", "One of four styles from the two scores"],
  ["Moral alignment test", "16 statements", "8 for rules, 8 for others first, 6 count backwards", "One of nine boxes on the alignment chart"],
];

export default function MethodologyPage() {
  return (
    <>
      <JsonLd data={pageSchema("WebPage", page)} />
      <Breadcrumbs trail={[{ name: "Quiz methodology", path: page.path }]} />
      <article className="wrap section article">
        <h1 className="page-title">Quiz methodology</h1>
        <p className="note">Last updated: {site.updated}</p>
        <p className="lead">This page explains exactly how we turn your answers into a result. For a shorter overview, read <Link href="/how-our-quizzes-work">how our quizzes work</Link>.</p>

        <h2>Three kinds of quizzes</h2>
        <p>We use three different methods, depending on the quiz:</p>
        <ol className="steps">
          <li><strong>Type quizzes</strong>, such as the 7 deadly sins test or “What animal am I?”, where each answer points to one result.</li>
          <li><strong>Scale tests</strong>, such as the Big Five, where you rate statements from “strongly disagree” to “strongly agree”.</li>
          <li><strong>Personality Quest</strong>, a story game where your choices move five traits.</li>
        </ol>

        <h2>Type quizzes</h2>
        <p>Every answer belongs to one result. When you finish, we count how many answers you gave for each result. The result with the most answers is yours.</p>
        <p>If two results have the same count, the one you chose more recently wins. We do it this way because later questions are often about bigger choices. “Your mix” on the result page shows the full count, so you can see your second and third result.</p>
        <p>Quizzes with a full test score it the same way, using the quick questions plus the extra ones. We write the extra questions so that every result appears exactly the same number of times across the whole full test. Results from the full test are marked “Full test” on the result page.</p>
        <p>Several scale tests also have a full version. It adds extra statements for every trait, so each trait has the same number of statements as the others, and about half of the new ones are worded in reverse. Scores are worked out exactly as in the quick test, just from more answers.</p>
        <p>Before a quiz goes live, we count how often each result appears across all the answers. In quizzes with four results, every result appears equally often. In quizzes with six results and four answers per question, the numbers can’t divide evenly, so some results appear once more than others (for example 7 and 6 times out of 40). That keeps the chance of each result close to equal for a player who picks at random.</p>

        <h2>Scale tests</h2>
        <p>You rate each statement from 1 (“strongly disagree”) to 5 (“strongly agree”). Some statements are written the other way round. For those, we reverse your answer, so 5 becomes 1 and 4 becomes 2.</p>
        <p>For each trait, we take the average of its statements and turn it into a number from 0 to 100. 0 means you chose the lowest answer every time, and 100 means you chose the highest. Your score is about your own answers only. It is not a comparison with other people.</p>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Table of our scale tests">
          <table className="table">
            <thead><tr><th>Test</th><th>Length</th><th>How it’s built</th><th>What you get</th></tr></thead>
            <tbody>{TESTS.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <h3>Big Five personality test</h3>
        <p>The 50 statements are the Big Five markers by Lewis Goldberg, published in the <a href="https://ipip.ori.org/">International Personality Item Pool</a>. We show the fifth trait, neuroticism, from the other side, as “calm under stress”. The quick test uses 20 of them, four per trait, half worded each way; the full test uses all 50.</p>
        <h3>16 personality types test</h3>
        <p>We wrote the 40 statements ourselves, based on Carl Jung’s idea of personality types from 1921. For each pair of letters, a score of 50 or more gives you the second letter (E, N, F or J), and below 50 gives you the first (I, S, T or P). A score close to 50 means you are near the middle.</p>
        <h3>Enneagram test</h3>
        <p>We wrote the 45 statements ourselves; the quick test uses 27 of them, three per type. The type with the highest score is your main type. Your wing is the higher of the two types next to it on the Enneagram circle. If two scores are equal, the lower type number wins.</p>

        <h3>Strongest-trait tests</h3>
        <p>The emotional intelligence, thinking style, social personality, love language, friendship, communication style, archetype and cognitive functions tests give you the trait with your highest score. If all your scores are within 12 points of each other, no single trait stands out, so you get the balanced result instead. If two scores are exactly equal, the one listed first in the test wins.</p>
        <h3>Personality test and introvert or extrovert test</h3>
        <p>The personality test uses the same five traits as the Big Five. Your result is the trait furthest from 50, either high or low, which gives ten possible results. The introvert or extrovert test averages its three parts: under 40 is introvert, over 60 is extrovert and anything between is ambivert.</p>
        <h3>Attachment style quiz</h3>
        <p>Attachment research often describes adults with two scores: worry about relationships and discomfort with closeness. A score of 55 or more counts as high. Low worry and low distance is secure, high worry is anxious, high distance is avoidant, and both high is fearful-avoidant. This quiz is for self-reflection only and is not a diagnosis.</p>
        <h3>Moral alignment test</h3>
        <p>Your two scores, rules and others first, are each placed as low (under 40), middle or high (over 60). Together they give one of nine boxes, from lawful good to chaotic evil. It is just for fun.</p>

        <h2>Personality Quest</h2>
        <p>Every choice in the game moves one or more of five traits up or down by a small amount. At the end, the traits are turned into scores from 0 to 100, and your scores decide which of the 11 endings you reach. Before launch, we played the game 20,000 times with random choices to check that every ending can be reached.</p>
        <p>Advanced mode adds two harder choices to every world and a secret eighth world, where you also put things in order of importance. Your ending gets a second part from your second strongest trait. We played advanced mode 20,000 times with random choices too: every ending and every second part was reached.</p>

        <h2>“How rare is my result?”</h2>
        <p>When at least 20 people have finished a quiz, the result page shows how many of them got the same result as you. This number is about our players only. It doesn’t tell you how common a type is in the world.</p>

        <h2>Limits</h2>
        <p>Our quizzes have not been studied for accuracy or for whether you get the same result twice. There are no comparison groups behind the scores. Please use the results to think and talk about yourself, not to make important decisions about yourself or anyone else.</p>

        <h2>Sources</h2>
        <ul className="steps">
          <li>Goldberg, L. R. The International Personality Item Pool, <a href="https://ipip.ori.org/">ipip.ori.org</a>.</li>
          <li>Jung, C. G. (1921). <em>Psychological Types</em>.</li>
          <li>Friedman, M. and Rosenman, R. H. (1959). Their research on the Type A behaviour pattern.</li>
          <li>Holland, J. L. His six career interest types, which inspired our career personality test.</li>
          <li>Goleman, D. (1995). <em>Emotional Intelligence</em>. The five-part model behind our emotional intelligence test.</li>
          <li>Chapman, G. (1992). <em>The Five Love Languages</em>. Our love language test is independent and is not the official assessment.</li>
          <li>Bowlby, J. (1969). <em>Attachment and Loss</em>; Hazan, C. and Shaver, P. (1987) and Bartholomew, K. and Horowitz, L. M. (1991), on adult attachment styles.</li>
          <li>Mark, M. and Pearson, C. S. (2001). <em>The Hero and the Outlaw</em>, a popular source of the twelve archetypes, based on Carl Jung’s ideas.</li>
          <li>The alignment chart from the Dungeons &amp; Dragons role-playing game.</li>
        </ul>
        <p>See also our <Link href="/editorial-guidelines">editorial guidelines</Link>.</p>
      </article>
    </>
  );
}
