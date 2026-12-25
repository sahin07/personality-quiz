import type { TraitScores } from "./big-five";
import { BLACK, drawFigure, HAIR, LIGHT, RED, type Eyes } from "./figure";
import { colorOf, type Look } from "./look";

/** The hair style that goes with the automatic look, from the order score. */
const AUTO_HAIR = (order: number) => (order < 45 ? "spiky" : order < 70 ? "bob" : "long");

/**
 * Draws a manga character as the inside of an SVG (400 x 420).
 * The scores set the expression: wide eyes, smile, blush and nerves.
 * Without a chosen look, the scores also choose the hair.
 */
export function drawCharacter([openness, order, outgoing, warmth, calm]: TraitScores, look?: Look | null) {
  const who = look?.who ?? "neutral";
  const child = who === "boy" || who === "girl";
  return drawFigure({
    who,
    skin: look ? colorOf("skin", look.skin) : "#fff",
    hair: HAIR[look ? look.hair : AUTO_HAIR(order)] ?? {},
    hairColor: look ? colorOf("hairColor", look.hairColor) : openness > 60 ? RED : openness < 30 ? LIGHT : BLACK,
    eyes: (look?.eyes ?? "big") as Eyes,
    open: 0.62 + openness * 0.0045 + (child ? 0.08 : 0) - (who === "man" ? 0.1 : 0),
    mouth: outgoing > 66 ? "big" : outgoing > 40 ? "smile" : "flat",
    brows: "normal",
    tilt: Math.max(0, 55 - calm) / 5,
    blush: warmth > 60 ? 2 : warmth > 40 ? 1 : 0,
    sweat: calm < 35,
    extras: look?.extras ?? [],
  });
}
