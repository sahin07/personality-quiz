import { addPlayed } from "./history";
import { SAVE_KEY } from "./look";

/** Sends the answers, and the visitor's character if they made one, and returns the id of the saved result. */
export async function submitAnswers(quiz: string, answers: unknown, extra: Record<string, unknown> = {}): Promise<string> {
  let look: string | null = null;
  try {
    look = localStorage.getItem(SAVE_KEY);
  } catch {
    // No storage, so no character. The result still saves.
  }
  const response = await fetch("/api/results/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...extra, quiz, answers, look }),
  });
  if (!response.ok) throw new Error(`Status ${response.status}`);
  const id: string = (await response.json()).id;
  addPlayed({ id, quiz, at: new Date().toISOString() });
  return id;
}
