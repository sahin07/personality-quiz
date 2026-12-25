import { describe, type TraitScores } from "@/lib/big-five";
import { drawCharacter } from "@/lib/character";
import type { Look } from "@/lib/look";

/** The drawing is made only from numbers and fixed options, so it is safe to insert as HTML. */
export default function Character({ scores, look, label = true }: { scores: TraitScores; look?: Look | null; label?: boolean }) {
  const a11y = label ? { role: "img", "aria-label": `Character: ${describe(scores)}` } : { "aria-hidden": true };
  // Start each character at a different moment, so a group doesn't blink together.
  const offset = { "--offset": `${-(scores.reduce((sum, s) => sum + s, 0) % 37) / 8}s` } as React.CSSProperties;
  return <svg viewBox="0 0 400 420" style={offset} {...a11y} dangerouslySetInnerHTML={{ __html: drawCharacter(scores, look) }} />;
}
