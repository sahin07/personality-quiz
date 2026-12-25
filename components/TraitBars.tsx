import { bigFive, traitText, traitWord, type TraitScores } from "@/lib/big-five";

export default function TraitBars({ scores, text = true }: { scores: TraitScores; text?: boolean }) {
  return (
    <dl className="facts">
      {bigFive.traits.map((trait, i) => (
        <div key={trait.id}>
          <dt className="trait-name"><span>{trait.name}</span><span>{traitWord(i, scores[i])}, {scores[i]}</span></dt>
          <dd>
            <span className="trait-bar" aria-hidden="true"><span style={{ width: `${scores[i]}%` }} /></span>
            <span className="trait-ends" aria-hidden="true"><span>{trait.low}</span><span>{trait.high}</span></span>
            {text && traitText(i, scores[i])}
          </dd>
        </div>
      ))}
    </dl>
  );
}
