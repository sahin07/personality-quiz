/** The shared manga figure: a face, hair, clothes and props, as the inside of an SVG (400 x 420). */
export const RED = "#E5092F";
export const BLACK = "#0B0B0D";
export const GREY = "#8E8E98";
export const LIGHT = "#DCDCE0";

export const line = (width: number, color = BLACK) =>
  `stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`;

export type Who = "neutral" | "girl" | "boy" | "woman" | "man";
/** `browsUnder` puts the eyebrows under the fringe, for hair that falls over the forehead. */
export type Hair = { back?: string; front?: string; extra?: string; browsUnder?: boolean };

const drop = (x: number, y: number, rx: number, ry: number) => `M${x} ${y}m-${rx} 0a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 -${rx * 2} 0`;
/** Flips a path left to right. Only for paths with absolute points (M, L, Q, C and Z). */
const mirror = (d: string) => {
  let n = 0;
  return d.replace(/-?\d+(?:\.\d+)?/g, (v) => String(n++ % 2 === 0 ? 400 - Number(v) : Number(v)));
};

export const HAIR: Record<string, Hair> = {
  spiky: {
    back: "M86 300L58 262L84 250L48 200L82 190L56 130L98 128L92 70L140 86L160 34L200 70L246 30L258 84L310 68L304 126L346 130L320 188L354 202L318 250L344 264L314 300Z",
    front: "M100 208L106 136Q130 78 200 76Q270 78 294 136L300 208L280 156L262 176L240 138L222 174L200 136L176 176L160 138L138 176L122 156Z",
  },
  bob: {
    back: "M92 318Q40 250 72 150Q100 50 200 48Q300 50 328 150Q360 250 308 318Z",
    front: "M100 206L106 138Q130 78 200 76Q270 78 294 138L300 206L280 160Q206 174 166 116Q150 152 120 168Z",
  },
  long: {
    back: "M88 352Q62 96 200 58Q338 96 312 352Z",
    front: "M102 214L106 138Q130 78 200 76Q270 78 294 138L298 214Q282 196 278 170L122 170Q118 196 102 214Z",
  },
  short: {
    back: "M100 236Q84 74 200 62Q316 74 300 236Z",
    front: "M102 200L106 138Q130 76 200 74Q272 76 296 140L298 196Q286 168 262 150Q220 160 170 128Q150 160 116 170Z",
  },
  curly: {
    back: "M174 348Q139 362 122 328Q84 329 81 291Q45 278 56 242Q27 217 51 187Q33 153 65 134Q61 96 99 89Q108 53 146 60Q168 30 200 50Q232 30 254 60Q292 53 301 89Q339 96 335 134Q367 153 349 187Q373 217 344 242Q355 278 319 291Q316 329 278 328Q261 362 226 348Z",
    front: "M100 170Q85 150 106 136Q99 113 123 107Q125 82 150 85Q160 62 183 73Q200 55 217 73Q240 62 250 85Q275 82 277 107Q301 113 294 136Q315 150 300 170Q260 150 200 146Q140 150 100 170Z",
  },
  ponytail: {
    back: "M100 236Q84 74 200 62Q316 74 300 236Z M292 112Q378 128 356 268Q346 318 312 312Q338 230 296 156Z",
    front: "M102 200L106 138Q130 76 200 74Q272 76 296 140L298 196Q270 150 200 140Q140 146 116 180Z",
    extra: `<rect x="286" y="104" width="26" height="30" rx="6" transform="rotate(20 299 119)" fill="${RED}" stroke="${BLACK}" stroke-width="5"/>`,
  },
  bun: {
    back: `M100 236Q84 74 200 62Q316 74 300 236Z ${drop(200, 70, 46, 42)}`,
    front: "M102 196L106 138Q130 76 200 74Q272 76 296 140L298 196Q284 146 200 130Q120 146 102 196Z",
  },
  doubleBun: {
    back: `M100 236Q84 74 200 62Q316 74 300 236Z ${drop(118, 74, 40, 38)} ${drop(282, 74, 40, 38)}`,
    front: "M102 196L106 138Q130 76 200 74Q272 76 296 140L298 196Q284 146 200 130Q120 146 102 196Z",
  },
  braids: {
    back: "M96 290Q78 80 200 62Q322 80 304 290Z" + [0, 1, 2, 3].map((i) => drop(84, 262 + i * 34, 20, 18) + drop(316, 262 + i * 34, 20, 18)).join(""),
    front: "M102 210L106 138Q130 76 200 74Q272 76 296 140L298 210Q290 160 206 150L200 96L194 150Q110 160 102 210Z",
    extra: `<circle cx="84" cy="384" r="9" fill="${RED}" stroke="${BLACK}" stroke-width="4"/><circle cx="316" cy="384" r="9" fill="${RED}" stroke="${BLACK}" stroke-width="4"/>`,
  },
  side: {
    back: "M98 250Q80 76 200 62Q320 76 302 250Z",
    front: "M102 214L106 138Q130 76 200 74Q272 76 296 140L298 176Q268 150 238 98Q200 156 104 214Z",
    browsUnder: true,
  },
  buzz: { front: "M110 160Q114 86 200 82Q286 86 290 160Q282 118 200 112Q118 118 110 160Z" },
  bald: {},
  hijab: {
    back: "M80 420Q66 360 86 300Q50 80 200 50Q350 80 314 300Q334 360 320 420Z",
    front: "M104 230Q96 88 200 78Q304 88 296 230Q292 122 200 116Q108 122 104 230Z",
  },
  twintails: {
    back: `M100 236Q84 74 200 62Q316 74 300 236Z M112 112Q30 140 42 300Q52 366 96 390Q74 300 118 180Z ${mirror("M112 112Q30 140 42 300Q52 366 96 390Q74 300 118 180Z")}`,
    front: "M102 210L106 138Q130 76 200 74Q272 76 296 140L298 210L286 162L262 178L248 140L222 170L200 132L178 170L152 140L138 178L114 162Z",
  },
  drills: {
    back: "M92 300Q70 84 200 60Q330 84 308 300Z" + [0, 1, 2, 3].map((i) => drop(76, 214 + i * 40, 30 - i * 3, 22) + drop(324, 214 + i * 40, 30 - i * 3, 22)).join(""),
    front: "M102 206L106 138Q130 76 200 74Q272 76 296 140L298 206Q286 160 240 146Q206 160 200 120Q194 160 160 146Q114 160 102 206Z",
  },
  /** Hair that hides the right eye. */
  covered: {
    back: "M90 330Q64 92 200 60Q336 92 310 330Z",
    front: "M102 214L106 138Q130 76 200 74Q272 76 296 140L302 300Q296 262 262 262Q216 250 196 150Q160 172 120 168L104 214Z",
    browsUnder: true,
  },
  coveredShort: {
    back: "M100 240Q84 74 200 62Q316 74 300 240Z",
    front: "M102 200L106 138Q130 76 200 74Q272 76 296 140L300 270Q290 250 262 250Q220 240 196 150Q160 168 120 166L104 200Z",
    browsUnder: true,
  },
  wavy: {
    back: "M88 350Q60 300 80 260Q50 220 76 180Q60 120 110 90Q150 50 200 52Q250 50 290 90Q340 120 324 180Q350 220 320 260Q340 300 312 350Z",
    front: "M102 214L106 138Q130 78 200 76Q270 78 294 138L298 214Q290 170 250 150Q220 170 200 130Q170 172 130 160Q108 176 102 214Z",
  },
};

