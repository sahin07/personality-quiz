"use client";

import Link from "next/link";
import { useHistory } from "@/lib/history";
import type { Suggestion } from "@/lib/rank";
import Arrow from "./Arrow";

/**
 * "Play next" on result pages. The server sends the quizzes that go best after this one.
 * In the browser, quizzes this visitor already played move to the end.
 */
export default function PlayNext({ list, count = 4 }: { list: Suggestion[]; count?: number }) {
  const history = useHistory();
  const done = new Set(history?.map((p) => p.quiz));
  const fresh = list.filter((s) => !done.has(s.quiz));
  const shown = (fresh.length ? fresh : list).slice(0, count);
  const allDone = history !== null && fresh.length === 0;
  return (
    <div className="play-next">
      {allDone && <p className="lead">You have played every quiz. Play one again, or see how much you have changed on <Link href="/my-profile">your profile</Link>.</p>}
      <ul className="suggest-list">
        {shown.map((s) => (
          <li key={s.quiz}>
            <Link href={`/${s.quiz}`}>
              <strong>{s.title}</strong>
              {s.why && <span>{/[.?!]$/.test(s.why) ? s.why : `${s.why}.`}</span>}
              {s.after && <small>Because you took: {s.after}</small>}
              <Arrow />
            </Link>
          </li>
        ))}
      </ul>
      <p><Link className="text-button" href="/my-profile">See all your results</Link></p>
    </div>
  );
}
