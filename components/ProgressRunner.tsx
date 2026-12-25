"use client";

import { useEffect, useRef, useState } from "react";
import Runner from "./Runner";

type Props = { quiz: string; value: number; max: number; /** Jump for joy, such as when an answer is picked. */ cheer?: boolean };

/** A progress bar with a little character running along it. */
export default function ProgressRunner({ quiz, value, max, cheer = false }: Props) {
  const [running, setRunning] = useState<"" | "forward" | "back">("");
  const last = useRef(value);

  useEffect(() => {
    if (last.current === value) return;
    setRunning(value > last.current ? "forward" : "back");
    last.current = value;
    const timer = setTimeout(() => setRunning(""), 700);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="progress-row">
      <div className="track">
        <div className={`track-runner ${running} ${cheer ? "cheer" : ""}`} style={{ "--at": value / max } as React.CSSProperties}>
          <Runner quiz={quiz} />
        </div>
        <svg className="track-flag" viewBox="0 0 30 44" aria-hidden="true">
          <path d="M5 2V44" stroke="#0B0B0D" strokeWidth="5" />
          <path d="M7 4H29L22 13L29 22H7Z" fill="#E5092F" />
        </svg>
        <progress value={value} max={max} aria-label="Progress" />
      </div>
      <strong>{value} / {max}</strong>
    </div>
  );
}