/** Bumpy outline for short curly hair, from a list of bump centres. */
const bumps = (pts: number[][], r: number) => "M" + pts.map(([x, y], i) => {
  const [nx, ny] = pts[(i + 1) % pts.length];
  const mx = (x + nx) / 2, my = (y + ny) / 2, dx = mx - 200, dy = my - 190, k = r / Math.hypot(dx, dy);
  return `${x} ${y}Q${(mx + dx * k).toFixed(0)} ${(my + dy * k).toFixed(0)} ${nx} ${ny}`;
}).join("") + "Z";

/** Shorter versions of some hairstyles for boys and men: the sides stop at the ears instead of falling to the jaw. */
const MALE_HAIR: Record<string, Hair> = {
  short: { ...HAIR.short, back: "M104 204Q86 72 200 60Q314 72 296 204Z" },
  side: { ...HAIR.side, back: "M102 208Q84 74 200 60Q316 74 298 208Z" },
  long: {
    back: "M110 330Q84 92 200 60Q316 92 290 330Q262 300 270 214L130 214Q138 300 110 330Z",
    front: "M102 212L106 138Q130 76 200 74Q272 76 296 140L298 212Q288 150 216 100L200 90L184 100Q112 150 102 212Z",
  },
  wavy: {
    back: "M104 262Q88 232 98 206Q80 150 112 102Q150 60 200 58Q250 60 288 102Q320 150 302 206Q312 232 296 262Q276 232 282 206L118 206Q124 232 104 262Z",
    front: "M102 212L106 138Q130 76 200 74Q272 76 296 140L298 212Q292 168 252 150Q226 160 210 120Q190 168 140 156Q110 170 102 212Z",
  },
  curly: {
    back: bumps([[104, 214], [88, 170], [92, 124], [118, 86], [158, 62], [200, 54], [242, 62], [282, 86], [308, 124], [312, 170], [296, 214]], 22).replace(/Q[^Q]*Z$/, "Z"),
    front: HAIR.curly.front,
  },
};

