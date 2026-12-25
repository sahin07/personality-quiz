"use client";

import { useEffect, useState } from "react";
import { dayBefore } from "@/lib/daily";

const SAVE = "daily-question";
type Saved = { day: string; choice: number; streak: number; votes: number[] };
type Props = { day: string; question: { text: string; options: string[] } };

function load(): Saved | null {
  try {
    return JSON.parse(localStorage.getItem(SAVE) ?? "null");
  } catch {
    return null;
  }
}

export default function DailyQuestion({ day, question }: Props) {
  const [saved, setSaved] = useState<Saved | null>(null);
  const [status, setStatus] = useState<"ready" | "sending" | "error">("ready");
  useEffect(() => setSaved(load()), []);

  const answered = saved?.day === day ? saved : null;
  const streak = saved && (saved.day === day || saved.day === dayBefore(day)) ? saved.streak : 0;

  async function vote(choice: number) {
    setStatus("sending");
    try {
      const response = await fetch("/api/daily/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ day, choice }),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const { votes } = await response.json();
      const next = { day, choice, streak: streak + 1, votes };
      setSaved(next);
      setStatus("ready");
      try {
        localStorage.setItem(SAVE, JSON.stringify(next));
      } catch {
        // Without storage, the streak simply isn't remembered.
      }
    } catch {
      setStatus("error");
    }
  }

  const total = answered ? answered.votes.reduce((a, b) => a + b, 0) : 0;
  return (
    <div className="frame daily">
      <h1>{question.text}</h1>
      <div className="daily-options" aria-live="polite">
        {question.options.map((option, i) => {
          if (!answered) {
            return <button key={option} type="button" className="answer" disabled={status === "sending"} onClick={() => vote(i)}>{option}</button>;
          }
          const percent = Math.round((answered.votes[i] / total) * 100);
          return (
            <div key={option} className={answered.choice === i ? "daily-result mine" : "daily-result"}>
              <span style={{ width: `${percent}%` }} />
              <strong>{option}{answered.choice === i && " (you)"}</strong>
              <strong>{percent}%</strong>
            </div>
          );
        })}
      </div>
      <p>
        {status === "error" && "Your answer didn’t save. Try again. "}
        {answered
          ? `${total} ${total === 1 ? "answer" : "answers"} so far. Your streak: ${streak} ${streak === 1 ? "day" : "days"}. Come back tomorrow for a new question.`
          : `Pick one to see what everyone else said.${streak ? ` Your streak: ${streak} ${streak === 1 ? "day" : "days"}.` : ""}`}
      </p>
    </div>
  );
}
