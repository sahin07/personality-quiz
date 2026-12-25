"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ProgressRunner from "./ProgressRunner";
import ShareButtons from "./ShareButtons";
import { typesTest } from "@/lib/scale";
import { typeGuidePath, typeGuideSlug } from "@/lib/type-guides";

export type CheckItem = { text: string; letter: string; toward: boolean };

const SCALE = ["Strongly disagree", "Disagree", "In between", "Agree", "Strongly agree"];
const OPPOSITE: Record<string, string> = { E: "I", I: "E", S: "N", N: "S", T: "F", F: "T", J: "P", P: "J" };

function verdict(score: number, code: string) {
  if (score >= 75) return `Strong match. The ${code} description will probably sound very familiar.`;
  if (score >= 55) return `Good match. You share most of the ${code} preferences.`;
  if (score >= 40) return `Partly. You have some ${code} traits, and another type may fit you better.`;
  return `Probably not ${code}. Your answers point to a different type.`;
}

type Props = { code: string; name: string; art: string; items: CheckItem[]; guides: string[]; url: string };

/** "Am I an INTJ?": a 35-statement quiz on a type guide, played like the other quizzes. Scored in the browser; nothing is saved. */
export default function TypeCheck({ code, name, art, items, guides, url }: Props) {
  const [stage, setStage] = useState<"start" | "play" | "done">("start");
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const lastPick = useRef(0);
  const box = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  // The type's own drawing, chosen to match it (data/type-checks.json "art").
  const picture = <img src={`/art/characters/${art}.svg`} alt="" width={400} height={420} />;

  // Keep the quiz in view and move focus to the new statement or result, as the other quizzes do.
  useEffect(() => {
    if (stage === "start") return;
    heading.current?.focus({ preventScroll: true });
    const top = box.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > 120) box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage, answers.length]);

  function pick(value: number) {
    if (Date.now() - lastPick.current < 250 || picked !== null) return; // ignore a double tap
    lastPick.current = Date.now();
    setPicked(value);
    setTimeout(() => {
      const all = [...answers, value];
      setPicked(null);
      setAnswers(all);
      if (all.length === items.length) setStage("done");
    }, 260);
  }

  function back() {
    if (answers.length === 0) setStage("start");
    else setAnswers(answers.slice(0, -1));
  }

  function restart() {
    setAnswers([]);
    setStage("play");
  }

  // Scoring: how much each answer agrees with the type, from 0 to 1.
  const fit = answers.map((a, i) => (items[i].toward ? (a - 1) / 4 : (5 - a) / 4));
  const score = Math.round((fit.reduce((a, b) => a + b, 0) / items.length) * 100);
  const letters = [...new Set(items.map((it) => it.letter))];
  const byLetter = letters.map((l) => {
    const own = fit.filter((_, i) => items[i].letter === l);
    return { letter: l, fit: own.reduce((a, b) => a + b, 0) / Math.max(own.length, 1) };
  });
  const weakest = [...byLetter].sort((a, b) => a.fit - b.fit)[0];
  const closest = code.replace(weakest.letter, OPPOSITE[weakest.letter]);
  const closestGuide = guides.includes(typeGuideSlug(closest)) ? typeGuidePath(closest) : null;

  return (
    <section ref={box} className="frame type-check" id="quick-check" aria-labelledby="quick-check-h">
      {stage === "start" && (
        <div className="check-start">
          <div className="check-face">{picture}</div>
          <div>
            <h2 id="quick-check-h">Am I an {code}? Quick check</h2>
            <p>{items.length} statements, about {Math.round(items.length / 8)} minutes. See how well {code}, {name}, fits you. Nothing is saved.</p>
            <button type="button" className="button slant" onClick={() => setStage("play")}>Start the quick check</button>
          </div>
        </div>
      )}

      {stage === "play" && (
        <div className="check-play">
          <h2 id="quick-check-h" className="check-label">Am I an {code}? Quick check</h2>
          <ProgressRunner quiz={typesTest.slug} value={answers.length + 1} max={items.length} cheer={picked !== null} />
          <div className="split">
            <div className="question dots statement">
              <div className="sketch">
                {picture}
                <p>{answers.length + 1} of {items.length}</p>
              </div>
              <h3 ref={heading} tabIndex={-1} className="check-statement">{items[answers.length].text}</h3>
            </div>
            <div className={picked === null ? "answers" : "answers reacting"}>
              {SCALE.map((label, i) => (
                <button key={`${answers.length}-${i}`} type="button" className={picked === i + 1 ? "answer chosen" : "answer"} onClick={() => pick(i + 1)}>{label}</button>
              ))}
              <button type="button" className="text-button" onClick={back}>Back</button>
            </div>
          </div>
        </div>
      )}

      {stage === "done" && (
        <div className="check-done">
          <div className="check-face">{picture}</div>
          <div className="check-result" aria-live="polite">
            <h2 id="quick-check-h" ref={heading} tabIndex={-1}>You match {code}: {score}%</h2>
            <div className="check-bar" aria-hidden="true"><span style={{ width: `${score}%` }} /></div>
            <p><strong>{verdict(score, code)}</strong></p>
            <p>
              Your closest other type is <strong>{closest}</strong>
              {weakest.fit < 0.5
                ? `, because your answers leaned towards ${OPPOSITE[weakest.letter]} instead of ${weakest.letter}.`
                : `. It differs from ${code} in one letter (${OPPOSITE[weakest.letter]} instead of ${weakest.letter}), the one you were least sure about.`}
            </p>
            <ShareButtons
              text={`I match ${code} (${name}) ${score}% on the WhatMyPersonality quick check. Am I an ${code}?`}
              url={`${url}#quick-check`}
              card={`/card/check/${code.toLowerCase()}/?score=${score}`}
              fileName={`am-i-an-${code.toLowerCase()}-${score}.png`}
            />
            <p className="check-links">
              <Link className="button button-black" href="/16-personality-types-test/">Take the full test for your real four letters</Link>
              {closestGuide && <Link href={closestGuide}>Read: What does {closest} mean?</Link>}
              <button type="button" className="text-button" onClick={restart}>Try again</button>
            </p>
            <p className="note">This check measures how well {code} fits you. The full 16 personality types test starts from scratch and can find any of the 16 types, so take it to confirm your four letters.</p>
          </div>
        </div>
      )}
    </section>
  );
}