export type Eyes = "big" | "sharp" | "sleepy" | "cute" | "happy" | "closed" | "empty";

function eye(x: number, flip: 1 | -1, open: number, kind: Eyes, lashes: boolean, skin: string, male = false) {
  if (kind === "happy" || kind === "closed") {
    const d = kind === "happy" ? "M-110 20Q0 -90 110 20" : "M-110 -20Q0 50 110 -20";
    const lash = lashes ? (kind === "happy" ? `<path d="M-104 12L-140 -10" ${line(18)}/>` : `<path d="M-100 -12L-134 10M-60 6L-80 34" ${line(14)}/>`) : "";
    return `<g transform="translate(${x} 226) scale(${0.33 * flip} 0.33)"><path d="${d}" fill="none" ${line(24)}/>${lash}</g>`;
  }
  const sy = (0.33 * open * (kind === "sharp" ? 0.72 : kind === "cute" ? 1.08 : 1) * (male ? 0.86 : 1)).toFixed(3);
  const tilt = kind === "sharp" ? -10 : 0;
  let shape = `<path d="M-118 -8Q-60 -96 36 -84Q96 -74 112 -20Q110 50 40 74Q-44 84 -84 40Q-104 20 -118 -8Z" fill="#fff"/><ellipse cx="4" cy="-4" rx="58" ry="76" fill="${BLACK}"/><ellipse cx="4" cy="18" rx="44" ry="48" fill="${RED}"/><ellipse cx="4" cy="6" rx="22" ry="30" fill="${BLACK}"/><circle cx="-20" cy="-36" r="21" fill="#fff"/><circle cx="26" cy="32" r="11" fill="#fff"/>`;
  if (kind === "cute")
    shape = `<ellipse cx="0" cy="0" rx="100" ry="86" fill="#fff"/><circle cx="4" cy="4" r="66" fill="${BLACK}"/><circle cx="4" cy="20" r="50" fill="${RED}"/><circle cx="4" cy="10" r="26" fill="${BLACK}"/><circle cx="-26" cy="-28" r="26" fill="#fff"/><circle cx="30" cy="34" r="13" fill="#fff"/>`;
  // Small pupils and no shine: a dreamy, faraway look.
  if (kind === "empty")
    shape = `<path d="M-118 -8Q-60 -96 36 -84Q96 -74 112 -20Q110 50 40 74Q-44 84 -84 40Q-104 20 -118 -8Z" fill="#fff"/><circle cx="4" cy="0" r="46" fill="${RED}"/><circle cx="4" cy="0" r="30" fill="${BLACK}"/><circle cx="4" cy="0" r="46" fill="none" stroke="${BLACK}" stroke-width="8"/>`;
  if (male && kind !== "empty") shape = shape.replace(/r="21"/, 'r="15"').replace(/r="26"/, 'r="18"');
  const lid = male
    ? `<path d="M-126 -6Q-60 -104 36 -96Q104 -84 126 -26Q96 -56 34 -62Q-56 -70 -126 -6Z" fill="${BLACK}"/><path d="M-118 -4Q-60 -84 34 -80Q100 -70 120 -22" fill="none" stroke="${BLACK}" stroke-width="26" stroke-linecap="round"/>`
    : `<path d="M-128 2Q-70 -112 36 -100Q104 -88 128 -20Q92 -64 34 -68Q-56 -74 -128 2Z" fill="${BLACK}"/>`;
  const lash = lashes ? `<path d="M-120 -4L-160 -40L-112 -22ZM-104 -40L-140 -80L-90 -56Z" fill="${BLACK}"/>` : "";
  const sleepy = kind === "sleepy" ? `<path d="M-140 -130H140V-10Q60 -36 0 -34Q-70 -34 -140 0Z" fill="${skin}"/><path d="M-130 2Q-60 -38 0 -36Q70 -36 130 -12" fill="none" stroke="${BLACK}" stroke-width="22" stroke-linecap="round"/>` : "";
  return `<g transform="translate(${x} 226) rotate(${tilt * flip}) scale(${0.33 * flip} ${sy})"><g class="blink">${shape}${lid}${lash}${sleepy}</g></g>`;
}

