"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { describe } from "@/lib/big-five";
import { isValidQuest, levelsFor, quest, rememberedText, scoreQuest, type Pick } from "@/lib/quest";
import { submitAnswers } from "@/lib/submit";
import { useLook } from "@/lib/use-look";
import Art from "./Art";
import Character from "./Character";
import ProgressRunner from "./ProgressRunner";
import Runner from "./Runner";
import { ChoiceStep, PlanStep, RankStep, ShareStep } from "./QuestStep";

const SAVE = "quest-progress";
const SAVE_ADVANCED = "quest-advanced-progress";
/** Set after the first finished Quest. It unlocks advanced mode. */
const UNLOCKED = "quest-advanced-unlocked";
type View = "map" | "intro" | "play" | "outro" | "ending";
type Friend = { id: string; title: string };
type Saved = { picks: Pick[][]; friend: Friend | null };

function load(advanced = false): Saved {
  try {
    const saved = JSON.parse(localStorage.getItem(advanced ? SAVE_ADVANCED : SAVE) ?? "{}");
    return { picks: isValidQuest(saved.picks, advanced) ? saved.picks : [], friend: saved.friend ?? null };
  } catch {
    return { picks: [], friend: null };
  }
}

function store(data: Saved, advanced = false) {
  try {
    localStorage.setItem(advanced ? SAVE_ADVANCED : SAVE, JSON.stringify(data));
  } catch {
    // Private browsing can block storage. The game still works, but won't be remembered.
  }
}

function readUnlocked() {
  try {
    return localStorage.getItem(UNLOCKED) === "1";
  } catch {
    return false;
  }
}

