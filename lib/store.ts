import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

const FOLDER = process.env.STORE_DIR ?? path.join(/* turbopackIgnore: true */ process.cwd(), "data", "store");

/** Reads one JSON file from the store, or returns `empty` if nothing is saved yet. */
export async function readStore<T>(name: string, empty: T): Promise<T> {
  try {
    return JSON.parse(await readFile(/* turbopackIgnore: true */ path.join(FOLDER, `${name}.json`), "utf8"));
  } catch (error) {
    // A missing file means nothing is saved yet. Anything else (such as a damaged
    // file) must stop here, or the next save would overwrite the old data.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return empty;
    throw error;
  }
}

// Saves to a file run one after another, so two visitors at once don't lose data.
const shared = globalThis as unknown as { storeQueues?: Map<string, Promise<unknown>> };
const queues = (shared.storeQueues ??= new Map());

/** Reads a file, changes it and saves it again, safely. */
export function updateStore<T>(name: string, empty: T, change: (data: T) => T): Promise<T> {
  const run = async () => {
    const data = change(await readStore(name, empty));
    const file = path.join(FOLDER, `${name}.json`);
    await mkdir(/* turbopackIgnore: true */ FOLDER, { recursive: true });
    // Write a temporary file first, then swap it in, so a crash can't leave half a file.
    await writeFile(/* turbopackIgnore: true */ `${file}.tmp`, JSON.stringify(data, null, 2));
    await rename(/* turbopackIgnore: true */ `${file}.tmp`, file);
    return data;
  };
  const next = (queues.get(name) ?? Promise.resolve()).then(run, run);
  queues.set(name, next.catch(() => undefined));
  return next;
}