export type Mouth = "big" | "smile" | "flat" | "frown" | "pout" | "grin" | "cat" | "o" | "teeth" | "bunny" | "drool" | "smirk";
const MOUTH: Record<Mouth, string> = {
  big: `<path d="M174 298Q200 306 226 298Q220 328 200 328Q180 328 174 298Z" fill="${BLACK}" ${line(6)}/><path d="M186 318Q200 312 214 318Q208 326 200 326Q192 326 186 318Z" fill="${RED}"/>`,
  smile: `<path d="M180 304Q200 318 222 302" fill="none" ${line(6)}/>`,
  flat: `<path d="M188 308H212" fill="none" ${line(6)}/>`,
  frown: `<path d="M184 314Q200 302 216 314" fill="none" ${line(6)}/>`,
  pout: `<path d="M184 312Q200 302 216 312" fill="none" ${line(6)}/><path d="M205 309L209 320L213 308Z" fill="#fff" ${line(3)}/>`,
  grin: `<path d="M168 296H232Q228 326 200 326Q172 326 168 296Z" fill="#fff" ${line(6)}/><path d="M184 297V322M200 297V326M216 297V322" ${line(4)}/>`,
  cat: `<path d="M182 302Q191 314 200 304Q209 314 218 302" fill="none" ${line(6)}/>`,
  o: `<ellipse cx="200" cy="310" rx="8" ry="10" fill="${BLACK}"/>`,
  teeth: `<path d="M172 300H228V320H172Z" fill="#fff" ${line(6)}/><path d="M172 310H228M186 300V320M200 300V320M214 300V320" ${line(3)}/>`,
  bunny: `<path d="M182 302Q200 314 218 302" fill="none" ${line(6)}/><path d="M192 309H208V322H192ZM200 309V322" fill="#fff" ${line(4)}/>`,
  drool: `<path d="M186 308Q200 316 214 306" fill="none" ${line(6)}/><path d="M212 310Q208 326 212 334Q218 330 214 312" fill="#fff" ${line(4)}/>`,
  smirk: `<path d="M182 310Q206 312 222 296" fill="none" ${line(6)}/>`,
};

export type Brows = "normal" | "angry" | "sad" | "raised" | "flat";
function browPath(kind: Brows, tilt: number) {
  if (kind === "angry") return "M128 174Q150 180 178 194M222 194Q250 180 272 174";
  if (kind === "sad") return "M126 190Q150 184 176 174M224 174Q250 184 274 190";
  if (kind === "raised") return "M126 172Q150 160 174 168M226 168Q250 160 274 172";
  if (kind === "flat") return "M128 182H174M226 182H272";
  return `M126 ${184 + tilt}Q148 ${176 + tilt / 2} 174 ${184 - tilt}M226 ${184 - tilt}Q252 ${176 + tilt / 2} 274 ${184 + tilt}`;
}

