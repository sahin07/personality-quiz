import Link from "next/link";
import type { Look } from "@/lib/look";
import Character from "./Character";

const SAMPLES: Look[] = [
  { who: "girl", skin: "s3", hair: "ponytail", hairColor: "brown", eyes: "big", extras: [] },
  { who: "boy", skin: "s5", hair: "spiky", hairColor: "black", eyes: "cute", extras: ["headphones"] },
  { who: "woman", skin: "s2", hair: "hijab", hairColor: "red", eyes: "sharp", extras: [] },
  { who: "man", skin: "s6", hair: "short", hairColor: "black", eyes: "sleepy", extras: ["glasses", "beard"] },
];

/** The home page invitation to make your own character. */
export default function MakeCharacter() {
  return (
    <div className="split builder">
      <div className="faces faces-4">
        {SAMPLES.map((look, i) => <div key={i} className="face"><Character scores={[60, 55, 40 + i * 12, 70, 70]} look={look} label={false} /></div>)}
      </div>
      <div className="stack">
        <h2>Create your own manga character</h2>
        <p className="lead">Boy, girl, man or woman. Choose your skin, hair, eyes and extras. Then your character stars in your personality test results.</p>
        <Link className="button button-big" href="/my-character">Make my character</Link>
      </div>
    </div>
  );
}
