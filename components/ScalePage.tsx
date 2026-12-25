import Breadcrumbs from "@/components/Breadcrumbs";
import Character from "@/components/Character";
import JsonLd from "@/components/JsonLd";
import QuizGuide from "@/components/QuizGuide";
import ScaleTest from "@/components/ScaleTest";
import { categoryOf, quizPages } from "@/lib/content";
import { pageSchema } from "@/lib/meta";
import { fullScaleItems } from "@/lib/full";
import { resultGuideLink } from "@/lib/result-links";
import Link from "next/link";
import { enneagram, exampleScores, getScaleTest, personalityTest, scaleTypes, typesTest } from "@/lib/scale";

export const scaleInfo = (slug: string) => {
  const page = quizPages[slug];
  return { title: page.title, description: page.description, path: `/${slug}/`, image: `/cards/${slug}.png`, exactTitle: true };
};

/** The page of the 16 personality types test or the Enneagram test. */
export default function ScalePage({ slug }: { slug: string }) {
  const test = getScaleTest(slug)!;
  const page = quizPages[slug];
  const info = scaleInfo(slug);
  const parent = categoryOf(slug);
  const results = scaleTypes(slug);
  const extra = fullScaleItems(slug);
  const fullCount = test.items.length + (extra?.length ?? 0);
  const pick: Record<string, number[]> = { [typesTest.slug]: [4, 14, 9, 3, 8, 15], [enneagram.slug]: [0, 1, 3, 4, 6, 7], [personalityTest.slug]: [0, 3, 4, 5, 7, 9] };
  const faces = pick[slug] ? results.filter((_, i) => pick[slug].includes(i)) : results;

  return (
    <>
      <JsonLd data={pageSchema("WebPage", info)} />
      <ScaleTest test={test} fullItems={extra}>
        <Breadcrumbs trail={[{ name: parent.heading, path: `/${parent.slug}/` }, { name: test.title.replace(/^./, (c) => c.toUpperCase()), path: info.path }]} />
        <section className="wrap split intro">
          <div className="faces">
            {faces.map((r) => <div key={r.key} className="face"><Character scores={exampleScores(slug, r.key)} label={false} /></div>)}
          </div>
          <div className="stack">
            <h1 className={/\w{12,}/.test(page.h1) ? "long-title" : undefined}>{page.h1}</h1>
            <p className="lead">{test.intro}</p>
            {extra ? (
              <div className="modes">
                <button type="button" className="button button-big" data-start>Quick test: {test.items.length} statements</button>
                <button type="button" className="button button-big button-black" data-start="full">Full test: {fullCount} statements</button>
                <p className="note">Quick takes about {Math.max(2, Math.round(test.items.length / 7))} minutes. Full takes about {Math.round(fullCount / 7)} minutes and measures each part more precisely.</p>
              </div>
            ) : (
              <button type="button" className="button button-big" data-start>Start the test</button>
            )}
            <p className="note">{test.note}</p>
          </div>
        </section>
        <QuizGuide slug={slug}>
          <section className="dots band">
            <div className="wrap section">
              <h2 className="frame boxed">{page.results}</h2>
              {slug !== enneagram.slug && (
                <dl className="frame type-list letters">
                  {test.traits.map((t) => (
                    <div key={t.id}><dt>{test.outcome ? t.name : <>{t.lowLetter ? `${t.lowLetter} or ${t.highLetter}: ` : `${t.name}: `}{t.low} or {t.high}</>}</dt><dd>{t.about}</dd></div>
                  ))}
                </dl>
              )}
              <div className="results-grid">
                {results.map((r) => (
                  <article key={r.key} id={slug === typesTest.slug ? `type-${r.key.toLowerCase()}` : undefined} className="frame result-info">
                    <div className="result-face"><Character scores={exampleScores(slug, r.key)} label={false} /></div>
                    <div>
                      <h3>{r.label ? `${r.label}: ${r.name}` : r.name}</h3>
                      <p><strong>{r.tagline}.</strong> {r.text}</p>
                      {r.wants && <p><strong>What drives them:</strong> {r.wants}</p>}
                      <p><strong>Every day:</strong> {r.daily}</p>
                      <p><strong>Strength:</strong> {r.power}</p>
                      <p><strong>Watch out:</strong> {r.watch}</p>
                      {(() => {
                        const more = resultGuideLink(slug, r.key);
                        return more && <p><Link href={more.href}>{more.text}</Link></p>;
                      })()}
                    </div>
                  </article>
                ))}
              </div>
              {slug === typesTest.slug && (
                <p className="note spaced">Myers-Briggs and MBTI are trademarks of their owners. WhatMyPersonality is not connected with them, and this is not their test.</p>
              )}
            </div>
          </section>
        </QuizGuide>
      </ScaleTest>
    </>
  );
}
