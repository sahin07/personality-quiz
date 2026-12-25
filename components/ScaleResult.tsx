import Link from "next/link";
import { siteUrl } from "@/lib/content";
import { BALANCED_GAP, characterScores, cognitiveStack, cognitiveTest, getPersonalityType, getScaleTest, scaleBars, scaleOutcome, typesTest } from "@/lib/scale";
import { guides } from "@/lib/content";
import { resultGuideLink } from "@/lib/result-links";
import { typeGuideSlug } from "@/lib/type-guides";
import type { Look } from "@/lib/look";
import Character from "./Character";
import PlayNext from "./PlayNext";
import ScaleBars from "./ScaleBars";
import ShareButtons from "./ShareButtons";
import { suggestFor } from "@/lib/suggest";

/** The result of a scale test with named results, such as the 16 personality types test. */
export default function ScaleResult({ id, quiz, scores, look, full }: { id: string; quiz: string; scores: number[]; look?: Look | null; full?: boolean }) {
  const test = getScaleTest(quiz)!;
  const outcome = scaleOutcome(quiz, scores);
  const { type, intro, short, wing } = outcome;
  const score = "score" in outcome ? outcome.score : undefined;
  const bars = scaleBars(quiz, scores);
  const more = resultGuideLink(quiz, type.key);
  const stack = quiz === cognitiveTest.slug ? cognitiveStack(scores) : undefined;
  const stackGuide = stack && guides.find((g) => g.slug === typeGuideSlug(stack.code));

  return (
    <>
      <section className="wrap split result">
        <div className="frame result-card">
          <div className="portrait"><Character scores={characterScores(quiz, scores)} look={look} label={false} /></div>
          <div className="result-name">
            <strong>{intro}</strong>
            <h1 className="long">{type.name}</h1>
          </div>
        </div>
        <div className="stack">
          <p className="lead"><strong>{type.tagline}.</strong> {type.text}</p>
          {more && <p><Link className="button" href={more.href}>{more.text}</Link></p>}
          <dl className="facts">
            {score && <div><dt>Your {score.name}</dt><dd><strong>{score.value} out of 100</strong>, the average of your {test.traits.length} skill scores.</dd></div>}
            {stack && (
              <div>
                <dt>Your function stack</dt>
                <dd>
                  <strong>{stack.leadName}</strong> first, then <strong>{stack.partnerName}</strong>. In type theory, that order belongs to <strong>{stack.code}</strong>, {getPersonalityType(stack.code).name}.{" "}
                  {stackGuide ? <Link href={`/guides/${stackGuide.slug}/`}>Read what {stack.code} means</Link> : <Link href={`/${typesTest.slug}/`}>Compare with the 16 personality types test</Link>}.
                </dd>
              </div>
            )}
            {wing && <div><dt>Your wing</dt><dd>You also have a touch of {wing.name}. {wing.tagline}.</dd></div>}
            {type.wants && <div><dt>What drives you</dt><dd>{type.wants}</dd></div>}
            <div><dt>Every day</dt><dd>{type.daily}</dd></div>
            <div><dt>Strength</dt><dd>{type.power}</dd></div>
            <div><dt>{test.outcome === "grid" ? "Each score over 60 counts as high and under 40 as low. Anything in between is neutral. It is just for fun: real people are much more complicated than one box on a chart. " : test.outcome === "quadrant" ? "A gentle tip" : "Watch out"}</dt><dd>{type.watch}</dd></div>
          </dl>
          <h2>Your scores{full && <> <span className="full-badge">Full test</span></>}</h2>
          <ScaleBars traits={test.traits} scores={scores} word={(i) => bars[i].word} />
          <ShareButtons
            text={`My ${test.title} result: ${short}. Take the free test:`}
            url={`${siteUrl}/result/${id}/`}
            card={`/card/${id}/`}
            fileName={`${test.slug}-card.png`}
          />
          <p className="note">
            {quiz === typesTest.slug ? "Scores near 50% mean you are close to the middle, so the other letter may fit you too. " : test.outcome === "quadrant" ? `Each score at ${test.cutoff} or more counts as high. Attachment styles are not fixed: they can change with new relationships, time and support. If worries about relationships affect your daily life, talking to a counsellor can really help. ` : test.outcome === "strongest" ? `Your result is your highest score. When all your scores are within ${BALANCED_GAP} points of each other, you get the balanced result. ` : "Your other scores are often worth reading too. "}
            This is for self-reflection, not a diagnosis.
          </p>
          {!look && <p className="note"><Link href="/my-character">Make your own character</Link>, and your next results will look like you.</p>}
          <Link className="text-button" href={`/${test.slug}`}>Take the test again</Link>
        </div>
      </section>
      <section className="wrap next">
        <h2>Play next</h2>
        <PlayNext list={suggestFor(quiz)} />
      </section>
    </>
  );
}
