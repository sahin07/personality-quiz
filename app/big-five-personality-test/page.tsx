import ScaleTest from "@/components/ScaleTest";
import Character from "@/components/Character";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuizGuide from "@/components/QuizGuide";
import { bigFive } from "@/lib/big-five";
import { categoryOf, quizPages } from "@/lib/content";
import { pageMeta, pageSchema } from "@/lib/meta";
import { fullScaleItems } from "@/lib/full";

const page = quizPages[bigFive.slug];
const path = `/${bigFive.slug}/`;

const info = { title: page.title, description: page.description, path, image: `/cards/${bigFive.slug}.png`, exactTitle: true };

export const metadata = pageMeta(info);

const EXAMPLES = [
  [80, 30, 85, 75, 70],
  [45, 85, 25, 50, 80],
  [20, 60, 50, 80, 45],
  [70, 55, 30, 45, 20],
  [50, 20, 90, 30, 60],
  [25, 90, 70, 70, 30],
];

export default function BigFivePage() {
  const parent = categoryOf(bigFive.slug);
  const extra = fullScaleItems(bigFive.slug);
  const fullCount = bigFive.items.length + (extra?.length ?? 0);
  return (
    <>
    <JsonLd data={pageSchema("WebPage", info)} />
    <ScaleTest test={bigFive} fullItems={extra}>
      <Breadcrumbs trail={[{ name: parent.heading, path: `/${parent.slug}/` }, { name: bigFive.title, path }]} />
      <section className="wrap split intro">
        <div className="faces">
          {EXAMPLES.map((scores) => <div key={scores.join()} className="face"><Character scores={scores} label={false} /></div>)}
        </div>
        <div className="stack">
          <h1>{page.h1}</h1>
          <p className="lead">{bigFive.intro}</p>
          {extra ? (
            <div className="modes">
              <button type="button" className="button button-big" data-start>Quick test: {bigFive.items.length} statements</button>
              <button type="button" className="button button-big button-black" data-start="full">Full test: {fullCount} statements</button>
              <p className="note">Quick takes about {Math.max(2, Math.round(bigFive.items.length / 7))} minutes. Full takes about {Math.round(fullCount / 7)} minutes and measures each trait more precisely.</p>
            </div>
          ) : (
            <button type="button" className="button button-big" data-start>Start the test</button>
          )}
          <p className="note">{bigFive.note}</p>
        </div>
      </section>
      <QuizGuide slug={bigFive.slug}>
      <section className="band-top">
        <div className="wrap section">
          <h2>What are the Big Five personality traits?</h2>
          <p className="lead">
            The Big Five is one of the most widely used models in personality research. Instead of putting you in a box, it gives you a score on five separate traits.
          </p>
          <dl className="type-list">
            {bigFive.traits.map((trait) => (
              <div key={trait.id}>
                <dt>{trait.name}</dt>
                <dd>{trait.about} It runs from {trait.low.toLowerCase()} to {trait.high.toLowerCase()}.</dd>
              </div>
            ))}
            <div>
              <dt>Where the statements come from</dt>
              <dd>
                They are the 50 Big Five markers from the <a href="https://ipip.ori.org/">International Personality Item Pool</a>, a public-domain collection made for personality research.
              </dd>
            </div>
          </dl>
          <p className="note">
            Describe yourself as you are now, not as you wish to be. There are no right answers. This test is for self-reflection and is not a medical or psychological diagnosis.
          </p>
        </div>
      </section>
      </QuizGuide>
    </ScaleTest>
    </>
  );
}
