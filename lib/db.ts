import type { TraitScores } from "./big-five";
import type { MixItem } from "./score";
import { readStore, updateStore } from "./store";

/** `full` is set when the player chose the full version of a quiz or test. */
type TypeResult = { quiz: string; type: string; mix: MixItem[]; full?: boolean };
/** Big Five results, and Personality Quest results, which also have an ending. */
/** Advanced Quest results also have `second`, the second part of the ending. */
type TraitResult = { quiz: string; scores: TraitScores; ending?: string; second?: string; advanced?: boolean; full?: boolean };
/** `look` is the code of the character the player made, if any. */
export type Outcome = (TypeResult | TraitResult) & { look?: string };
export type SavedResult = Outcome & { id: string; createdAt: string };

const readAll = () => readStore<SavedResult[]>("results", []);

function newId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(10)), (n) => (n % 36).toString(36)).join("");
}

export async function saveResult(outcome: Outcome) {
  const result: SavedResult = { ...outcome, id: newId(), createdAt: new Date().toISOString() };
  await updateStore<SavedResult[]>("results", [], (results) => [...results, result]);
  return result;
}

export async function getResult(id: string) {
  return (await readAll()).find((result) => result.id === id);
}

/** Several results at once, in the order asked. Unknown ids are left out. */
export async function getResults(ids: string[]) {
  const byId = new Map((await readAll()).map((r) => [r.id, r]));
  return ids.map((id) => byId.get(id)).filter((r): r is SavedResult => !!r);
}

/** Share of players who got this type, or null until enough people have played. */
export async function getTypeShare(quiz: string, type: string, minimum = 20) {
  const played = (await readAll()).filter((result) => result.quiz === quiz);
  if (played.length < minimum) return null;
  return Math.round((played.filter((r) => "type" in r && r.type === type).length / played.length) * 100);
}

/** Votes for one day's question, such as [12, 30]. */
export async function getVotes(day: string): Promise<number[]> {
  return (await readStore<Record<string, number[]>>("daily", {}))[day] ?? [0, 0];
}

export async function addVote(day: string, choice: 0 | 1) {
  const all = await updateStore<Record<string, number[]>>("daily", {}, (days) => {
    const votes = [...(days[day] ?? [0, 0])];
    votes[choice] += 1;
    return { ...days, [day]: votes };
  });
  return all[day];
}

export type Message = { name: string; email: string; message: string; createdAt: string };

export function saveMessage(message: Omit<Message, "createdAt">) {
  return updateStore<Message[]>("messages", [], (all) => [...all, { ...message, createdAt: new Date().toISOString() }]);
}
