"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { characterScores, scoreScale, type ScaleTest as Test } from "@/lib/scale";
import { submitAnswers } from "@/lib/submit";
import { useLook } from "@/lib/use-look";
import { useReaction } from "@/lib/use-reaction";
import Character from "./Character";
import ProgressRunner from "./ProgressRunner";
import Runner from "./Runner";

function readDraft(key: string, total: number, points: number): number[] {
  try {
    const draft = JSON.parse(localStorage.getItem(key) ?? "[]");
    const valid = Array.isArray(draft) && draft.length < total && draft.every((a) => Number.isInteger(a) && a >= 1 && a <= points);
    return valid ? draft : [];
  } catch {
    return [];
  }
}

function saveDraft(key: string, answers: number[]) {
  try {
    if (answers.length) localStorage.setItem(key, JSON.stringify(answers));
    else localStorage.removeItem(key);
  } catch {
    // Private browsing can block storage. The test still works without a draft.
  }
}

type Statement = Test["items"][number];

/**
 * A test where each statement is rated on a scale. Unfinished answers are kept on the device.
 * With `fullItems`, players can choose the full version: the quick statements followed by the extra ones.
 */
export default function ScaleTest({ test: quick, fullItems, children }: { test: Test; fullItems?: Statement[]; children: React.ReactNode }) {
  const router = useRouter();
  const [full, setFull] = useState(false);
  const test = useMemo(() => (full && fullItems ? { ...quick, items: [...quick.items, ...fullItems] } : quick), [full, fullItems, quick]);
  const quickKey = `${quick.slug}-draft`;
  const fullKey = `${quick.slug}-full-draft`;
  const fullTotal = quick.items.length + (fullItems?.length ?? 0);
  const key = full ? fullKey : quickKey;
  const total = test.items.length;
  const [started, setStarted] = useState(false);
  const [draft, setDraft] = useState<number[]>([]);
  const [fullDraft, setFullDraft] = useState<number[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [failed, setFailed] = useState(false);
  const { picked, react } = useReaction(260);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastPick = useRef(0);
  const look = useLook();

  useEffect(() => {
    setDraft(readDraft(quickKey, quick.items.length, quick.scale.length));
    if (fullItems) setFullDraft(readDraft(fullKey, fullTotal, quick.scale.length));
  }, [quickKey, fullKey, fullTotal, fullItems, quick.items.length, quick.scale.length]);
  useEffect(() => {
    if (!started) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [started, answers.length]);

  function start(from: number[], isFull: boolean) {
    setFull(isFull);
    setAnswers(from);
    saveDraft(isFull ? fullKey : quickKey, from);
    setStarted(true);
  }

  async function finish(all: number[]) {
    setFailed(false);
    try {
      const id = await submitAnswers(test.slug, all);
      saveDraft(key, []);
      router.push(`/result/${id}`);
    } catch {
      setFailed(true);
    }
  }

  function pick(value: number) {
    // Ignore an accidental double tap, which would answer the next statement too.
    if (Date.now() - lastPick.current < 250) return;
    lastPick.current = Date.now();
    react(value, () => {
      const all = [...answers, value];
      setAnswers(all);
      if (all.length === total) finish(all);
      else saveDraft(key, all);
    });
  }

  function back() {
    if (picked !== null) return;
    if (!answers.length) {
      if (full) setFullDraft([]);
      else setDraft([]);
      setStarted(false);
      setFull(false);
      return;
    }
    const fewer = answers.slice(0, -1);
    setAnswers(fewer);
    saveDraft(key, fewer);
  }

  if (!started) {
    return (
      <>
        {draft.length > 0 && (
          <div className="wrap resume">
            <p><strong>Welcome back.</strong> You have answered {draft.length} of {quick.items.length}{fullItems ? " in the quick test" : ""}.</p>
            <button type="button" className="button button-black" onClick={() => start(draft, false)}>Continue</button>
          </div>
        )}
        {fullDraft.length > 0 && (
          <div className="wrap resume">
            <p><strong>Welcome back.</strong> You have answered {fullDraft.length} of {fullTotal} in the full test.</p>
            <button type="button" className="button button-black" onClick={() => start(fullDraft, true)}>Continue the full test</button>
          </div>
        )}
        <div
          onClick={(e) => {
            const button = (e.target as HTMLElement).closest<HTMLElement>("[data-start]");
            if (button) start([], button.dataset.start === "full");
          }}
        >
          {children}
        </div>
      </>
    );
  }

  if (answers.length >= total) {
    return (
      <div className="wrap waiting">
        {!failed && <div className="dance"><Runner quiz={test.slug} /></div>}
        <h1 ref={heading} tabIndex={-1}>{failed ? "Your result didn’t save" : "Drawing your character…"}</h1>
        {failed && (
          <>
            <p>Check your connection and try again. Your answers are still here.</p>
            <button type="button" className="button" onClick={() => finish(answers)}>Try again</button>
          </>
        )}
      </div>
    );
  }

  const number = answers.length + 1;
  const chapter = Math.floor(answers.length / test.chapter);
  // Redrawn only between chapters, so the picture doesn't steer the next answer.
  const scores = characterScores(test.slug, scoreScale(test, answers.slice(0, chapter * test.chapter)));

  return (
    <div className="wrap player">
      <ProgressRunner quiz={test.slug} value={number} max={total} cheer={picked !== null} />
      <div className="split">
        <div className="question dots statement">
          <div className="sketch">
            <Character scores={scores} look={look} label={false} />
            <p>Chapter {chapter + 1} of {Math.ceil(total / test.chapter)}</p>
          </div>
          <h1 ref={heading} tabIndex={-1}>{test.items[answers.length].text}</h1>
        </div>
        <div className={picked === null ? "answers" : "answers reacting"}>
          {test.scale.map((label, i) => (
            <button key={`${number}-${i}`} type="button" className={picked === i + 1 ? "answer chosen" : "answer"} onClick={() => pick(i + 1)}>{label}</button>
          ))}
          <button type="button" className="text-button" onClick={back}>Back</button>
        </div>
      </div>
    </div>
  );
}
