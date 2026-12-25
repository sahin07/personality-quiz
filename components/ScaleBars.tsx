import type { ScaleTrait } from "@/lib/scale";

/** One bar per trait, with the two ends named, such as Introverted ... Extraverted. */
export default function ScaleBars({ traits, scores, word }: { traits: ScaleTrait[]; scores: number[]; word: (i: number) => string }) {
  return (
    <dl className="facts">
      {traits.map((trait, i) => (
        <div key={trait.id}>
          <dt className="trait-name"><span>{trait.name}</span><span>{word(i)}</span></dt>
          <dd>
            <span className="trait-bar" aria-hidden="true"><span style={{ width: `${scores[i]}%` }} /></span>
            {trait.low && <span className="trait-ends" aria-hidden="true"><span>{trait.low}</span><span>{trait.high}</span></span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
