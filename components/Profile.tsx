"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { addPlayed, clearPlayed, idsFrom, latestPerQuiz, removePlayed, useHistory } from "@/lib/history";
import { decodeLook, encodeLook } from "@/lib/look";
import { rankFor, type Catalog } from "@/lib/rank";
import { shareLink, useSummaries } from "@/lib/use-summaries";
import { storeLook, useLook } from "@/lib/use-look";
import Character from "./Character";
import PlayNext from "./PlayNext";
import ResultFace from "./ResultFace";

const NEUTRAL = [62, 60, 62, 64, 62];
const date = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** The visitor's own page: their character, every result on this device, suggestions and links. */
export default function Profile({ catalog }: { catalog: Catalog }) {
  const history = useHistory();
  const look = useLook();
  const [incoming, setIncoming] = useState<{ ids: string[]; look: string | null } | null>(null);
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [clearing, setClearing] = useState(false);

  // A save link from another device: ?r=id-id-id&c=look
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const ids = idsFrom(params.get("r"));
    if (ids.length) setIncoming({ ids, look: params.get("c") });
  }, []);

  const ids = useMemo(() => history?.map((p) => p.id) ?? null, [history]);
  const loaded = useSummaries(ids);
  const byId = new Map(loaded?.results.map((r) => [r.id, r]));
  const latest = history ? latestPerQuiz(history).filter((p) => byId.has(p.id)) : [];
  const latestIds = new Set(latest.map((p) => p.id));
  const older = history ? [...history].reverse().filter((p) => !latestIds.has(p.id) && byId.has(p.id)) : [];
  const total = catalog.all.length;
  const played = new Set(latest.map((p) => p.quiz)).size;

  const known = new Set(ids);
  const newIncoming = incoming?.ids.filter((id) => !known.has(id)) ?? [];
  const incomingLook = decodeLook(incoming?.look);
  const toImport = useSummaries(incoming && newIncoming.length ? newIncoming : null);

  function importLink() {
    if (!toImport) return;
    addPlayed(...toImport.results.map((r) => ({ id: r.id, quiz: r.quiz, at: r.createdAt })));
    if (incomingLook && !look) storeLook(incomingLook);
    setIncoming(null);
    history_replace();
    setStatus(`Added ${toImport.results.length} result${toImport.results.length === 1 ? "" : "s"} to this device.`);
  }

  function history_replace() {
    window.history.replaceState(null, "", location.pathname);
  }

  async function copyCompare() {
    const params = new URLSearchParams({ r: latest.map((p) => p.id).join("-") });
    if (name.trim()) params.set("n", name.trim().slice(0, 24));
    setStatus(await shareLink(`${location.origin}/compare/?${params}`, "Compare our personalities", true));
  }

  async function copySave() {
    const params = new URLSearchParams({ r: (history ?? []).map((p) => p.id).join("-") });
    if (look) params.set("c", encodeLook(look));
    setStatus(await shareLink(`${location.origin}/my-profile/?${params}`, "My WhatMyPersonality profile", false));
  }

  const suggestions = rankFor(latest.map((p) => p.quiz), catalog, 4);
  const glance = latest.map((p) => byId.get(p.id)!).filter(Boolean);

  return (
    <>
      {incoming && newIncoming.length > 0 && (
        <div className="frame shared-look profile-import">
          <p><strong>This link has {newIncoming.length} saved result{newIncoming.length === 1 ? "" : "s"}{incomingLook ? " and a character" : ""}.</strong> Add {newIncoming.length === 1 ? "it" : "them"} to this device?</p>
          <div className="row">
            <button type="button" className="button" disabled={!toImport || !toImport.results.length} onClick={importLink}>{toImport ? (toImport.results.length ? "Add to my profile" : "These results were not found") : "Loading…"}</button>
            <button type="button" className="text-button" onClick={() => { setIncoming(null); history_replace(); }}>No thanks</button>
          </div>
        </div>
      )}

      <div className="split profile-top">
        <div className="frame profile-face">
          <div className="portrait"><Character scores={NEUTRAL} look={look} label={false} /></div>
          <p>{look ? <Link href="/my-character">Change my character</Link> : <Link href="/my-character">Make my character</Link>}</p>
        </div>
        <div className="stack">
          <h1 className="page-title">My profile</h1>
          <p className="lead">All your quiz results in one place. Everything is saved on this device, so you don’t need an account.</p>
          {history !== null && (
            <div className="profile-count">
              <strong>{played} of {total} quizzes played</strong>
              <span className="mix-bar" aria-hidden="true"><span style={{ width: `${(played / total) * 100}%` }} /></span>
            </div>
          )}
          {glance.length > 0 && (
            <div>
              <h2 className="small-title">You at a glance</h2>
              <ul className="glance">
                {glance.map((r) => <li key={r.id}><small>{r.quizTitle}</small>{r.badge}</li>)}
              </ul>
            </div>
          )}
          {status && <p className="status" role="status">{status}</p>}
        </div>
      </div>

      {history !== null && history.length === 0 && (
        <div className="profile-empty">
          <h2>No results yet</h2>
          <p className="lead">Results you finish on this device will appear here. Start with one of these.</p>
        </div>
      )}

      {history !== null && history.length > 0 && !loaded && <p className="lead">Loading your results…</p>}
      {loaded?.failed && <p className="lead">Your results could not be loaded. Check your connection and try again.</p>}

      {latest.length > 0 && (
        <section className="profile-block">
          <h2>Your results</h2>
          <ul className="profile-results">
            {latest.map((p) => {
              const r = byId.get(p.id)!;
              return (
                <li key={p.id} className="frame">
                  <Link href={`/result/${p.id}`} className="profile-art">{<ResultFace result={r} />}</Link>
                  <div>
                    <small>{r.quizTitle}</small>
                    <Link href={`/result/${p.id}`}><strong>{r.name}</strong></Link>
                    <p>{r.tagline}</p>
                    <p className="row">
                      <span className="date">{date(r.createdAt)}</span>
                      <Link className="text-button" href={`/${r.quiz}`}>Play again</Link>
                      <button type="button" className="text-button" onClick={() => removePlayed(p.id)} aria-label={`Remove ${r.name} from my profile`}>Remove</button>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {older.length > 0 && (
        <section className="profile-block">
          <h2>Earlier results</h2>
          <ul className="earlier">
            {older.map((p) => {
              const r = byId.get(p.id)!;
              return <li key={p.id}><Link href={`/result/${p.id}`}><strong>{r.name}</strong> <span>{r.quizTitle}, {date(r.createdAt)}</span></Link></li>;
            })}
          </ul>
        </section>
      )}

      {history !== null && (
        <section className="profile-block">
          <h2>{latest.length ? "Play next for you" : "Start here"}</h2>
          <PlayNext list={suggestions} count={4} />
        </section>
      )}

      {latest.length > 0 && (
        <section className="profile-block split">
          <div className="frame profile-box red-box">
            <h2>Compare with a friend</h2>
            <p>Send your link to a friend. They see how well you match on every quiz you both took, and can send their link back.</p>
            <label className="field">
              <span>Your name (optional)</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} placeholder="So your friend knows it’s you" />
            </label>
            <button type="button" className="button button-black" onClick={copyCompare}>Send my compare link</button>
          </div>
          <div className="frame profile-box">
            <h2>Keep your profile</h2>
            <p>Your profile lives in this browser. To open it on another phone or computer, copy your save link and open it there.</p>
            <button type="button" className="button button-outline" onClick={copySave}>Copy my save link</button>
            {!clearing
              ? <button type="button" className="text-button" onClick={() => setClearing(true)}>Clear my profile</button>
              : (
                <p className="row">
                  <span>Remove every result from this device? Your shared links will still work.</span>
                  <button type="button" className="text-button red" onClick={() => { clearPlayed(); setClearing(false); setStatus("Your profile is clear."); }}>Yes, clear it</button>
                  <button type="button" className="text-button" onClick={() => setClearing(false)}>Cancel</button>
                </p>
              )}
          </div>
        </section>
      )}
    </>
  );
}
