"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Question } from "@/lib/content";
import { submitAnswers } from "@/lib/submit";
import { useReaction } from "@/lib/use-reaction";
import Art from "./Art";
import ProgressRunner from "./ProgressRunner";
import Runner from "./Runner";

type Props = {
  slug: string;
  questions: Question[];
  /** Every question of the full version, if the quiz has one. */
  fullQuestions?: Question[];
  /** The answer already given on the home page, if any. */
  firstAnswer: number | null;
  /** The start screen, shown until the player presses Start. */
  children: React.ReactNode;
};

export default function QuizPlayer({ slug, questions: quick, fullQuestions, firstAnswer, children }: Props) {
  const [full, setFull] = useState(false);
  const questions = full && fullQuestions ? fullQuestions : quick;
  const router = useRouter();
  const [started, setStarted] = useState(firstAnswer !== null);
  const [answers, setAnswers] = useState<number[]>(firstAnswer === null ? [] : [firstAnswer]);
  const [status, setStatus] = useState<"playing" | "saving" | "error">("playing");
  const { picked, react } = useReaction(450);
  const heading = useRef<HTMLHeadingElement>(null);

  // Move keyboard and screen-reader focus to each new question.
  useEffect(() => {
    if (!started) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [started, answers.length]);

  async function finish(all: number[]) {
    setStatus("saving");
    try {
      router.push(`/result/${await submitAnswers(slug, all)}`);
    } catch {
      setStatus("error");
    }
  }

  function pick(answer: number) {
    if (status === "saving") return;
    react(answer, () => {
      const all = [...answers, answer];
      setAnswers(all);
      if (all.length === questions.length) finish(all);
    });
  }

  function back() {
    if (picked !== null) return;
    setStatus("playing");
    if (answers.length) setAnswers(answers.slice(0, -1));
    else {
      setStarted(false);
      setFull(false);
    }
  }

  if (!started) {
    return (
      <div
        onClick={(e) => {
          const button = (e.target as HTMLElement).closest<HTMLElement>("[data-start]");
          if (!button) return;
          setFull(button.dataset.start === "full");
          setStarted(true);
        }}
      >
        {children}
      </div>
    );
  }

  if (answers.length >= questions.length) {
    return (
      <div className="wrap waiting">
        {status !== "error" && <div className="dance"><Runner quiz={slug} /></div>}
        <h1 ref={heading} tabIndex={-1}>
          {status === "error" ? "Your result didn’t save" : "Drawing your character…"}
        </h1>
        {status === "error" && (
          <>
            <p>Check your connection and try again. Your answers are still here.</p>
            <button type="button" className="button" onClick={() => finish(answers)}>Try again</button>
          </>
        )}
      </div>
    );
  }

  const number = answers.length + 1;
  const question = questions[answers.length];
  return (
    <div className="wrap player">
      <ProgressRunner quiz={slug} value={number} max={questions.length} cheer={picked !== null} />
      <div className="split">
        <div className="question dots">
          <Art key={number} src={question.image} />
          <h1 ref={heading} tabIndex={-1}>{question.text}</h1>
        </div>
        <div className={picked === null ? "answers" : "answers reacting"}>
          {question.answers.map((a, i) => (
            <button key={`${number}-${i}`} type="button" className={picked === i ? "answer chosen" : "answer"} onClick={() => pick(i)}>{a.text}</button>
          ))}
          <button type="button" className="text-button" onClick={back}>Back</button>
        </div>
      </div>
    </div>
  );
}