const FACE = {
  round: "M108 150Q102 262 148 310Q180 344 200 344Q220 344 252 310Q298 262 292 150Q280 84 200 84Q120 84 108 150Z",
  strong: "M106 150Q104 250 126 296L166 340Q184 350 200 350Q216 350 234 340L274 296Q296 250 294 150Q282 84 200 84Q118 84 106 150Z",
  youth: "M106 154Q104 256 136 302L170 334Q186 344 200 344Q214 344 230 334L264 302Q296 256 294 154Q282 88 200 88Q118 88 106 154Z",
  child: "M106 156Q100 270 152 316Q182 340 200 340Q218 340 248 316Q300 270 294 156Q282 88 200 88Q118 88 106 156Z",
};

/** The clothes below the face. `tie` changes the colour of the tie or bow. */
function outfit(who: Who, skin: string, tie = RED) {
  const shoulders =
    who === "man" ? "M48 420Q70 360 166 350L200 384L234 350Q330 360 352 420Z"
      : who === "boy" || who === "girl" ? "M74 420Q92 370 168 356L200 384L232 356Q308 370 326 420Z"
        : "M60 420Q80 366 166 352L200 384L234 352Q320 366 340 420Z";
  const neck = who === "man" ? `<path d="M158 318H242V360L200 388L158 360Z" fill="${skin}" ${line(7)}/><path d="M194 352Q200 360 206 352" fill="none" ${line(4)}/>`
    : who === "boy" ? `<path d="M164 318H236V362L200 388L164 362Z" fill="${skin}" ${line(7)}/>`
      : `<path d="M168 318H232V362L200 388L168 362Z" fill="${skin}" ${line(7)}/>`;
  const body = `<path d="${shoulders}" fill="${BLACK}" stroke="#fff" stroke-width="5"/>`;
  if (who === "girl")
    return body + neck + `<path d="M140 360L200 392L260 360L292 400L200 420L108 400Z" fill="#fff" ${line(6)}/><path d="M150 372L200 398L250 372" fill="none" ${line(5, tie)}/><path d="M200 392L172 380L176 408ZM200 392L228 380L224 408Z" fill="${tie}" ${line(4)}/>`;
  if (who === "boy") return body + neck + `<path d="M176 362L200 390L224 362L214 420H186Z" fill="${tie}" ${line(5)}/>`;
  if (who === "woman") return body + neck + `<path d="M176 358Q200 392 224 358" fill="none" ${line(4, tie)}/><circle cx="200" cy="384" r="9" fill="${tie}" ${line(4)}/>`;
  return body + neck + `<path d="M190 386H210L218 420H182Z" fill="${tie}"/>`;
}