export default function Quest({ friend: invitedBy, startAdvanced = false }: { friend: Friend | null; startAdvanced?: boolean }) {
  const router = useRouter();
  /** Finished levels. */
  const [picks, setPicks] = useState<Pick[][]>([]);
  /** Picks so far in the level being played. */
  const [current, setCurrent] = useState<Pick[]>([]);
  const [level, setLevel] = useState(0);
  const [view, setView] = useState<View>("map");
  const [friend, setFriend] = useState(invitedBy);
  const [timer, setTimer] = useState(true);
  const [failed, setFailed] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const look = useLook();

  useEffect(() => {
    // Finishing the normal Quest once unlocks advanced mode, including for people who finished before it existed.
    const open = readUnlocked() || load().picks.length >= levelsFor(false).length;
    const hard = open && startAdvanced;
    const saved = load(hard);
    setUnlocked(open);
    setAdvanced(hard);
    setPicks(saved.picks);
    setFriend(invitedBy ?? saved.friend);
    if (invitedBy) store({ ...saved, friend: invitedBy }, hard);
  }, [invitedBy, startAdvanced]);

  const levels = levelsFor(advanced);

  function switchMode(hard: boolean) {
    const saved = load(hard);
    setAdvanced(hard);
    setPicks(saved.picks);
    setCurrent([]);
    setLevel(0);
  }

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [view, current.length]);

  const finished = picks.length >= levels.length;
  const next = Math.min(picks.length, levels.length - 1);
  // While replaying or playing a level, count the levels before it and the picks made in it.
  const before = picks.slice(0, level);
  const scores = scoreQuest(view === "map" || view === "outro" || view === "ending" ? picks : before, advanced);

  function go(to: View) {
    moved.current = true;
    setView(to);
  }

  function open(index: number) {
    setLevel(index);
    setCurrent([]);
    go("intro");
  }

  function pick(value: Pick) {
    const all = [...current, value];
    setCurrent(all);
    if (all.length < levels[level].steps.length) return;
    const updated = picks.map((p, i) => (i === level ? all : p));
    if (level === picks.length) updated.push(all);
    setPicks(updated);
    store({ picks: updated, friend }, advanced);
    go("outro");
  }

  async function finish() {
    go("ending");
    setFailed(false);
    try {
      const id = await submitAnswers(quest.slug, picks, advanced ? { advanced: true } : {});
      try {
        localStorage.setItem(UNLOCKED, "1");
      } catch {
        // No storage: advanced mode stays locked on this device.
      }
      router.push(`/result/${id}${friend ? `?with=${friend.id}` : ""}`);
    } catch {
      setFailed(true);
    }
  }

  function startOver() {
    setPicks([]);
    store({ picks: [], friend }, advanced);
  }

  if (view === "ending") {
    return (
      <div className="wrap waiting">
        {!failed && <div className="dance"><Runner quiz={quest.slug} /></div>}
        <h1 ref={heading} tabIndex={-1}>{failed ? "Your ending didn’t save" : "Writing your ending…"}</h1>
        {failed && (
          <>
            <p>Check your connection and try again. Your journey is still here.</p>
            <button type="button" className="button" onClick={finish}>Try again</button>
          </>
        )}
      </div>
    );
  }

  if (view === "map") {
    return (
      <div className="wrap section quest-map">
        {friend && <p className="frame friend-note"><strong>A friend is waiting.</strong> They finished as {friend.title}. Reach the end to see how well you match.</p>}
        <div className="split">
          <div className="frame portrait">
            <Character scores={scores} look={look} />
            <p>{picks.length ? describe(scores) : "Your story starts here"}</p>
          </div>
          <div className="stack quest-menu">
            <h1 ref={heading} tabIndex={-1}>{quest.title}{advanced && <span className="mode-tag">Advanced</span>}</h1>
            <p className="lead">
              {advanced
                ? "Harder choices in every world, a secret eighth world and a two-part ending built from your two strongest traits."
                : "Seven worlds, one story. Every choice shapes your character and leads to one of 11 endings."}
            </p>
            {unlocked ? (
              <div className="mode-switch" role="group" aria-label="Game mode">
                <button type="button" aria-pressed={!advanced} onClick={() => switchMode(false)}>Normal</button>
                <button type="button" aria-pressed={advanced} onClick={() => switchMode(true)}>Advanced</button>
              </div>
            ) : (
              <p className="note">Finish the Quest once to unlock <strong>advanced mode</strong>: harder choices, a secret eighth world and a two-part ending.</p>
            )}
            <p><strong>{picks.length} of {levels.length} worlds finished.</strong></p>
            {finished ? (
              <button type="button" className="button button-big" onClick={finish}>See my ending</button>
            ) : (
              <button type="button" className="button button-big" onClick={() => open(next)}>
                {picks.length ? "Continue to" : "Start"} Level {next + 1}: {levels[next].name}
              </button>
            )}
            <label className="check">
              <input type="checkbox" checked={timer} onChange={(e) => setTimer(e.target.checked)} />
              Use the timer on Storm Mountain
            </label>
            {picks.length > 0 && <button type="button" className="text-button" onClick={startOver}>Start over</button>}
          </div>
        </div>
        <ol className="worlds">
          {levels.map((l, i) => (
            <li key={l.id}>
              <button type="button" className="world" disabled={i > picks.length} aria-pressed={i < picks.length} onClick={() => open(i)}>
                <Art src={l.image} />
                <span className="world-number">{i + 1}</span>
                <span className="world-name">{l.name}</span>
                <small>{i < picks.length ? "Done. Replay" : i === picks.length ? "Play" : "Locked"}</small>
              </button>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  const world = levels[level];
  if (view === "intro" || view === "outro") {
    const intro = view === "intro";
    return (
      <div className="wrap player">
        <div className="split">
          <div className={intro ? "frame scene" : "frame portrait"}>
            {intro ? <Art src={world.image} /> : <><Character scores={scores} look={look} /><p>{describe(scores)}</p></>}
          </div>
          <div className="stack quest-menu">
            <p className="red"><strong>Level {level + 1}{advanced ? " · Advanced" : ""}</strong></p>
            <h1 ref={heading} tabIndex={-1}>{intro ? world.name : `${world.name}: done`}</h1>
            <p className="lead">{intro ? world.intro : world.outro}</p>
            {intro ? (
              <button type="button" className="button button-big" onClick={() => go("play")}>Go</button>
            ) : level + 1 < levels.length ? (
              <button type="button" className="button button-big" onClick={() => open(level + 1)}>Travel to {levels[level + 1].name}</button>
            ) : (
              <button type="button" className="button button-big" onClick={finish}>See my ending</button>
            )}
            <button type="button" className="text-button" onClick={() => go("map")}>Back to the map</button>
          </div>
        </div>
      </div>
    );
  }

  if (current.length >= world.steps.length) return null;
  const step = world.steps[current.length];
  return (
    <div className="wrap player">
      <ProgressRunner quiz={quest.slug} value={current.length + 1} max={world.steps.length} />
      <div className="split">
        <div className="question dots statement">
          <div className="sketch">
            <Art src={world.image} />
            <p>{world.name}</p>
          </div>
          <div className="scene-text">
            {step.kind === "choice" && step.memory && <p>{rememberedText(step.memory, scoreQuest(before, advanced))}</p>}
            <h1 ref={heading} tabIndex={-1}>{step.text}</h1>
          </div>
        </div>
        <div key={current.length} className="stack">
          {step.kind === "choice" && <ChoiceStep step={step} seconds={timer ? world.seconds : undefined} onDone={pick} />}
          {step.kind === "plan" && <PlanStep step={step} onDone={pick} />}
          {step.kind === "share" && <ShareStep step={step} onDone={pick} />}
          {step.kind === "rank" && <RankStep step={step} onDone={pick} />}
          <button type="button" className="text-button" onClick={() => (current.length ? setCurrent(current.slice(0, -1)) : go("map"))}>Back</button>
        </div>
      </div>
    </div>
  );
}
