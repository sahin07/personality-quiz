import Link from "next/link";
import Art from "@/components/Art";
import Arrow from "@/components/Arrow";
import CategoryPicker from "@/components/CategoryPicker";
import MakeCharacter from "@/components/MakeCharacter";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import Shelf from "@/components/Shelf";
import QuestWorlds from "@/components/QuestWorlds";
import site from "@/data/site.json";
import { categories, faq, guides, popular, quizzes, siteUrl } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { levels } from "@/lib/quest";

const title = "What Is My Personality? Free Personality Quizzes & Tests";
const description =
  "What is my personality? Find out with free personality quizzes and personality tests: 7 deadly sins, what animal am I, dere types, Big Five and more.";

export const metadata = pageMeta({ title, description, path: "/", exactTitle: true });

export default function Home() {
  const featured = quizzes.find((q) => q.slug === popular[0].quiz) ?? quizzes[0];
  const first = featured.questions[0];

  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            { "@type": "WebSite", name: site.name, alternateName: site.domain, url: `${siteUrl}/` },
            { "@type": "Organization", name: site.name, url: `${siteUrl}/`, logo: `${siteUrl}/art/logo.svg` },
          ],
        }}
      />
      <section className="wrap hero">
        <div className="frame hero-face">
          <Art src="/art/hero-face.svg" />
          <div className="hero-title">
            <h1>What is my personality? Take the test</h1>
            <p>Answer a few fun questions and meet the manga character that matches you.</p>
          </div>
        </div>
        <div className="hero-side">
          <p className="hero-line">{site.tagline} Free personality quizzes and tests with a main character: you.</p>
          <div className="frame hero-question">
            <p className="red"><strong>{featured.title}</strong></p>
            <h2>{first.text}</h2>
            {first.answers.map((answer, i) => (
              <Link key={answer.text} className="answer" href={`/${featured.slug}?first=${i}`}>{answer.text}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Popular personality quizzes</h2>
        <ol className="chapters">
          {popular.map((item, i) => (
            <li key={item.quiz}>
              <Link href={`/${item.quiz}`}>
                <span className="chapter-number">{i + 1}</span>
                <span className="chapter-text"><strong>{item.title}</strong>{item.category}</span>
                <Arrow />
              </Link>
            </li>
          ))}
          <li>
            <Link href="/daily">
              <span className="chapter-number">?</span>
              <span className="chapter-text"><strong>Today’s question</strong>New every day</span>
              <Arrow />
            </Link>
          </li>
        </ol>
      </section>

      <Shelf
        title="Popular personality tests"
        text="Longer tests with scores and types. Take one when you have five minutes."
        quizzes={["personality-test", "big-five-personality-test", "16-personality-types-test", "enneagram-test", "introvert-or-extrovert-test", "type-a-b-c-d-personality-test"]}
        more={{ label: "All personality tests", href: "/personality-tests" }}
      />

      <section id="categories" className="dots band">
        <div className="wrap section">
          <h2 className="frame boxed one-line">Personality Test quizzes by category</h2>
          <CategoryPicker categories={categories} />
        </div>
      </section>

      <section id="quest" className="quest">
        <div className="wrap section">
          <h2>Personality Quest</h2>
          <p className="lead">
            Seven worlds, one story. Every choice shapes your character and reveals part of who you are.
          </p>
          <QuestWorlds worlds={levels.map(({ id, name, image, play, reveals }) => ({ id, name, image, play, reveals }))} />
        </div>
      </section>

      <Shelf
        title="Anime, movie and TV quizzes"
        text="Find your role in the story, from tsundere to villain."
        quizzes={["dere-personality-test", "anime-character-personality-quiz", "harry-potter-house-quiz", "hunger-games-personality-quiz"]}
        more={{ label: "All anime quizzes", href: "/anime-quizzes" }}
      />

      <Shelf
        title="Animal personality quizzes"
        text="Wolf, owl, fox or bear? Meet your inner creature."
        quizzes={["what-animal-am-i", "dog-personality-quiz", "cat-personality-quiz", "bird-personality-quiz"]}
        more={{ label: "All animal quizzes", href: "/animal-quizzes" }}
      />

      <section className="wrap section"><MakeCharacter /></section>

      <Shelf title="Latest quizzes" text="New on WhatMyPersonality." quizzes={site.latest} />

      <section className="band-top">
        <div className="wrap section article">
          <h2>Free personality quizzes and tests</h2>
          <p>“What is my personality?” is an easy question to ask and a hard one to answer alone. {site.name} helps you look at yourself from the outside. Answer a few questions, and a manga character shows you what your choices have in common.</p>
          <h3>Personality quiz or personality test?</h3>
          <p>A personality quiz is short and playful. Take the <Link href="/7-deadly-sins-test">7 deadly sins test</Link>, find out <Link href="/what-animal-am-i">what animal you are</Link>, or take the <Link href="/dere-personality-test">dere personality test</Link> if you love anime. A personality test goes deeper. Start with our quick <Link href="/personality-test">free personality test</Link>, or take the <Link href="/big-five-personality-test">Big Five personality test</Link> with 50 questions.</p>
          <h3>How it works</h3>
          <ol className="steps">
            <li>Choose a quiz. Most take one or two minutes.</li>
            <li>Answer honestly. Your first idea is usually the right one.</li>
            <li>See your full result, free and without an account.</li>
            <li>Share your picture card and compare with friends.</li>
          </ol>
          <p><Link href="/how-our-quizzes-work">See how we make our quizzes</Link></p>
        </div>
      </section>

      <section id="questions" className="band-top">
        <div className="wrap section with-side">
          <div>
            <h2>Personality quiz questions</h2>
            <Faq items={faq} />
          </div>
          <nav className="side black" aria-label="Personality guides">
            <h2>Personality guides</h2>
            {guides.map((guide) => <Link key={guide.slug} href={`/guides/${guide.slug}`}>{guide.title}</Link>)}
          </nav>
        </div>
      </section>
    </>
  );
}
