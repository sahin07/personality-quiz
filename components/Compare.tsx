"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { idsFrom, latestPerQuiz, useHistory } from "@/lib/history";
import { decodeLook } from "@/lib/look";
import { matchOf } from "@/lib/match";
import type { Summary } from "@/lib/summary";
import { shareLink, useSummaries } from "@/lib/use-summaries";
import { useLook } from "@/lib/use-look";
import Character from "./Character";
import PlayNext from "./PlayNext";

const NEUTRAL = [62, 60, 62, 64, 62];

function verdict(match: number) {
  if (match >= 85) return ["Almost twins", "You think and act in very similar ways. Expect to finish each other’s sentences."];
  if (match >= 70) return ["Great match", "You agree on most things, and your small differences keep it interesting."];
  if (match >= 55) return ["Good balance", "You share the big things and bring different strengths to the rest."];
  if (match >= 40) return ["Different, in a good way", "You see the world differently, so together you notice more."];
  return ["Total opposites", "You are very different. That can be the most fun friendship of all."];
}

/** Compares a friend's results, from the link, with the visitor's own results on this device. */
export default function Compare() {
  const [link, setLink] = useState<{ ids: string[]; name: string } | null>(null);
  const [status, setStatus] = useState("");
  const [myName, setMyName] = useState("");
  const history = useHistory();
  const look = useLook();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setLink({ ids: idsFrom(params.get("r")), name: (params.get("n") ?? "").trim().slice(0, 24) });
  }, []);

  const friendData = useSummaries(link ? link.ids : null);
  const mine = useMemo(() => (history ? latestPerQuiz(history).map((p) => p.id) : null), [history]);
  const myData = useSummaries(mine);

  if (!link || !friendData || !history || !myData) return <p className="lead">Loading…</p>;

  const friendName = link.name || "Your friend";
  const friend = friendData.results;
  if (!friend.length) {
    return (
      <div className="stack">
        <h1 className="page-title">Compare with a friend</h1>
        <p className="lead">This compare link is empty or broken. Ask your friend to send it again from their profile.</p>
        <p><Link className="button" href="/my-profile">Go to my profile</Link></p>
      </div>
    );
  }

  const myIds = new Set(history.map((p) => p.id));
  const own = friend.every((r) => myIds.has(r.id));
  const myByQuiz = new Map(myData.results.map((r) => [r.quiz, r]));
  const friendByQuiz = new Map<string, Summary>();
  for (const r of [...friend].sort((a, b) => b.createdAt.localeCompare(a.createdAt))) if (!friendByQuiz.has(r.quiz)) friendByQuiz.set(r.quiz, r);
  const both = [...friendByQuiz.values()].filter((r) => myByQuiz.has(r.quiz)).map((theirs) => {
    const me = myByQuiz.get(theirs.quiz)!;
    return { quiz: theirs.quiz, title: theirs.quizTitle, theirs, me, match: matchOf(me, theirs) };
  });
  const missing = [...friendByQuiz.values()].filter((r) => !myByQuiz.has(r.quiz));
  const overall = both.length ? Math.round(both.reduce((s, b) => s + b.match, 0) / both.length) : null;
  const [title, text] = overall === null ? ["", ""] : verdict(overall);
  const friendLook = decodeLook(friend.find((r) => r.look)?.look);

  async function sendBack() {
    const params = new URLSearchParams({ r: myData!.results.map((r) => r.id).join("-") });
    if (myName.trim()) params.set("n", myName.trim().slice(0, 24));
    setStatus(await shareLink(`${location.origin}/compare/?${params}`, "Compare our personalities", true));
  }

  return (
    <>
      <h1 className="page-title">{own ? "This is your compare link" : `You and ${friendName}`}</h1>
      {own && <p className="lead">These results are yours. Send this link to a friend, and they will see how well you match.</p>}

      <div className="compare-top">
        <figure className="frame"><div className="portrait"><Character scores={NEUTRAL} look={look} label={false} /></div><figcaption>You</figcaption></figure>
        <div className="compare-score">
          {overall !== null && !own ? (
            <>
              <strong>{overall}%</strong>
              <span>match</span>
              <h2>{title}</h2>
              <p>{text}</p>
              <small>Based on {both.length} quiz{both.length === 1 ? "" : "zes"} you both took.</small>
            </>
          ) : !own ? (
            <>
              <h2>No quizzes in common yet</h2>
              <p>Take one of {friendName === "Your friend" ? "your friend’s" : `${friendName}’s`} quizzes below to see how well you match.</p>
            </>
          ) : null}
        </div>
        <figure className="frame"><div className="portrait"><Character scores={NEUTRAL} look={friendLook} label={false} /></div><figcaption>{own ? "Also you" : friendName}</figcaption></figure>
      </div>

      {both.length > 0 && !own && (
        <section className="profile-block">
          <h2>Quiz by quiz</h2>
          <ul className="compare-rows">
            {both.map((b) => (
              <li key={b.quiz} className="frame">
                <small>{b.title}</small>
                <div className="compare-pair">
                  <span><em>You</em><Link href={`/result/${b.me.id}`}>{b.me.name}</Link></span>
                  <span><em>{friendName}</em><Link href={`/result/${b.theirs.id}`}>{b.theirs.name}</Link></span>
                </div>
                <div className="mix">
                  <span>{b.me.name === b.theirs.name ? "Same result!" : "Match"}</span>
                  <span className="mix-bar"><span style={{ width: `${b.match}%` }} /></span>
                  <strong>{b.match}%</strong>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {missing.length > 0 && !own && (
        <section className="profile-block">
          <h2>{both.length ? "Compare on more quizzes" : "Take one to compare"}</h2>
          <p className="lead">{friendName} took {missing.length === 1 ? "this quiz" : "these quizzes"}. Take {missing.length === 1 ? "it" : "one"}, then open this link again.</p>
          <PlayNext list={missing.map((r) => ({ quiz: r.quiz, title: r.quizTitle, why: `${friendName} got ${r.name}` }))} count={missing.length} />
        </section>
      )}

      {!own && myData.results.length > 0 && (
        <section className="profile-block">
          <div className="frame profile-box red-box">
            <h2>Send your link back</h2>
            <p>Let {friendName === "Your friend" ? "your friend" : friendName} see the match from their side too.</p>
            <label className="field">
              <span>Your name (optional)</span>
              <input value={myName} onChange={(e) => setMyName(e.target.value)} maxLength={24} placeholder="So they know it’s you" />
            </label>
            <button type="button" className="button button-black" onClick={sendBack}>Send my compare link</button>
            {status && <p className="status" role="status">{status}</p>}
          </div>
        </section>
      )}
    </>
  );
}