const EXTRA: Record<string, (hairColor: string) => string> = {
  freckles: () => `<g fill="#7a4a30" opacity=".75">${[[128, 258], [140, 266], [134, 278], [262, 258], [274, 266], [266, 278]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4"/>`).join("")}</g>`,
  beard: (c) => `<path d="M114 236Q118 300 150 326Q178 350 200 350Q222 350 250 326Q282 300 286 236Q276 300 244 312Q222 296 200 300Q178 296 156 312Q124 300 114 236Z" fill="${c}" ${line(6)}/>`,
  moustache: (c) => `<path d="M168 292Q184 280 200 290Q216 280 232 292Q220 300 200 294Q180 300 168 292Z" fill="${c}" ${line(4)}/>`,
  stubble: () => `<g fill="${GREY}">${Array.from({ length: 18 }, (_, i) => `<circle cx="${150 + (i % 6) * 20}" cy="${318 + Math.floor(i / 6) * 9}" r="2.4"/>`).join("")}</g>`,
  earrings: () => `<circle cx="104" cy="268" r="9" fill="${RED}" ${line(4)}/><circle cx="296" cy="268" r="9" fill="${RED}" ${line(4)}/>`,
  glasses: () => `<g fill="none" ${line(7)}><rect x="104" y="190" width="94" height="74" rx="26"/><rect x="202" y="190" width="94" height="74" rx="26"/></g><path d="M198 220H202" ${line(7)}/>`,
  cap: () => `<path d="M98 150Q100 60 200 56Q300 60 302 150Z" fill="${RED}" ${line(7)}/><path d="M92 150Q200 118 340 156Q300 176 200 164Q120 162 92 150Z" fill="${BLACK}" ${line(6)}/><circle cx="200" cy="58" r="9" fill="${BLACK}"/>`,
  headphones: () => `<path d="M88 220Q80 52 200 50Q320 52 312 220" fill="none" ${line(14)}/><rect x="70" y="196" width="42" height="74" rx="16" fill="${RED}" ${line(6)}/><rect x="288" y="196" width="42" height="74" rx="16" fill="${RED}" ${line(6)}/>`,
};
const UNDER = ["freckles", "stubble", "beard", "moustache", "earrings", "glasses"];

export type Figure = {
  who: Who;
  skin: string;
  hair: Hair;
  hairColor: string;
  eyes: Eyes;
  /** How wide the eyes are, about 0.6 to 1.1. */
  open: number;
  mouth: Mouth;
  brows: Brows;
  /** Brow tilt for the "normal" brows, from worry. */
  tilt?: number;
  /** 0 none, 1 light, 2 strong. */
  blush: 0 | 1 | 2;
  sweat?: boolean;
  extras?: string[];
  tie?: string;
  /** Extra SVG for each layer, from back to front. */
  bg?: string;
  behind?: string;
  face?: string;
  front?: string;
  over?: string;
};

/** Draws the whole figure. Everything except the background breathes, and the eyes blink. */
export function drawFigure(f: Figure) {
  const child = f.who === "boy" || f.who === "girl";
  const lashes = f.who === "girl" || f.who === "woman";
  const male = f.who === "man" || f.who === "boy";
  const face = f.who === "man" ? FACE.strong : f.who === "boy" ? FACE.youth : child ? FACE.child : FACE.round;
  const browWidth = f.who === "man" ? 13 : f.who === "boy" ? 11 : 7;
  // Male brows sit a little lower and closer to the eyes.
  const brows = male ? browPath(f.brows, f.tilt ?? 0).replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (_m, x, y) => `${x} ${Number(y) + 6}`) : browPath(f.brows, f.tilt ?? 0);
  if (male) {
    const key = Object.keys(HAIR).find((k) => HAIR[k] === f.hair);
    if (key && MALE_HAIR[key]) f = { ...f, hair: MALE_HAIR[key] };
  }
  const extras = f.extras ?? [];
  const under = UNDER.filter((e) => extras.includes(e)).map((e) => EXTRA[e](f.hairColor)).join("");
  const over = ["cap", "headphones"].filter((e) => extras.includes(e)).map((e) => EXTRA[e](f.hairColor)).join("");
  const hijab = f.hair === HAIR.hijab;
  const back = f.hair.back ? `<path d="${f.hair.back}" fill="${f.hairColor}" ${line(8)}/>` : "";
  const parts = [
    f.behind,
    !hijab && back,
    outfit(f.who, f.skin, f.tie),
    hijab && back,
    `<path d="${face}" fill="${f.skin}" ${line(7)}/>`,
    f.face,
    f.blush > 0 && `<path d="M122 272l10 -16M136 274l10 -16M254 274l10 -16M268 272l10 -16" fill="none" ${line(5, RED)} opacity="${f.blush > 1 ? 1 : 0.45}"/>`,
    eye(152, 1, f.open, f.eyes, lashes, f.skin, male),
    eye(248, -1, f.open, f.eyes, lashes, f.skin, male),
    `<path d="M198 268L206 276L197 279" fill="none" ${line(4)}/>`,
    under,
    MOUTH[f.mouth],
    f.hair.browsUnder && `<path d="${brows}" fill="none" ${line(browWidth)}/>`,
    f.hair.front && `<path d="${f.hair.front}" fill="${f.hairColor}" ${line(6)}/>`,
    f.hair.extra,
    f.front,
    !f.hair.browsUnder && `<path d="${brows}" fill="none" ${line(browWidth + 6, f.skin)}/>`,
    !f.hair.browsUnder && `<path d="${brows}" fill="none" ${line(browWidth)}/>`,
    over,
    f.sweat && `<path d="M300 176Q284 204 300 212Q318 206 300 176Z" fill="#fff" ${line(5)}/>`,
    f.over,
  ]
    .filter(Boolean)
    .join("");
  return `${f.bg ?? ""}<g class="breathe">${parts}</g>`;
}
