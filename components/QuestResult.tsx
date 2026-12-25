import Link from "next/link";
import { bigFive, type TraitScores } from "@/lib/big-five";
import { siteUrl } from "@/lib/content";
import { getEnding, matchPercent } from "@/lib/quest";
import type { Look } from "@/lib/look";
import Character from "./Character";
import PlayNext from "./PlayNext";
import ShareButtons from "./ShareButtons";
import TraitBars from "./TraitBars";
import { suggestFor } from "@/lib/suggest";

type Props = { id: string; scores: TraitScores; ending?: string; second?: string; advanced?: boolean; look?: Look | null; friend?: { scores: TraitScores; ending?: string; look?: Look | null } };

function matchText(percent: number) {
  if (percent >= 80) return "Two of a kind. You’d make the same choices in most of the seven worlds.";
  if (percent >= 60) return "A good balance. You agree on the big things and surprise each other on the rest.";
  return "Opposites. Between the two of you, there’s nothing you couldn’t handle.";
}

export default function QuestResult({ id, scores, ending: endingId, second: secondId, advanced = false, look, friend }: Props) {
  const ending = getEnding(endingId);
  const second = secondId ? getEnding(secondId) : undefined;
  const fullTitle = second ? `${ending.title}, with a touch of ${second.title}` : ending.title;
  const match = friend && matchPercent(scores, friend.scores);

  return (
    <>
      <section className="wrap split result">
        <div className="frame result-card">
          <div className="portrait"><Character scores={scores} look={look} /></div>
          <div className="result-name">
            <strong>{advanced ? "Your advanced ending" : "Your ending"}</strong>
            <h1 className="long">{ending.title}</h1>
            {second && <p className="second-part">with a touch of {second.title}</p>}
          </div>
        </div>
        <div className="stack">
          <p className="lead">{ending.text}</p>
          {second && <p><strong>Your second side: {second.title}.</strong> {second.text}</p>}
          {!advanced && (
            <p className="frame friend-note"><strong>Advanced mode is unlocked.</strong> Play harder choices, find the secret eighth world and get a two-part ending. <Link href="/quest/?mode=advanced">Play advanced mode</Link></p>
          )}
          {friend && match !== undefined && (
            <div className="frame match">
              <div className="match-faces"><Character scores={scores} look={look} label={false} /><Character scores={friend.scores} look={friend.look} label={false} /></div>
              <h2>{match}% match</h2>
              <p>You are {ending.title}. Your friend is {getEnding(friend.ending).title}. {matchText(match)}</p>
            </div>
          )}
          <h2>Your trait map</h2>
          <TraitBars scores={scores} text={false} />
          <ShareButtons
            label="Challenge a friend"
            text={`I finished Personality Quest${advanced ? " in advanced mode" : ""} as ${fullTitle}. Play it and see how well we match:`}
            url={`${siteUrl}/quest/?friend=${id}`}
            card={`/card/${id}/`}
            fileName="personality-quest-card.png"
          />
          <p className="note">
            This trait map comes from a game, so enjoy it as a story. For a more careful score, take the <Link href={`/${bigFive.slug}`}>free Big Five test</Link>.
          </p>
          <Link className="text-button" href="/quest">Back to the map</Link>
        </div>
      </section>
      <section className="wrap next">
        <h2>Play next</h2>
        <PlayNext list={suggestFor("quest")} />
      </section>
    </>
  );
}
