"use client";

import Link from "next/link";
import { useState } from "react";
import type { Level } from "@/lib/quest";
import Art from "./Art";

export default function QuestWorlds({ worlds }: { worlds: Pick<Level, "id" | "name" | "image" | "play" | "reveals">[] }) {
  const [level, setLevel] = useState(0);
  const world = worlds[level];

  return (
    <>
      <div className="worlds">
        {worlds.map((w, i) => (
          <button key={w.id} type="button" className="world" aria-pressed={i === level} onClick={() => setLevel(i)}>
            <Art src={w.image} />
            <span className="world-number">{i + 1}</span>
            <span className="world-name">{w.name}</span>
          </button>
        ))}
      </div>
      <div className="frame level" aria-live="polite">
        <div>
          <h3>Level {level + 1}: {world.name}</h3>
          <p>{world.play}</p>
        </div>
        <p>You discover<br /><strong>{world.reveals}</strong></p>
        <Link className="button button-black" href="/quest">Play the Quest</Link>
      </div>
    </>
  );
}
