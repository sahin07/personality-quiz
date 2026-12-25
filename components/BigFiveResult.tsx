import Link from "next/link";
import { bigFive, describe, type TraitScores } from "@/lib/big-five";
import { siteUrl } from "@/lib/content";
import type { Look } from "@/lib/look";
import Character from "./Character";
import PlayNext from "./PlayNext";
import ShareButtons from "./ShareButtons";
import TraitBars from "./TraitBars";
import { suggestFor } from "@/lib/suggest";

export default function BigFiveResult({ id, scores, look, full }: { id: string; scores: TraitScores; look?: Look | null; full?: boolean }) {
  const headline = describe(scores);

  return (
    <>
      <section className="wrap split result">
        <div className="frame result-card">
          <div className="portrait"><Character scores={scores} look={look} /></div>
          <div className="result-name">
            <strong>You are</strong>
            <h1 className="long">{headline}</h1>
          </div>
        </div>
        <div className="stack">
          <h2>Your five traits{full && <> <span className="full-badge">Full test</span></>}</h2>
          <TraitBars scores={scores} />
          <ShareButtons
            text={`My Big Five result: ${headline.toLowerCase()}. Take the free test:`}
            url={`${siteUrl}/result/${id}/`}
            card={`/card/${id}/`}
            fileName="big-five-card.png"
          />
          <p className="note">
            Scores run from 0 to 100 on each trait’s own scale. They don’t compare you with other people, and no score is good or bad. This is for self-reflection, not a diagnosis.
          </p>
          {!look && <p className="note"><Link href="/my-character">Make your own character</Link>, and your next results will look like you.</p>}
          <Link className="text-button" href={`/${bigFive.slug}`}>Take the test</Link>
        </div>
      </section>
      <section className="wrap next">
        <h2>Play next</h2>
        <PlayNext list={suggestFor(bigFive.slug)} />
      </section>
    </>
  );
}
