import { useEffect, useRef, useState } from "react";

/** Shows the picked answer for a moment, so the player sees it react, then moves on. */
export function useReaction(ms: number) {
  const [picked, setPicked] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function react(choice: number, next: () => void) {
    if (timer.current) return;
    // People who ask their device for less motion go straight to the next question.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return next();
    setPicked(choice);
    timer.current = setTimeout(() => {
      timer.current = null;
      setPicked(null);
      next();
    }, ms);
  }

  return { picked, react };
}
