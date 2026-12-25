/** How a visitor's own character looks. Saved on their device and with their results, never with a name. */
export const LOOK_OPTIONS = {
  who: [
    { id: "neutral", name: "Neutral" },
    { id: "girl", name: "Girl" },
    { id: "boy", name: "Boy" },
    { id: "woman", name: "Woman" },
    { id: "man", name: "Man" },
  ],
  skin: [
    { id: "s1", name: "Paper", color: "#FFFFFF" },
    { id: "s2", name: "Light", color: "#F7E4D4" },
    { id: "s3", name: "Warm", color: "#EBC6A4" },
    { id: "s4", name: "Tan", color: "#CC9A72" },
    { id: "s5", name: "Brown", color: "#9E6C49" },
    { id: "s6", name: "Deep", color: "#6E4A33" },
  ],
  hair: [
    { id: "short", name: "Short" },
    { id: "spiky", name: "Spiky" },
    { id: "bob", name: "Bob" },
    { id: "long", name: "Long" },
    { id: "curly", name: "Curly" },
    { id: "ponytail", name: "Ponytail" },
    { id: "bun", name: "Bun" },
    { id: "braids", name: "Braids" },
    { id: "side", name: "Side part" },
    { id: "buzz", name: "Buzz cut" },
    { id: "bald", name: "Bald" },
    { id: "hijab", name: "Hijab" },
  ],
  hairColor: [
    { id: "black", name: "Black", color: "#0B0B0D" },
    { id: "brown", name: "Brown", color: "#6B4630" },
    { id: "red", name: "Red", color: "#E5092F" },
    { id: "grey", name: "Grey", color: "#B9B9C1" },
    { id: "white", name: "White", color: "#FFFFFF" },
  ],
  eyes: [
    { id: "big", name: "Big anime" },
    { id: "sharp", name: "Sharp" },
    { id: "sleepy", name: "Sleepy" },
    { id: "cute", name: "Round" },
  ],
  extras: [
    { id: "glasses", name: "Glasses" },
    { id: "freckles", name: "Freckles" },
    { id: "beard", name: "Beard" },
    { id: "earrings", name: "Earrings" },
    { id: "cap", name: "Cap" },
    { id: "headphones", name: "Headphones" },
  ],
} as const;

type Ids<K extends keyof typeof LOOK_OPTIONS> = (typeof LOOK_OPTIONS)[K][number]["id"];
export type Look = {
  who: Ids<"who">;
  skin: Ids<"skin">;
  hair: Ids<"hair">;
  hairColor: Ids<"hairColor">;
  eyes: Ids<"eyes">;
  extras: Ids<"extras">[];
};

const has = <K extends keyof typeof LOOK_OPTIONS>(key: K, id: string): id is Ids<K> => LOOK_OPTIONS[key].some((o) => o.id === id);
export const colorOf = (key: "skin" | "hairColor", id: string) => LOOK_OPTIONS[key].find((o) => o.id === id)?.color ?? "#fff";

/** A short code for links and storage, such as "girl.s3.ponytail.red.big.glasses-freckles". */
export const encodeLook = (l: Look) => [l.who, l.skin, l.hair, l.hairColor, l.eyes, l.extras.join("-")].join(".");

export function decodeLook(code: unknown): Look | null {
  if (typeof code !== "string" || code.length > 120) return null;
  const [who, skin, hair, hairColor, eyes, extras = ""] = code.split(".");
  // "+" and spaces come from older links, where a browser may turn "+" into a space.
  const list = extras ? extras.split(/[-+ ]/) : [];
  if (!has("who", who) || !has("skin", skin) || !has("hair", hair) || !has("hairColor", hairColor) || !has("eyes", eyes)) return null;
  if (!list.every((e) => has("extras", e)) || new Set(list).size !== list.length) return null;
  return { who, skin, hair, hairColor, eyes, extras: list as Look["extras"] };
}

export function randomLook(): Look {
  const any = <K extends keyof typeof LOOK_OPTIONS>(k: K) => LOOK_OPTIONS[k][Math.floor(Math.random() * LOOK_OPTIONS[k].length)].id as Ids<K>;
  const who = any("who");
  const extras = LOOK_OPTIONS.extras.map((e) => e.id).filter((e) => Math.random() < 0.18 && (e !== "beard" || who === "man"));
  return { who, skin: any("skin"), hair: any("hair"), hairColor: any("hairColor"), eyes: any("eyes"), extras };
}

export const SAVE_KEY = "my-character";
