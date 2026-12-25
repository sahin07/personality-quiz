import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta, pageSchema } from "@/lib/meta";
import Link from "next/link";
import site from "@/data/site.json";
import { quizzes } from "@/lib/content";
import { scaleTests } from "@/lib/scale";

const page = {
  title: "About Us",
  description: `Who runs ${site.name}, what you can do here, how our quizzes are made and how seriously to take them.`,
  path: "/about/",
};

export const metadata = pageMeta(page);

export default function AboutPage() {
  const results = quizzes.reduce((sum, q) => sum + q.types.length, 0);
  return (
    <>
      <JsonLd
        data={{
          ...pageSchema("AboutPage", page),
          publisher: { "@type": "Organization", name: site.runBy, url: site.runByUrl, email: site.email },
        }}
      />
      <Breadcrumbs trail={[{ name: "About us", path: page.path }]} />
      <article className="wrap section article long-read">
        <h1 className="page-title">About us</h1>
        <p className="lead">{site.name} is a free website for people who enjoy finding out a little more about themselves, with a manga character drawn from every result.</p>

        <h2>Who we are</h2>
        <p>{site.name} is run by <a href={site.runByUrl} rel="noopener">{site.runBy}</a>, a technology company that builds custom software, automation and web applications. We built {site.name} because we love personality quizzes, but we wanted ones that are honest about what they can tell you, fair to every result and fun to look at.</p>
        <p>We work with <a href={site.partnerUrl} rel="noopener">{site.partner}</a>, a digital marketing studio, on growing the website and helping new players find it.</p>

        <h2>What you can do here</h2>
        <ul className="article-list">
          <li><strong>{quizzes.length} picture quizzes</strong>, from the <Link href="/dere-personality-test">dere personality test</Link> to <Link href="/what-animal-am-i">what animal am I?</Link>, with {results} different results and characters.</li>
          <li><strong>{scaleTests.length} personality tests</strong> built on well-known models, including the <Link href="/big-five-personality-test">Big Five</Link>, the <Link href="/16-personality-types-test">16 personality types</Link>, the <Link href="/enneagram-test">Enneagram</Link> and the <Link href="/love-language-test">love language test</Link>.</li>
          <li><strong>Quick and full versions</strong>: a short quiz for fun, or a full test with 35 to 40 questions for a more reliable result.</li>
          <li><strong><Link href="/quest">Personality Quest</Link></strong>, a game with seven worlds and a secret eighth in advanced mode.</li>
          <li><strong>A <Link href="/daily">daily question</Link></strong>, a <Link href="/compare">friend compare</Link> page and <Link href="/my-character">your own character</Link>.</li>
        </ul>
        <p>Everything is free, and you never need an account.</p>

        <h2>How we make our quizzes</h2>
        <p>We write every question, result and article ourselves. In each quiz, every result gets the same number of chances, so no result is easier to get than another. Our tests use statements that are balanced across traits, with some worded in reverse so that agreeing with everything doesn’t push every score up. Our long articles cite real research and say clearly where the evidence is weak.</p>
        <p>Read <Link href="/how-our-quizzes-work">how our quizzes work</Link>, our <Link href="/quiz-methodology">quiz methodology</Link> and our <Link href="/editorial-guidelines">editorial guidelines</Link> for the details.</p>

        <h2>How seriously should you take it?</h2>
        <p>Most quizzes here are just for fun. The <Link href="/big-five-personality-test">Big Five test</Link> is the most research-based: it uses 50 public-domain statements made for personality research. Even so, no online test can tell you who you are, and none of them is a medical or psychological diagnosis. See our <Link href="/disclaimer">disclaimer</Link>.</p>

        <h2>Who drew the characters?</h2>
        <p>Every character is an original drawing made for {site.name} in our black-and-red manga style. They are not taken from any anime, film or game, including in our unofficial fan quizzes.</p>

        <h2>Your privacy</h2>
        <p>We don’t ask for your name to show a result, we don’t show ads and we use analytics cookies only if you accept them. Read our <Link href="/privacy-policy">privacy policy</Link> for the full picture.</p>

        <h2>Get in touch</h2>
        <p>Found a mistake, have an idea for a quiz or want to work with us? Email <a href={`mailto:${site.email}`}>{site.email}</a> or use our contact form.</p>
        <p><Link className="button" href="/contact">Contact us</Link></p>
      </article>
    </>
  );
}
