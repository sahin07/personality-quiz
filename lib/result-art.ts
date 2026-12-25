import backgrounds from "@/data/result-backgrounds.json";
import { BLACK, drawFigure, GREY, HAIR, LIGHT, line, RED, type Brows, type Eyes, type Figure, type Mouth, type Who } from "./figure";

/** Quiz results that have a boy, girl, man and woman version. The neutral version is the original drawing. */
export type Version = "girl" | "boy" | "woman" | "man";
export const VERSIONS: { id: Version; name: string }[] = [
  { id: "girl", name: "Girl" },
  { id: "boy", name: "Boy" },
  { id: "woman", name: "Woman" },
  { id: "man", name: "Man" },
];

const mirror = (svg: string) => `${svg}<g transform="translate(400 0) scale(-1 1)">${svg}</g>`;
const path = (d: string, fill: string, width = 6, stroke = BLACK) => `<path d="${d}" fill="${fill}" ${line(width, stroke)}/>`;

// ---- Props

const ears = {
  fox: mirror(path("M120 122L94 26L178 92Z", RED, 7) + path("M122 104L106 54L154 90Z", "#fff", 0)),
  cat: mirror(path("M122 118L110 34L180 88Z", BLACK, 7) + path("M126 104L120 58L160 88Z", RED, 0)),
  wolf: mirror(path("M118 120L98 18L174 84Z", GREY, 7) + path("M122 104L110 48L154 84Z", BLACK, 0)),
  rabbit: path("M156 100Q126 -14 152 -40Q186 -16 180 92Z", "#fff", 7) + path("M160 84Q144 4 154 -20Q170 0 168 84Z", RED, 0) +
    path("M220 92Q226 -10 262 -26Q300 -10 248 100Z", "#fff", 7) + path("M228 84Q234 6 258 -8Q276 6 240 86Z", RED, 0),
  bear: mirror(`<circle cx="124" cy="86" r="32" fill="${BLACK}" ${line(7)}/><circle cx="124" cy="86" r="15" fill="${RED}"/>`),
  lion: mirror(`<circle cx="116" cy="98" r="24" fill="${LIGHT}" ${line(6)}/><circle cx="116" cy="98" r="11" fill="${GREY}"/>`),
  owl: mirror(path("M126 108L104 44L164 86Z", BLACK, 6)),
};

const horns = (fill: string) => mirror(path("M140 98Q112 72 120 30Q144 58 160 86Z", fill, 6));
const heart = (x: number, y: number, s: number) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -6C-12 -26 -38 -12 -24 10L0 30L24 10C38 -12 12 -26 0 -6Z" fill="${RED}" ${line(3)}/>`;
const flower = (x: number, y: number) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-14" rx="10" ry="14" transform="rotate(${a})" fill="#fff" ${line(4)}/>`).join("")}<circle r="8" fill="${RED}" ${line(4)}/></g>`;
const crown = `<path d="M146 72L156 34L180 58L200 22L220 58L244 34L254 72Z" fill="${RED}" ${line(6)}/><circle cx="200" cy="52" r="7" fill="#fff" ${line(3)}/>`;
const tinyCrown = `<path d="M262 88L268 62L282 78L294 56L304 80L316 66L318 94Z" fill="${RED}" ${line(5)}/>`;
const ribbons = mirror(path("M108 108L70 84L76 128ZM108 108L134 76L144 116Z", BLACK, 5));
const fin = path("M180 88Q182 14 262 14Q230 48 242 96Z", GREY, 7);
const whiskers = `<path d="M92 262L138 270M92 286L138 280M308 262L262 270M308 286L262 280" fill="none" ${line(4)}/>`;
const foxCheeks = `<path d="M116 268L140 262M116 280L140 276M284 268L260 262M284 280L260 276" fill="none" ${line(5, RED)}/>`;
const owlRings = mirror(`<circle cx="152" cy="226" r="54" fill="${LIGHT}" ${line(6)}/>`) + `<path d="M200 250L212 268L200 286L188 268Z" fill="${RED}" ${line(5)}/>`;
const lionNose = `<path d="M186 262H214L200 280Z" fill="${GREY}" ${line(5)}/>`;
const bearNose = `<ellipse cx="200" cy="270" rx="18" ry="12" fill="${BLACK}"/>`;
const dolphinCheeks = mirror(`<path d="M118 268Q130 258 142 268" fill="none" ${line(5, RED)}/>`);
const feathers = (() => {
  const one = (a: number) =>
    `<g transform="rotate(${a} 200 250)"><path d="M200 250V82" ${line(6)}/><ellipse cx="200" cy="74" rx="30" ry="40" fill="#fff" ${line(6)}/><ellipse cx="200" cy="80" rx="18" ry="24" fill="${RED}" ${line(4)}/><circle cx="200" cy="84" r="8" fill="${BLACK}"/></g>`;
  return [-80, -54, -27, 0, 27, 54, 80].map(one).join("");
})();
const topHat = `<path d="M124 100Q200 84 276 100L270 116Q200 102 130 116Z" fill="${BLACK}" ${line(6)}/><path d="M146 102V24Q200 12 254 24V102Z" fill="${BLACK}" ${line(6)}/><path d="M146 84Q200 74 254 84V100Q200 90 146 100Z" fill="${RED}"/>`;
const monocle = `<circle cx="248" cy="226" r="40" fill="none" ${line(7)}/><path d="M282 246Q300 300 290 360" fill="none" ${line(4)}/>`;
const snake =
  path("M70 420Q60 360 110 352Q170 344 200 372Q236 396 286 360Q320 330 320 290", "none", 26) +
  path("M70 420Q60 360 110 352Q170 344 200 372Q236 396 286 360Q320 330 320 290", "none", 16, "#fff") +
  [[96, 356], [140, 350], [180, 362], [226, 384], [270, 368], [306, 330]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${RED}"/>`).join("") +
  `<ellipse cx="322" cy="272" rx="20" ry="26" fill="#fff" ${line(6)}/><circle cx="314" cy="266" r="4" fill="${RED}"/><circle cx="330" cy="266" r="4" fill="${RED}"/><path d="M322 298V312M322 312L314 320M322 312L330 320" ${line(4, RED)}/>`;
const donut = `<g transform="translate(318 362)"><circle r="46" fill="${RED}" ${line(7)}/><circle r="16" fill="#fff" ${line(6)}/>${[[-24, -28, 30], [22, -30, -40], [30, 10, 70], [-32, 14, 10], [0, 32, 60]].map(([x, y, a]) => `<rect x="${x - 7}" y="${y - 2.5}" width="14" height="5" rx="2" fill="#fff" transform="rotate(${a} ${x} ${y})"/>`).join("")}</g>`;
const crumbs = `<g fill="${BLACK}"><circle cx="232" cy="318" r="3"/><circle cx="242" cy="326" r="2.5"/><circle cx="160" cy="320" r="2.5"/></g>`;
const angerMark = `<g transform="translate(300 116)" fill="none" ${line(7, RED)}><path d="M-22 -8Q-8 -8 -8 -22M8 -22Q8 -8 22 -8M22 8Q8 8 8 22M-8 22Q-8 8 -22 8"/></g>`;
const flames = path("M60 420Q30 300 76 230Q70 170 110 140Q104 80 150 60Q170 20 200 0Q230 20 250 60Q296 80 290 140Q330 170 324 230Q370 300 340 420Z", RED, 8);
const nightcap = `<path d="M96 150Q90 60 200 44Q300 52 330 140Q370 210 350 250Q330 170 300 150Z" fill="${RED}" ${line(7)}/><path d="M90 156Q200 112 310 156L306 172Q200 132 94 172Z" fill="#fff" ${line(6)}/><circle cx="350" cy="256" r="20" fill="#fff" ${line(6)}/>`;
const zzz = `<text x="44" y="98" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="64" fill="${RED}">Z</text><text x="62" y="146" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="38" fill="${RED}">z</text>`;
const hearts = heart(64, 90, 1.1) + heart(342, 70, 0.9) + heart(334, 170, 0.7);
const sparkle = (x: number, y: number) => `<path d="M${x} ${y - 20}L${x + 6} ${y - 6}L${x + 20} ${y}L${x + 6} ${y + 6}L${x} ${y + 20}L${x - 6} ${y + 6}L${x - 20} ${y}L${x - 6} ${y - 6}Z" fill="#fff" ${line(4)}/>`;

// ---- Props for career, Type A to D, and hero or villain

const LETTERS: Record<string, string> = {
  A: "M327 393L340 363L353 393M332 383H348",
  B: "M331 363V393H343Q353 393 353 385Q353 378 343 378H331M331 363H342Q350 363 350 370Q350 378 342 378",
  C: "M353 369Q348 363 340 363Q328 363 328 378Q328 393 340 393Q348 393 353 387",
  D: "M331 363V393H340Q353 393 353 378Q353 363 340 363Z",
};
const badge = (letter: string) => `<circle cx="340" cy="378" r="28" fill="${RED}" ${line(6)}/><path d="${LETTERS[letter]}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const goggles = `<path d="M104 120Q200 96 296 120" fill="none" ${line(10)}/>` + mirror(`<circle cx="160" cy="114" r="30" fill="${LIGHT}" ${line(7)}/><path d="M146 104L162 128M160 100L176 124" ${line(4, "#fff")}/>`);
const wrench = path("M292 420L314 334Q290 316 302 292L318 310L336 304L332 280Q358 288 358 316Q356 342 334 346L316 420Z", GREY, 7);
const fedora = `<path d="M122 118Q118 34 200 30Q282 34 278 118Z" fill="${GREY}" ${line(7)}/><path d="M124 96Q200 80 276 96V116Q200 100 124 116Z" fill="${BLACK}"/><path d="M60 124Q200 84 340 124Q312 146 200 136Q88 146 60 124Z" fill="${GREY}" ${line(7)}/>`;
const magnifier = `<path d="M112 384L156 420" ${line(16)}/><circle cx="84" cy="352" r="36" fill="#fff" fill-opacity=".6" ${line(8)}/><path d="M66 340Q72 326 86 322" fill="none" ${line(5)}/>`;
const beret = `<path d="M92 120Q96 40 220 40Q332 46 322 118Q250 96 92 120Z" fill="${RED}" ${line(7)}/><path d="M214 42L222 14" ${line(6)}/>`;
const brush = `<path d="M296 420L346 316" ${line(16, "#fff")}/><path d="M296 420L346 316" ${line(8)}/><path d="M340 322L360 286Q376 300 356 330Z" fill="${RED}" ${line(5)}/>`;
const paint = `<path d="M262 278Q276 266 292 278Q280 292 262 278Z" fill="${RED}"/>`;
const heartPillow = `<g transform="translate(84 360) scale(2.1)">${`<path d="M0 -6C-12 -26 -38 -12 -24 10L0 30L24 10C38 -12 12 -26 0 -6Z" fill="#fff" ${line(3)}/>`}<circle cx="-7" cy="2" r="2.4" fill="${RED}"/><circle cx="7" cy="2" r="2.4" fill="${RED}"/><path d="M-7 10Q0 16 7 10" fill="none" ${line(2.4, RED)}/></g>`;
const megaphone = `<g transform="translate(-34 0)"><path d="M282 372L356 300L376 404Z" fill="#fff" ${line(7)}/><path d="M282 372L300 420" ${line(12, RED)}/><path d="M384 312L398 300M388 352L404 352" ${line(6, RED)}/></g>`;
const clipboard = `<rect x="22" y="296" width="78" height="110" rx="6" fill="#fff" ${line(7)}/><rect x="44" y="286" width="34" height="20" fill="${RED}" ${line(5)}/><path d="M36 332L44 340L56 326M36 362L44 370L56 356M64 336H88M64 366H88" fill="none" ${line(5)}/>`;
const headset = `<path d="M92 214Q80 46 200 44Q320 46 308 214" fill="none" ${line(10, RED)}/><rect x="76" y="194" width="32" height="56" rx="12" fill="${BLACK}"/><rect x="292" y="194" width="32" height="56" rx="12" fill="${BLACK}"/><path d="M300 246Q300 300 236 306" fill="none" ${line(6)}/><circle cx="230" cy="306" r="8" fill="${RED}" ${line(4)}/>`;
const stopwatch = `<circle cx="74" cy="368" r="36" fill="#fff" ${line(7)}/><rect x="66" y="318" width="16" height="14" fill="${BLACK}"/><path d="M74 368V346M74 368L90 378" ${line(6, RED)}/>`;
const sunglasses = `<path d="M104 196H196Q200 254 150 256Q102 256 104 196ZM204 196H296Q298 256 250 256Q200 254 204 196Z" fill="${BLACK}" ${line(6)}/><path d="M196 206H204" ${line(7)}/><path d="M126 210L146 236M226 210L246 236" ${line(6, "#fff")}/>`;
const pencilBun = `<path d="M150 54L262 20" ${line(10)}/><path d="M150 54L262 20" ${line(5, "#fff")}/><path d="M262 20L278 16L266 28Z" fill="${RED}"/>`;
const ruler = `<g transform="rotate(-14 64 360)"><rect x="34" y="296" width="60" height="124" fill="#fff" ${line(7)}/><path d="M34 316H52M34 336H60M34 356H52M34 376H60M34 396H52" ${line(4)}/></g>`;
const mug = `<path d="M34 334H96V398Q96 416 78 416H52Q34 416 34 398Z" fill="#fff" ${line(7)}/><path d="M96 350Q118 352 116 372Q114 390 96 388" fill="none" ${line(7)}/><path d="M65 358C58 348 46 356 52 366L65 378L78 366C84 356 72 348 65 358Z" fill="${RED}"/><path d="M52 318Q44 306 54 296M70 318Q62 304 72 292" fill="none" ${line(4)}/>`;
const scarf = `<path d="M148 346Q200 378 252 346L266 376Q200 412 134 376Z" fill="${RED}" ${line(6)}/><path d="M168 360L162 388M196 368V398M226 362L234 390" ${line(5, "#fff")}/>`;
const heroMask = `<path d="M96 204Q200 176 304 204L300 254Q250 264 200 246Q150 264 100 254Z" fill="${RED}" ${line(6)}/>`;
const cape = path("M30 420Q50 320 140 318H260Q350 320 370 420Z", RED, 7);
const chestStar = `<path d="M200 380L207 398L226 398L211 409L217 420H183L189 409L174 398L193 398Z" fill="#fff" ${line(4)}/>`;
const starBand = `<path d="M104 152Q200 118 296 152L294 172Q200 140 106 172Z" fill="${RED}" ${line(6)}/><path d="M200 124L207 140L224 141L211 152L215 169L200 160L185 169L189 152L176 141L193 140Z" fill="#fff" ${line(4)}/>`;
const straps = path("M96 420V350H120V420ZM280 420V350H304V420Z", RED, 6);
const villainCollar = path("M50 420L84 240L166 336H234L316 240L350 420Z", RED, 8);
const staff = `<path d="M346 420V150" ${line(16)}/><path d="M346 420V150" ${line(8, "#6B4630")}/><circle cx="346" cy="134" r="26" fill="${RED}" ${line(7)}/><circle cx="338" cy="126" r="7" fill="#fff"/>`;
const longBeard = `<path d="M118 252Q112 370 200 410Q288 370 282 252Q262 304 200 300Q138 304 118 252Z" fill="#fff" ${line(7)}/><path d="M176 330V370M200 336V384M224 330V370" ${line(4)}/><path d="M160 292Q180 276 200 290Q220 276 240 292Q222 306 200 298Q178 306 160 292Z" fill="#fff" ${line(5)}/>`;
const roundGlasses = mirror(`<circle cx="152" cy="226" r="40" fill="none" ${line(6)}/>`) + `<path d="M192 222H208" ${line(6)}/>`;

// ---- Props for RPG class and texting style, taken from the original drawings
const B3 = {
  "warrior": { front: "<path d=\"M92 170Q86 50 200 42Q314 50 308 170L282 160Q276 112 200 110Q124 112 118 160Z\" fill=\"#B9B9C1\" stroke=\"#0B0B0D\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M188 110L192 30Q200 4 208 30L212 110Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"6\" stroke-linejoin=\"round\"/>", face: "<path d=\"M240 246L276 288M248 284L270 252\" fill=\"none\" stroke=\"#E5092F\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", over: "<g transform=\"translate(322 320) rotate(16)\"><path d=\"M-12 60V-90L0 -118L12 -90V60Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"7\" stroke-linejoin=\"round\"/><path d=\"M-36 56H36V74H-36Z\" fill=\"#0B0B0D\" stroke=\"#0B0B0D\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-8 74H8V120H-8Z\" fill=\"#B9B9C1\" stroke=\"#0B0B0D\" stroke-width=\"6\" stroke-linejoin=\"round\"/></g>" },
  "mage": { front: "<path d=\"M110 112L176 -30Q214 10 240 -6Q238 40 290 112Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M50 122Q200 70 350 122Q330 144 200 124Q70 144 50 122Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M196 46L201 59L215 60L205 69L208 82L196 75L184 82L187 69L177 60L191 59Z\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\" stroke-linejoin=\"round\"/>", over: "<g transform=\"translate(86 350)\"><circle r=\"42\" fill=\"#DCDCE0\" stroke=\"#fff\" stroke-width=\"7\"/><path d=\"M0 -22L6 -8L21 -7L9 3L13 18L0 10L-13 18L-9 3L-21 -7L-6 -8Z\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\" stroke-linejoin=\"round\"/></g>" },
  "rogue": { behind: "<path d=\"M40 420Q20 60 200 26Q380 60 360 420Z\" fill=\"#0B0B0D\" stroke=\"#0B0B0D\" stroke-width=\"8\" stroke-linejoin=\"round\"/>", front: "<path d=\"M110 262Q200 290 290 262Q288 320 250 340L200 360L150 340Q112 320 110 262Z\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"7\" stroke-linejoin=\"round\"/><path d=\"M106 160Q110 72 200 66Q290 72 294 160L318 150Q306 40 200 34Q94 40 82 150Z\" fill=\"#0B0B0D\"/>", over: "<g transform=\"translate(96 366) rotate(-34)\"><path d=\"M-9 10V-52L0 -72L9 -52V10Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"6\" stroke-linejoin=\"round\"/><path d=\"M-24 8H24V20H-24Z\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-7 20H7V52H-7Z\" fill=\"#0B0B0D\" stroke=\"#0B0B0D\" stroke-width=\"4\" stroke-linejoin=\"round\"/></g>" },
  "healer": { front: "<ellipse cx=\"106\" cy=\"130\" rx=\"18\" ry=\"9\" transform=\"rotate(-60 106 130)\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\"/><ellipse cx=\"128\" cy=\"98\" rx=\"18\" ry=\"9\" transform=\"rotate(-38 128 98)\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\"/><ellipse cx=\"162\" cy=\"76\" rx=\"18\" ry=\"9\" transform=\"rotate(-18 162 76)\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\"/><ellipse cx=\"200\" cy=\"68\" rx=\"18\" ry=\"9\" transform=\"rotate(0 200 68)\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\"/><ellipse cx=\"238\" cy=\"76\" rx=\"18\" ry=\"9\" transform=\"rotate(18 238 76)\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\"/><ellipse cx=\"272\" cy=\"98\" rx=\"18\" ry=\"9\" transform=\"rotate(38 272 98)\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\"/><ellipse cx=\"294\" cy=\"130\" rx=\"18\" ry=\"9\" transform=\"rotate(60 294 130)\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"5\"/>", over: "<g transform=\"translate(318 340)\"><path d=\"M-14 -60H14V-40L34 10Q42 56 0 58Q-42 56 -34 10L-14 -40Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"7\" stroke-linejoin=\"round\"/><path d=\"M-30 12H30Q36 50 0 52Q-36 50 -30 12Z\" fill=\"#E5092F\"/><path d=\"M-18 -74H18V-56H-18Z\" fill=\"#0B0B0D\" stroke=\"#0B0B0D\" stroke-width=\"4\" stroke-linejoin=\"round\"/></g>" },
  "bard": { front: "<path d=\"M92 108Q110 30 230 34Q312 42 316 108Q200 66 92 108Z\" fill=\"#0B0B0D\" stroke=\"#0B0B0D\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M270 60Q330 -10 360 20Q350 70 286 78Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"6\" stroke-linejoin=\"round\"/>", over: "<g transform=\"translate(300 360) rotate(24)\"><ellipse rx=\"50\" ry=\"60\" fill=\"#B9B9C1\" stroke=\"#0B0B0D\" stroke-width=\"8\"/><circle cy=\"-6\" r=\"17\" fill=\"#0B0B0D\"/><path d=\"M-9 -54H9V-150H-9Z\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"6\" stroke-linejoin=\"round\"/><path d=\"M-5 -140V30M5 -140V30\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M54 240V190L88 180V230\" fill=\"none\" stroke=\"#0B0B0D\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"46\" cy=\"242\" rx=\"13\" ry=\"10\" fill=\"#0B0B0D\"/><ellipse cx=\"80\" cy=\"232\" rx=\"13\" ry=\"10\" fill=\"#0B0B0D\"/>" },
  "ranger": { front: "<path d=\"M96 120Q120 30 220 34Q300 40 350 112Q220 84 96 120Z\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M128 92Q96 40 112 6Q144 30 150 80Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"6\" stroke-linejoin=\"round\"/>", over: "<path d=\"M66 250Q10 340 66 430\" fill=\"none\" stroke=\"#0B0B0D\" stroke-width=\"22\" stroke-linecap=\"round\"/><path d=\"M66 250Q10 340 66 430\" fill=\"none\" stroke=\"#E5092F\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M66 250V430\" stroke=\"#0B0B0D\" stroke-width=\"5\"/>" },
  "novelist": { front: "<circle cx=\"152\" cy=\"226\" r=\"46\" fill=\"none\" stroke=\"#E5092F\" stroke-width=\"8\"/><g transform=\"translate(400 0) scale(-1 1)\"><circle cx=\"152\" cy=\"226\" r=\"46\" fill=\"none\" stroke=\"#E5092F\" stroke-width=\"8\"/></g>", over: "<g transform=\"translate(252 262)\"><path d=\"M0 0H124V104H56L31 122V104H0Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"7\" stroke-linejoin=\"round\"/><path d=\"M16 20H108\" stroke=\"#0B0B0D\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M16 38H98\" stroke=\"#0B0B0D\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M16 56H108\" stroke=\"#0B0B0D\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M16 74H70\" stroke=\"#0B0B0D\" stroke-width=\"7\" stroke-linecap=\"round\"/></g>" },
  "ghoster": { behind: "<path d=\"M76 420V190Q80 46 200 40Q320 46 324 190V420L290 392L256 420L228 392L200 420L172 392L144 420L110 392Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"8\" stroke-linejoin=\"round\"/>", over: "<g transform=\"translate(316 330) rotate(12)\"><g transform=\"translate(0 0) rotate(0)\"><rect x=\"-32\" y=\"-56\" width=\"64\" height=\"112\" rx=\"10\" fill=\"#0B0B0D\" stroke=\"#fff\" stroke-width=\"5\"/><rect x=\"-23\" y=\"-42\" width=\"46\" height=\"80\" fill=\"#fff\"/><path d=\"M-12 -8H12M-12 8H12\" fill=\"none\" stroke=\"#B9B9C1\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></g><circle cx=\"346\" cy=\"268\" r=\"26\" fill=\"#E5092F\" stroke=\"#fff\" stroke-width=\"5\"/><path d=\"M336 260V276M346 260V276M356 260V276\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>" },
  "meme-machine": { behind: "<path d=\"M86 300L58 262L84 250L48 200L82 190L56 130L98 128L92 70L140 86L160 34L200 70L246 30L258 84L310 68L304 126L346 130L320 188L354 202L318 250L344 264L314 300Z\" fill=\"#fff\" stroke=\"#0B0B0D\" stroke-width=\"8\" stroke-linejoin=\"round\"/>", front: "<path d=\"M104 206H190V226H180V236H170V246H130V236H116V226H104ZM210 206H296V226H284V236H270V246H230V236H220V226H210Z\" fill=\"#0B0B0D\"/><path d=\"M186 206H214V216H186Z\" fill=\"#0B0B0D\"/><path d=\"M120 216L134 230M228 216L242 230\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", over: "<g transform=\"translate(88 346) rotate(-14)\"><rect x=\"-32\" y=\"-56\" width=\"64\" height=\"112\" rx=\"10\" fill=\"#0B0B0D\" stroke=\"#fff\" stroke-width=\"5\"/><rect x=\"-23\" y=\"-42\" width=\"46\" height=\"80\" fill=\"#fff\"/><path d=\"M-12 -20Q-8 -26 -4 -20M4 -20Q8 -26 12 -20\" fill=\"none\" stroke=\"#0B0B0D\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-14 0Q0 22 14 0\" fill=\"none\" stroke=\"#E5092F\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>" },
  "instant-replier": { behind: "<path d=\"M92 300Q44 262 60 210Q66 232 80 236Q40 176 78 112Q80 140 98 148Q82 76 136 30Q134 62 152 74Q164 22 214 4Q202 40 222 62Q250 46 254 22Q286 64 278 104Q300 96 306 74Q338 128 318 180Q334 178 344 164Q352 236 308 300Z\" fill=\"#E5092F\" stroke=\"#0B0B0D\" stroke-width=\"8\" stroke-linejoin=\"round\"/>", over: "<g transform=\"translate(316 338) rotate(12)\"><rect x=\"-32\" y=\"-56\" width=\"64\" height=\"112\" rx=\"10\" fill=\"#0B0B0D\" stroke=\"#fff\" stroke-width=\"5\"/><rect x=\"-23\" y=\"-42\" width=\"46\" height=\"80\" fill=\"#fff\"/><path d=\"M4 -28L-14 4H0L-4 30L14 -6H0Z\" fill=\"#E5092F\"/></g><path d=\"M356 250L372 232\" fill=\"none\" stroke=\"#E5092F\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M372 282L394 274\" fill=\"none\" stroke=\"#E5092F\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>" },
};

const miniGhost = `<g transform="translate(4 112) scale(.26) rotate(-10 200 230)"><path d="M76 420V190Q80 46 200 40Q320 46 324 190V420L290 392L256 420L228 392L200 420L172 392L144 420L110 392Z" fill="#fff" stroke="${BLACK}" stroke-width="20" stroke-linejoin="round"/><ellipse cx="160" cy="200" rx="18" ry="26" fill="${BLACK}"/><ellipse cx="240" cy="200" rx="18" ry="26" fill="${BLACK}"/><ellipse cx="200" cy="280" rx="22" ry="28" fill="${BLACK}"/></g>`;

// ---- Props for the dog, cat and bird quizzes

const BROWN = "#6B4630";
const floppyEars = (fill: string) => mirror(path("M120 116Q70 136 78 236Q98 254 126 224Q142 172 142 124Z", fill, 7));
const pointyEars = (fill: string, inner: string) => mirror(path("M120 124L104 26L180 88Z", fill, 7) + path("M126 108L116 54L162 90Z", inner, 0));
const foldEars = (fill: string) => mirror(path("M114 120Q92 96 104 72Q140 64 162 96Z", fill, 6));
const bigEars = (fill: string) => mirror(path("M126 132L34 36L174 96Z", fill, 7) + path("M128 116L68 60L158 100Z", RED, 0));
const catEars = (fill: string, inner: string) => mirror(path("M122 118L110 34L180 88Z", fill, 7) + path("M126 104L120 58L160 88Z", inner, 0));
const tuftEars = (fill: string) => catEars(fill, LIGHT) + mirror(`<path d="M110 34L104 6M110 34L118 8" fill="none" ${line(5)}/>`);
const dogNose = `<ellipse cx="200" cy="264" rx="15" ry="10" fill="${BLACK}"/><ellipse cx="195" cy="260" rx="5" ry="3" fill="#fff"/>`;
const tennisBall = `<g transform="translate(330 368)"><circle r="36" fill="#fff" ${line(7)}/><path d="M-26 -22Q0 0 -26 24M26 -22Q0 0 26 24" fill="none" ${line(6, RED)}/></g>`;
const frisbee = `<g transform="rotate(-18 82 356)"><ellipse cx="82" cy="356" rx="56" ry="20" fill="${RED}" ${line(7)}/><ellipse cx="82" cy="352" rx="30" ry="9" fill="none" ${line(4, "#fff")}/></g>`;
const flake = (x: number, y: number, r: number) => `<path transform="translate(${x} ${y})" d="M0 -${r}V${r}M-${r * 0.87} -${r / 2}L${r * 0.87} ${r / 2}M-${r * 0.87} ${r / 2}L${r * 0.87} -${r / 2}" ${line(5, "#fff")}/>`;
const snow = flake(54, 70, 18) + flake(350, 54, 14) + flake(344, 150, 10) + flake(46, 170, 11);
const bandana = path("M136 352Q200 372 264 352L246 376Q200 428 154 376Z", RED, 6) + `<path d="M178 372L200 404L222 372" fill="none" ${line(4, "#fff")}/>`;
const bubble = (dots = true) => `<g transform="translate(134 112) scale(.66)"><path d="M256 52H372Q386 52 386 66V118Q386 132 372 132H312L288 156L294 132H256Q242 132 242 118V66Q242 52 256 52Z" fill="#fff" ${line(6)}/>` + (dots ? [282, 314, 346].map((x) => `<circle cx="${x}" cy="92" r="8" fill="${RED}"/>`).join("") : "") + "</g>";
const ruff = (fill: string) => path("M92 380Q70 350 98 330Q104 300 140 306Q160 280 200 292Q240 280 260 306Q296 300 302 330Q330 350 308 380Z", fill, 7);
const tigerStripes = mirror(`<path d="M106 248L136 254M104 266L132 268M108 284L132 282" fill="none" ${line(6)}/>`);
const yarn = `<g transform="translate(80 368)"><circle r="38" fill="${RED}" ${line(7)}/><path d="M-30 -14Q0 -30 30 -10M-34 6Q0 -12 34 10M-24 26Q2 8 24 30" fill="none" ${line(4, "#fff")}/><path d="M30 24Q60 44 40 60" fill="none" ${line(5)}/></g>`;
const turtleneck = path("M132 350Q200 376 268 350L290 420H110Z", RED, 7) + `<path d="M148 362Q200 386 252 362" fill="none" ${line(5, "#fff")}/>`;
const crest = (fill: string, big = false) =>
  [-26, 0, 26].map((a) => `<path transform="rotate(${a} 200 110)" d="M200 110Q176 60 200 ${big ? 8 : 30}Q224 60 200 110Z" fill="${fill}" ${line(6)}/>`).join("");
const coin = `<g transform="translate(330 366)"><circle r="34" fill="#fff" ${line(7)}/><circle r="22" fill="none" ${line(4)}/><path d="M0 -12L4 -3L13 -3L6 3L8 12L0 7L-8 12L-6 3L-13 -3L-4 -3Z" fill="${RED}"/></g>`;
const blackFeather = `<g transform="rotate(30 62 110)"><path d="M62 170V54" ${line(5)}/><path d="M62 160Q34 110 62 50Q90 110 62 160Z" fill="${BLACK}" ${line(5)}/></g>`;
const wings = (fill: string) => mirror(path("M168 404Q84 404 10 300Q46 318 68 312Q26 282 16 238Q72 278 98 274Q76 246 74 214Q126 280 176 346Z", fill, 7) + `<path d="M60 300Q98 326 140 340M66 262Q104 300 150 320" fill="none" ${line(4, fill === BLACK ? GREY : BLACK)}/>`);
const smallWings = mirror(`<g class="flap">${path("M140 320Q70 300 40 230Q90 250 150 290Z", "#fff", 6)}</g><path d="M40 210L20 196M36 250L14 252" fill="none" ${line(5)}/>`);
const tux = path("M146 420Q140 372 200 360Q260 372 254 420Z", "#fff", 6) + `<g transform="translate(200 366)"><path d="M0 0L-26 -14V14ZM0 0L26 -14V14Z" fill="${RED}" ${line(5)}/><circle r="6" fill="${RED}" ${line(4)}/></g>`;
const fish = `<g transform="rotate(-24 82 370)"><path d="M40 370Q70 340 112 370Q70 400 40 370ZM112 370L136 352V388Z" fill="${GREY}" ${line(6)}/><circle cx="58" cy="366" r="4" fill="${BLACK}"/></g>`;
const bigFlower = `<g transform="translate(330 364) scale(1.6)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-14" rx="10" ry="14" transform="rotate(${a})" fill="${RED}" ${line(4)}/>`).join("")}<circle r="7" fill="#fff" ${line(3)}/></g>`;
const zoom = `<path d="M30 300H70M20 330H64M34 270H66" fill="none" ${line(6)}/>`;
const beakNose = `<path d="M192 258L208 258L200 274Z" fill="${RED}" ${line(4)}/>`;

// ---- Props for the aesthetic quiz

const blazer = mirror(path("M70 420Q84 362 160 346L200 420Z", BROWN, 6) + `<path d="M160 346L182 392L170 400" fill="none" ${line(5)}/>`);
const books = `<g transform="translate(20 318) scale(.92)">${[["#E5092F", 0, 0], [BROWN, -6, 26], [BLACK, 4, 52]].map(([c, x, y]) => `<rect x="${x}" y="${y}" width="96" height="26" rx="3" fill="${c}" ${line(5)}/><path d="M${Number(x) + 12} ${Number(y) + 8}H${Number(x) + 60}" ${line(3, "#fff")}/>`).join("")}<path d="M48 -6V-34" ${line(6)}/><path d="M48 -38Q40 -50 48 -62Q56 -50 48 -38Z" fill="${RED}" ${line(4)}/><rect x="36" y="-8" width="24" height="10" fill="#fff" ${line(4)}/></g>`;
const flowerCrownRed = B3.healer.front;
const basket = `<g transform="translate(316 352)"><path d="M-50 -6H50L40 52H-40Z" fill="#C89B5E" ${line(7)}/><path d="M-36 -6Q0 -60 36 -6" fill="none" ${line(7)}/><path d="M-42 14H42M-38 32H38" ${line(4)}/><ellipse cx="-10" cy="-12" rx="22" ry="12" fill="#E9C27A" ${line(5)}/><circle cx="20" cy="-14" r="10" fill="${RED}" ${line(4)}/></g>`;
const butterflyClips = [[134, 112, -20], [266, 112, 20]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0Q-18 -16 -20 2Q-18 14 0 4Q18 14 20 2Q18 -16 0 0Z" fill="${RED}" ${line(4)}/></g>`).join("");
const tintedShades = mirror(`<rect x="114" y="200" width="70" height="44" rx="20" fill="${RED}" fill-opacity=".55" ${line(6)}/>`) + `<path d="M184 216H216" ${line(6)}/>`;
const flipPhone = `<g transform="translate(320 330) rotate(12)"><rect x="-24" y="-36" width="48" height="96" rx="10" fill="${GREY}" ${line(7)}/><rect x="-14" y="-24" width="28" height="30" fill="#fff" ${line(4)}/><path d="M-24 12H24" ${line(4)}/><path d="M14 -36V-62" ${line(5)}/><circle cx="14" cy="-64" r="5" fill="${RED}"/></g>`;
const sparkles = [[52, 80, 16], [350, 70, 12], [60, 210, 10]].map(([x, y, r]) => `<path transform="translate(${x} ${y})" d="M0 -${r}Q2 -2 ${r} 0Q2 2 0 ${r}Q-2 2 -${r} 0Q-2 -2 0 -${r}Z" fill="#fff" ${line(3)}/>`).join("");
const whiteNeck = path("M150 348Q200 372 250 348L262 420H138Z", "#fff", 6);
const pot = `<g transform="translate(326 360)"><path d="M-26 0H26L20 50H-20Z" fill="#fff" ${line(6)}/><path d="M0 0V-46" ${line(5)}/><path d="M0 -24Q-26 -30 -28 -52Q-6 -50 0 -30ZM0 -36Q20 -46 24 -66Q4 -64 0 -44Z" fill="${BLACK}"/></g>`;
const beanie = `<path d="M104 140Q100 46 200 40Q300 46 296 140Z" fill="${GREY}" ${line(7)}/><path d="M98 128Q200 108 302 128V152Q200 132 98 152Z" fill="${BLACK}" ${line(6)}/><path d="M140 70V122M170 56V116M200 52V112M230 56V116M260 70V122" fill="none" ${line(4, "#8C8C94")}/>`;
const flannel = path("M108 420Q118 360 166 348L200 420L234 348Q282 360 292 420Z", RED, 6) + `<path d="M126 380H170M120 404H178M230 380H276M222 404H282M146 362V420M254 362V420" fill="none" ${line(4)}/>`;
const pick = `<g transform="translate(330 372) rotate(18)"><path d="M0 34Q-30 0 -24 -20Q0 -34 24 -20Q30 0 0 34Z" fill="${BLACK}" ${line(5)}/><path d="M-8 -8L8 8M8 -8L-8 8" ${line(4, "#fff")}/></g>`;
const bigBow = `<g transform="translate(262 70) rotate(18)"><path d="M0 0L-38 -24V24ZM0 0L38 -24V24Z" fill="${RED}" ${line(6)}/><circle r="10" fill="${RED}" ${line(5)}/></g>`;
const bunny = `<g transform="translate(78 360)"><path d="M-22 -34Q-34 -96 -14 -100Q0 -90 -6 -36M8 -36Q4 -92 22 -98Q38 -90 22 -34" fill="#fff" ${line(6)}/><circle r="40" fill="#fff" ${line(7)}/><circle cx="-12" cy="-6" r="5" fill="${BLACK}"/><circle cx="12" cy="-6" r="5" fill="${BLACK}"/><path d="M-6 8Q0 14 6 8" fill="none" ${line(4)}/><ellipse cx="-22" cy="8" rx="7" ry="4" fill="${RED}" opacity=".6"/><ellipse cx="22" cy="8" rx="7" ry="4" fill="${RED}" opacity=".6"/></g>`;
const boba = `<g transform="translate(332 360)"><path d="M-26 -30H26L20 54H-20Z" fill="#F6B8C8" ${line(6)}/><path d="M-30 -34H30" ${line(7)}/><path d="M6 -34L20 -76" ${line(8)}/>${[[-10, 36], [4, 42], [-2, 26], [12, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${BLACK}"/>`).join("")}</g>`;

// ---- Props for the anime quizzes (original designs, not from any series)

const plaster = `<g transform="translate(262 262) rotate(-20)"><rect x="-20" y="-8" width="40" height="16" rx="6" fill="#F3DCC8" ${line(4)}/><path d="M-4 -8V8M4 -8V8" ${line(2)}/></g>`;
const aura = [[40, 300, -30], [360, 300, 30], [30, 200, -14], [370, 200, 14]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 -40Q14 -10 0 0Q-14 10 0 40" fill="none" ${line(6, RED)}/>`).join("");
const highCollar = mirror(path("M70 420L94 270L170 346Z", BLACK, 7) + path("M100 296L160 350L92 410Z", RED, 0));
const bolt = `<path d="M334 296L300 352H326L304 410L360 340H332L352 296Z" fill="#fff" ${line(6)}/>`;
const teaCup = `<g transform="translate(316 368)"><path d="M-34 -16H34Q30 34 0 36Q-30 34 -34 -16Z" fill="#fff" ${line(7)}/><path d="M-26 -2H26" ${line(5, "#5E8C4A")}/><path d="M-10 -26Q-18 -40 -8 -52M10 -26Q2 -40 12 -52" fill="none" ${line(4)}/></g>`;
const haori = mirror(path("M70 420Q84 362 156 346L178 420Z", RED, 6) + `<path d="M96 386L120 370L132 392L108 406Z" fill="#fff" ${line(3)}/>`);
const onigiri = (x: number, y: number, a: number) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 -34Q8 -34 30 10Q36 24 22 26H-22Q-36 24 -30 10Q-8 -34 0 -34Z" fill="#fff" ${line(6)}/><rect x="-14" y="6" width="28" height="20" fill="${BLACK}"/></g>`;
const glint = mirror(`<path d="M128 214L150 196M136 230L164 206" fill="none" ${line(5, "#fff")}/>`);
const knight = `<g transform="translate(320 360)"><path d="M-30 50H30V36H-24Q-26 8 -12 -6Q-30 -10 -30 -24Q-14 -50 10 -52Q32 -40 30 0L26 36" fill="${BLACK}" ${line(6)}/><circle cx="2" cy="-30" r="4" fill="#fff"/><rect x="-36" y="46" width="72" height="12" fill="${BLACK}" ${line(5)}/></g>`;
const sweatDrop = `<path d="M318 120Q296 156 308 172Q326 182 334 160Q336 140 318 120Z" fill="#fff" ${line(5)}/>`;
const ramen = `<g transform="translate(316 366)"><path d="M-50 -10H50Q46 44 0 46Q-46 44 -50 -10Z" fill="${RED}" ${line(7)}/><path d="M-36 -10Q-20 -24 0 -12Q20 -24 36 -10" fill="none" ${line(5, "#E9C27A")}/><path d="M16 -14L46 -64M28 -12L58 -58" ${line(5)}/><circle cx="-18" cy="-12" r="9" fill="#fff" ${line(4)}/></g>`;
const bangs = [[52, 110], [80, 96]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(-12)"><rect x="-6" y="-34" width="12" height="40" rx="5" fill="${RED}" ${line(4)}/><circle cy="18" r="7" fill="${RED}" ${line(4)}/></g>`).join("");
const eyepatch = `<path d="M120 190Q200 160 300 150" fill="none" ${line(5)}/><path d="M228 194H294Q302 226 286 246Q262 260 238 246Q222 226 228 194Z" fill="#fff" ${line(6)}/><path d="M248 206L276 232M276 206L248 232" ${line(3, "#ccc")}/>`;
const darkFlame = `<g transform="translate(320 370)"><path d="M0 48Q-40 30 -26 -10Q-18 8 -8 4Q-22 -30 6 -60Q4 -28 22 -20Q30 -36 26 -50Q50 -14 34 24Q24 44 0 48Z" fill="${BLACK}" ${line(5)}/><path d="M0 34Q-18 22 -10 0Q-2 12 6 6Q4 -10 14 -22Q26 6 16 24Q10 32 0 34Z" fill="${RED}"/></g>`;
const fan = `<g transform="translate(316 380) rotate(-20)"><path d="M0 0L-60 -50Q0 -86 60 -50Z" fill="#fff" ${line(6)}/>${[-40, -20, 0, 20, 40].map((x) => `<path d="M0 0L${x * 1.2} -${70 - Math.abs(x) / 3}" ${line(3, RED)}/>`).join("")}<path d="M0 0V24" ${line(8)}/></g>`;
const rose = `<g transform="translate(72 360)"><path d="M0 0V60" ${line(5, "#3E6B34")}/><circle r="20" fill="#fff" ${line(5)}/><path d="M-10 -4Q0 -16 10 -4Q2 6 -6 2" fill="none" ${line(3, RED)}/></g>`;
const notebook = `<g transform="translate(70 360) rotate(-8)"><rect x="-40" y="-46" width="80" height="100" rx="4" fill="#fff" ${line(7)}/><path d="M-26 -24H26M-26 -6H26M-26 12H14M-26 30H20" ${line(4, GREY)}/><path d="M-40 -46V54" ${line(10, RED)}/></g><path d="M300 420L350 330" ${line(10)}/><path d="M300 420L350 330" ${line(5, "#E9C27A")}/>`;
const gakuran = mirror(path("M70 420Q84 362 160 344L196 420Z", BLACK, 6) + path("M150 352L176 360L190 420H170Z", RED, 0)) + [380, 404].map((y) => `<circle cx="200" cy="${y}" r="5" fill="#E9C27A" ${line(3)}/>`).join("");
const kitten = `<g transform="translate(316 372)"><path d="M-30 -20L-24 -50L-6 -32ZM30 -20L24 -50L6 -32Z" fill="${GREY}" ${line(5)}/><circle r="34" fill="${GREY}" ${line(6)}/><path d="M-14 -4Q-10 -10 -6 -4M6 -4Q10 -10 14 -4" fill="none" ${line(4)}/><path d="M-4 8L0 12L4 8" fill="none" ${line(3)}/></g>`;
const ahoge = `<path d="M200 54Q186 10 222 4Q206 22 214 50" fill="none" ${line(8)}/>`;
const qmark = (x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 -16Q-12 -32 2 -32Q16 -32 16 -18Q16 -8 2 -2V8" fill="none" ${line(9)}/><circle cx="2" cy="22" r="6" fill="${BLACK}"/></g>`;
const daze = qmark(330, 120, 1) + qmark(70, 150, 0.7) + `<g transform="translate(320 370) scale(1.4)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-12" rx="8" ry="12" transform="rotate(${a})" fill="#fff" ${line(4)}/>`).join("")}<circle r="6" fill="#E9C27A" ${line(3)}/></g>`;

// ---- Props for the fan quizzes (original designs: no real characters, crests or logos)

const robe = (a: string, b: string) => mirror(path("M60 420Q74 360 150 344L188 420Z", BLACK, 6)) + `<path d="M146 348Q200 372 254 348L262 372Q200 398 138 372Z" fill="${a}" ${line(5)}/><path d="M164 360L160 382M188 366V390M212 366V390M236 360L240 382" ${line(7, b)}/><path d="M230 372L250 420H226Z" fill="${a}" ${line(5)}/><path d="M232 392H246M236 408H250" ${line(5, b)}/>`;
const wand = `<path d="M296 420L356 318" ${line(9, BLACK)}/><path d="M296 420L356 318" ${line(4, "#8A5A3A")}/><path d="M360 300L364 312L376 314L366 322L370 334L360 326L350 334L354 322L344 314L356 312Z" fill="#fff" ${line(3)}/>`;
const lionCub = `<g transform="translate(80 362)"><path d="M46 0L33 9L40 23L24 24L23 40L9 33L0 46L-9 33L-23 40L-24 24L-40 23L-33 9L-46 0L-33 -9L-40 -23L-24 -24L-23 -40L-9 -33L0 -46L9 -33L23 -40L24 -24L40 -23L33 -9Z" fill="#C98A28" ${line(5)}/><circle cx="-20" cy="-22" r="9" fill="#F2C86B" ${line(4)}/><circle cx="20" cy="-22" r="9" fill="#F2C86B" ${line(4)}/><circle r="27" fill="#F2C86B" ${line(5)}/><path d="M-14 -8Q-10 -12 -6 -8M6 -8Q10 -12 14 -8" fill="none" ${line(4)}/><path d="M-7 4H7L0 11Z" fill="${BLACK}"/><path d="M0 11Q-6 18 -12 14M0 11Q6 18 12 14" fill="none" ${line(3)}/></g>`;
const badger = `<g transform="translate(78 366)"><path d="M-30 -24L-22 -42L-12 -28ZM30 -24L22 -42L12 -28Z" fill="${BLACK}" ${line(4)}/><ellipse rx="40" ry="34" fill="${GREY}" ${line(6)}/><path d="M-6 -34Q0 -10 -4 24H4Q0 -10 6 -34Z" fill="#fff"/><path d="M-30 -10Q-18 -16 -12 0Q-22 6 -30 -10ZM30 -10Q18 -16 12 0Q22 6 30 -10Z" fill="${BLACK}"/><circle cx="-18" cy="-4" r="3" fill="#fff"/><circle cx="18" cy="-4" r="3" fill="#fff"/><ellipse cy="20" rx="7" ry="5" fill="${BLACK}"/></g>`;
const eagleHead = `<g transform="translate(78 364)"><path d="M-38 30Q-44 -30 0 -38Q36 -34 40 0Q42 30 20 36Z" fill="#2E5AAC" ${line(6)}/><path d="M18 -10L52 0L22 14Z" fill="#E0A43A" ${line(4)}/><circle cx="6" cy="-12" r="6" fill="#fff" ${line(3)}/><circle cx="7" cy="-12" r="3" fill="${BLACK}"/><path d="M-30 6Q-12 0 -4 16M-26 20Q-10 16 0 28" fill="none" ${line(4, "#A9C0EA")}/></g>`;
const gem = `<g transform="translate(316 362)"><path d="M-36 -14L-20 -36H20L36 -14L0 40Z" fill="#fff" ${line(6)}/><path d="M-36 -14H36M-20 -36L-8 -14L0 40L8 -14L20 -36" fill="none" ${line(4)}/></g>`;
const hammer = `<g transform="translate(316 360) rotate(-18)"><path d="M0 60V-20" ${line(12)}/><path d="M0 60V-20" ${line(6, "#8A5A3A")}/><rect x="-40" y="-52" width="80" height="34" rx="4" fill="${GREY}" ${line(6)}/><path d="M-28 -40H-12M12 -30H28" ${line(4, "#fff")}/></g>`;
const circuit = `<g transform="translate(316 362)"><rect x="-40" y="-34" width="80" height="68" rx="6" fill="#3E6B34" ${line(6)}/><path d="M-26 -16H0V8H24M-26 16H-6M10 -20V-6H26" fill="none" ${line(4, "#E9C27A")}/>${[[-26, -16], [24, 8], [-26, 16], [26, -6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#E9C27A" ${line(2)}/>`).join("")}</g><path d="M300 318Q330 290 360 310" fill="none" ${line(5, RED)}/>`;
const net = `<g transform="translate(78 360)"><path d="M-44 -34L44 -34L30 42H-30Z" fill="none" ${line(6)}/><path d="M-30 -34L-20 42M-10 -34L-6 42M10 -34L6 42M30 -34L20 42M-40 -12H40M-36 12H36" fill="none" ${line(3)}/></g>`;
const wheat = `<g transform="translate(320 356)">${[-16, 0, 16].map((x) => `<path d="M${x} 60Q${x / 2} 0 ${x * 1.6} -40" fill="none" ${line(5, "#8A5A3A")}/>` + [0, 1, 2, 3].map((k) => `<ellipse cx="${x * 1.6 - (k * x) / 8}" cy="${-36 + k * 12}" rx="6" ry="10" fill="#E9C27A" ${line(3)}/>`).join("")).join("")}</g>`;
const apple = `<g transform="translate(80 370)"><path d="M0 -26Q-34 -40 -36 -4Q-34 34 0 30Q34 34 36 -4Q34 -40 0 -26Z" fill="${RED}" ${line(6)}/><path d="M0 -26Q2 -40 10 -48" fill="none" ${line(5)}/><path d="M6 -38Q22 -50 30 -38Q18 -30 6 -38Z" fill="#3E6B34" ${line(3)}/></g>`;
const lantern = `<g transform="translate(80 356)"><path d="M-12 -54Q0 -66 12 -54" fill="none" ${line(5)}/><rect x="-24" y="-48" width="48" height="12" fill="${BLACK}"/><path d="M-22 -36H22L18 30H-18Z" fill="#FFE29A" ${line(6)}/><path d="M0 -16Q-10 0 0 12Q10 0 0 -16Z" fill="${RED}"/><rect x="-24" y="30" width="48" height="12" fill="${BLACK}"/></g>`;
const coalSmudge = `<path d="M118 262Q132 252 146 264Q132 272 118 262Z" fill="#555" opacity=".7"/>`;
const cravat = `<path d="M176 350Q200 366 224 350L216 380Q200 392 184 380Z" fill="#fff" ${line(5)}/><path d="M190 382Q200 410 210 382" fill="#fff" ${line(5)}/>`;
const bubblesFloat = [[60, 120, 22], [96, 70, 14], [340, 150, 18], [70, 220, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".6" ${line(4)}/><path d="M${x - r / 2} ${y - r / 3}Q${x - r / 3} ${y - r / 1.6} ${x} ${y - r / 1.5}" fill="none" ${line(3, "#fff")}/>`).join("");
const desertSun = `<circle cx="340" cy="80" r="34" fill="#E9C27A" ${line(6)}/><path d="M290 150Q330 128 370 150" fill="none" ${line(5)}/>`;
const travelMap = `<g transform="translate(318 362) rotate(8)"><path d="M-44 -32L-14 -40L14 -32L44 -40V36L14 44L-14 36L-44 44Z" fill="#F3E3C0" ${line(6)}/><path d="M-14 -40V36M14 -32V44" ${line(3)}/><path d="M-30 20Q-10 0 10 4Q22 -10 30 -24" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="6 5"/><path d="M26 -30L34 -20M34 -30L26 -20" ${line(4, RED)}/></g>`;
const crystal = `<g transform="translate(316 360)"><path d="M0 -50L30 -10L0 46L-30 -10Z" fill="#DDEBFF" ${line(6)}/><path d="M-30 -10H30M0 -50V46" ${line(3)}/></g><path d="M66 368C48 340 18 360 30 384L66 412L102 384C114 360 84 340 66 368Z" fill="${RED}" ${line(5)}/>`;
const goldStar = `<path d="M318 330L330 358L360 360L336 378L344 408L318 390L292 408L300 378L276 360L306 358Z" fill="#E9C27A" ${line(6)}/>`;
const suit = mirror(path("M70 420Q84 362 160 346L200 420Z", "#fff", 6) + `<path d="M160 346L184 396L170 404" fill="none" ${line(5)}/>`);
const brokenChain = `<g transform="translate(318 352) rotate(-30)">${[0, 34].map((y) => `<rect x="-14" y="${y - 20}" width="28" height="40" rx="14" fill="none" ${line(8, GREY)}/><rect x="-14" y="${y - 20}" width="28" height="40" rx="14" fill="none" ${line(3)}/>`).join("")}<path d="M-6 -46L-14 -60M6 -46L14 -60" ${line(5, RED)}/></g>`;
const waves = `<path d="M24 120Q44 104 64 120T104 120M30 150Q50 134 70 150T110 150" fill="none" ${line(6, "#7FB3E6")}/>`;
const stripes = path("M108 420Q118 360 166 348Q200 372 234 348Q282 360 292 420Z", "#fff", 6) + `<path d="M114 400H286M122 380H278M150 360H250" fill="none" ${line(6, "#7FB3E6")}/>`;

// ---- Props for South Park, movie and TV quizzes (original designs)

const guitar = `<g transform="translate(316 370) rotate(28) scale(1.1)"><path d="M0 -20Q-30 -24 -30 6Q-34 30 -12 34Q0 50 14 34Q36 30 30 6Q30 -24 0 -20Z" fill="${RED}" ${line(6)}/><circle cy="8" r="8" fill="${BLACK}"/><rect x="-5" y="-90" width="10" height="72" fill="#8A5A3A" ${line(4)}/><rect x="-9" y="-104" width="18" height="16" rx="3" fill="${BLACK}"/></g>`;
const moneyBag = `<g transform="translate(316 366)"><path d="M-14 -40H14L8 -28Q44 -10 40 22Q36 46 0 46Q-36 46 -40 22Q-44 -10 -8 -28Z" fill="#E9C27A" ${line(6)}/><path d="M-16 -28H16" ${line(5)}/><path d="M10 0Q0 -8 -8 -2Q-14 6 0 10Q14 14 6 24Q-2 30 -12 22M0 -12V34" fill="none" ${line(5)}/></g><g transform="translate(74 376)"><circle r="26" fill="#C98A28" ${line(5)}/>${[[-10, -8], [8, -10], [2, 8], [-12, 10], [12, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${BROWN}"/>`).join("")}</g>`;
const dice = [[316, 366, 14], [354, 392, -18]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-22" y="-22" width="44" height="44" rx="8" fill="#fff" ${line(5)}/>${[[-10, -10], [10, 10], [0, 0]].map(([a2, b]) => `<circle cx="${a2}" cy="${b}" r="4" fill="${RED}"/>`).join("")}</g>`).join("");
const lollipop = `<path d="M320 420L334 330" ${line(7, "#fff")}/><path d="M320 420L334 330" ${line(3)}/><circle cx="338" cy="310" r="30" fill="#fff" ${line(6)}/><path d="M338 310m-18 0a18 18 0 1 0 18 -18a12 12 0 1 0 -12 12" fill="none" ${line(5, RED)}/>`;
const smiley = `<g transform="translate(76 374)"><circle r="26" fill="#E9C24A" ${line(5)}/><circle cx="-9" cy="-6" r="3.5" fill="${BLACK}"/><circle cx="9" cy="-6" r="3.5" fill="${BLACK}"/><path d="M-12 6Q0 18 12 6" fill="none" ${line(4)}/></g>`;
const sign = `<g transform="translate(320 330) rotate(6)"><path d="M0 90V20" ${line(9, "#8A5A3A")}/><rect x="-48" y="-40" width="96" height="64" fill="#fff" ${line(6)}/><path d="M-34 -22H34M-34 -6H20" ${line(7, RED)}/></g>`;
const blast = `<path d="M330 54L344 84L376 74L362 104L392 118L360 128L370 160L340 142L322 170L314 136L282 140L300 112L276 92L308 92Z" fill="#E9C27A" ${line(6)}/><path d="M330 92L338 108L354 106L344 120L352 134L336 128L326 142L322 126L306 124L318 114Z" fill="${RED}"/>`;
const bouquet = `<g transform="translate(316 366)"><path d="M-20 0L0 60L20 0Z" fill="#fff" ${line(5)}/>${[[-16, -10], [8, -16], [-2, -30], [18, -2], [-24, -28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${RED}" ${line(4)}/><circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join("")}</g>`;
const coffeeCup = `<g transform="translate(76 372)"><path d="M-22 -24H22L16 34H-16Z" fill="#fff" ${line(6)}/><rect x="-24" y="-34" width="48" height="12" rx="3" fill="${BLACK}"/><path d="M-19 0H19" ${line(8, BROWN)}/></g>`;
const blueprint = `<g transform="translate(318 362) rotate(-6)"><rect x="-46" y="-36" width="92" height="74" fill="#2E5AAC" ${line(6)}/><path d="M-32 -20H10V10H32M-32 20H-6M18 -24V-6" fill="none" ${line(3, "#fff")}/><circle cx="22" cy="18" r="8" fill="none" ${line(3, "#fff")}/><path d="M-50 -36Q-60 -10 -46 0" fill="none" ${line(5)}/></g>`;
const popcorn = `<g transform="translate(318 364)"><path d="M-30 -14H30L22 50H-22Z" fill="#fff" ${line(6)}/><path d="M-16 -14L-12 50M0 -14V50M16 -14L12 50" ${line(8, RED)}/>${[[-24, -20], [-8, -28], [10, -26], [24, -18], [0, -40], [-16, -38], [16, -38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#FFF4C8" ${line(3)}/>`).join("")}</g>`;
const torch = `<path d="M330 420L352 350" ${line(18)}/><path d="M344 360L378 270L300 300Z" fill="#FFE29A" opacity=".75"/><path d="M348 344L356 322" ${line(22, GREY)}/>`;
const firstAid = `<g transform="translate(76 374)"><rect x="-32" y="-24" width="64" height="48" rx="6" fill="#fff" ${line(6)}/><path d="M0 -14V14M-14 0H14" ${line(8, RED)}/></g>`;
const sweatband = `<path d="M104 150Q200 120 296 150L294 174Q200 146 106 174Z" fill="${RED}" ${line(6)}/>`;
const sportsBall = `<g transform="translate(320 368)"><circle r="38" fill="#E07A2E" ${line(7)}/><path d="M-38 0H38M0 -38V38M-28 -26Q-10 0 -28 26M28 -26Q10 0 28 26" fill="none" ${line(4)}/></g>`;
const pizza = `<g transform="translate(318 364) rotate(-10)"><path d="M-36 -36Q0 -50 36 -36L0 50Z" fill="#E9C27A" ${line(6)}/><path d="M-36 -36Q0 -50 36 -36L32 -26Q0 -38 -32 -26Z" fill="#C98A28"/>${[[-12, -18], [12, -14], [0, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${RED}"/>`).join("")}</g>`;
const partyHat = `<path d="M228 92L262 10L290 86Z" fill="${RED}" ${line(6)}/><path d="M244 56L272 52M236 74L282 70" ${line(5, "#fff")}/><circle cx="262" cy="10" r="10" fill="#E9C27A" ${line(4)}/>`;
const plainMug = `<g transform="translate(318 366)"><path d="M-28 -30H28V30Q28 42 16 42H-16Q-28 42 -28 30Z" fill="${BLACK}" ${line(6)}/><path d="M28 -14Q48 -12 46 8Q44 24 28 22" fill="none" ${line(7)}/><path d="M-10 -42Q-18 -54 -8 -66M10 -42Q2 -54 12 -66" fill="none" ${line(4)}/></g>`;
const laptop = `<g transform="translate(316 372)"><path d="M-46 -40H46V22H-46Z" fill="${GREY}" ${line(6)}/><path d="M-36 -30H36V14H-36Z" fill="#DDEBFF"/><path d="M-26 -18H10M-26 -6H24M-26 6H0" ${line(3, "#2E5AAC")}/><path d="M-56 22H56L48 36H-48Z" fill="${BLACK}"/></g>`;
const lunchbox = `<g transform="translate(316 370)"><rect x="-40" y="-26" width="80" height="58" rx="8" fill="${RED}" ${line(6)}/><path d="M-16 -26V-38H16V-26" fill="none" ${line(6)}/><path d="M-40 0H40" ${line(4)}/></g>`;
const pearls = `<path d="M150 352Q200 384 250 352" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="1 13" stroke-linecap="round"/><path d="M150 352Q200 384 250 352" fill="none" stroke="${BLACK}" stroke-width="15" stroke-dasharray="1 13" stroke-linecap="round" opacity=".25"/>`;
const phone = `<g transform="translate(322 360) rotate(14)"><rect x="-22" y="-40" width="44" height="80" rx="8" fill="${BLACK}" ${line(5)}/><rect x="-16" y="-32" width="32" height="56" fill="#fff"/><path d="M-8 -16H8M-8 -4H8" ${line(4, RED)}/><circle cx="12" cy="-28" r="7" fill="${RED}"/></g>`;
const loveLetter = `<g transform="translate(318 366) rotate(-8)"><rect x="-44" y="-30" width="88" height="60" fill="#fff" ${line(6)}/><path d="M-44 -30L0 6L44 -30" fill="none" ${line(5)}/><path d="M0 0C-8 -12 -24 -4 -16 8L0 20L16 8C24 -4 8 -12 0 0Z" fill="${RED}" ${line(3)}/></g>`;

// ---- Props for the superpower test (original designs: no real heroes, logos or emblems)

const powerSuit = path("M108 420Q118 360 166 348Q200 370 234 348Q282 360 292 420Z", RED, 6) + `<path d="M206 362L188 392H204L194 420L222 384H204L214 362Z" fill="#fff" ${line(4)}/>`;
const dumbbell = `<g transform="translate(320 366) rotate(-22)"><rect x="-46" y="-7" width="92" height="14" fill="${GREY}" ${line(5)}/><rect x="-62" y="-28" width="18" height="56" rx="4" fill="${BLACK}" ${line(5)}/><rect x="44" y="-28" width="18" height="56" rx="4" fill="${BLACK}" ${line(5)}/></g>`;
const cloud = (x: number, y: number, k: number) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-34 18Q-50 18 -48 2Q-46 -12 -30 -10Q-24 -28 -4 -26Q14 -24 18 -8Q34 -10 36 4Q36 18 22 18Z" fill="#fff" ${line(5)}/>`;
const skyClouds = cloud(66, 120, 1.3) + cloud(340, 90, 1) + cloud(330, 210, 0.8);
const psychicWaves = mirror(`<path d="M92 150Q64 206 92 262" fill="none" ${line(6, RED)}/><path d="M64 128Q26 206 64 284" fill="none" ${line(5, RED)}/><path d="M38 112Q-8 206 38 300" fill="none" ${line(4, RED)}/>`);
const thirdEye = `<g transform="translate(320 368)"><path d="M-46 0Q0 -40 46 0Q0 40 -46 0Z" fill="#fff" ${line(6)}/><circle r="16" fill="${RED}" ${line(5)}/><circle r="6" fill="${BLACK}"/></g>`;
const clockFace = `<g transform="translate(318 364)"><circle r="44" fill="#fff" ${line(7)}/>${[0, 90, 180, 270].map((a) => `<path transform="rotate(${a})" d="M0 -36V-26" ${line(5)}/>`).join("")}<path d="M0 0V-26M0 0L18 10" ${line(6, RED)}/><circle r="5" fill="${BLACK}"/></g>`;
const hourglass = `<g transform="translate(80 368)"><path d="M-26 -42H26M-26 42H26" ${line(8)}/><path d="M-18 -42Q-18 -8 0 0Q18 -8 18 -42ZM-18 42Q-18 8 0 0Q18 8 18 42Z" fill="#fff" ${line(5)}/><path d="M-11 34Q0 20 11 34Z" fill="${RED}"/><path d="M0 2V24" ${line(2, RED)}/></g>`;
const vanishFade = `<defs><linearGradient id="vanish-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".96"/></linearGradient></defs><rect x="0" y="262" width="400" height="158" fill="url(#vanish-fade)"/>`;
const vanishDots = [[70, 330], [110, 380], [300, 340], [334, 392], [200, 404]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="none" ${line(3, GREY)}/>`).join("") + sparkle(64, 120) + sparkle(340, 160);
const healPlus = [[66, 104, 1], [338, 84, 0.8], [344, 196, 0.6]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-8 -24H8V-8H24V8H8V24H-8V8H-24V-8H-8Z" fill="${RED}" ${line(4)}/>`).join("");
const healHeart = `<g transform="translate(320 366) scale(1.9)"><path d="M0 -6C-12 -26 -38 -12 -24 10L0 30L24 10C38 -12 12 -26 0 -6Z" fill="${RED}" ${line(3)}/><path d="M-4 -2H4V6H12V14H4V22H-4V14H-12V6H-4Z" fill="#fff"/></g>`;

// ---- Props for the Pokémon type test (original symbols only: no creatures, balls or logos)

const YELLOW = "#F5C400";
const flame = (x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -46Q30 -14 22 12Q18 34 0 36Q-18 34 -22 12Q-26 -6 -10 -20Q-8 -4 0 0Q6 -22 0 -46Z" fill="${RED}" ${line(5)}/><path d="M0 4Q12 16 8 26Q4 32 0 32Q-6 32 -8 26Q-10 16 0 4Z" fill="${YELLOW}"/></g>`;
const typeFlames = flame(62, 120, 1.3) + flame(342, 104, 1) + flame(330, 372, 1.5);
const drop = (x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -34Q24 -4 24 12Q24 32 0 32Q-24 32 -24 12Q-24 -4 0 -34Z" fill="#3B8FD9" ${line(5)}/><path d="M-10 10Q-10 20 -2 24" fill="none" ${line(4, "#fff")}/></g>`;
const waterDrops = drop(64, 116, 1.2) + drop(340, 92, 0.9) + drop(346, 200, 0.6) + `<path d="M0 404Q25 388 50 404T100 404T150 404T200 404T250 404T300 404T350 404T400 404V420H0Z" fill="#3B8FD9" ${line(5)}/>`;
const leaf = (x: number, y: number, r: number, k: number) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M0 -36Q28 -12 0 36Q-28 -12 0 -36Z" fill="#3FA34D" ${line(5)}/><path d="M0 -26V28" ${line(3)}/></g>`;
const leaves = leaf(64, 112, -30, 1.2) + leaf(338, 96, 25, 1) + leaf(330, 200, 60, 0.8) + leaf(84, 380, -60, 1.3) + leaf(318, 380, 50, 1.3);
const typeBolt = (x: number, y: number, k: number) => `<path transform="translate(${x} ${y}) scale(${k})" d="M6 -40L-18 4H0L-8 40L20 -6H2Z" fill="${YELLOW}" ${line(5)}/>`;
const bolts = typeBolt(62, 118, 1.4) + typeBolt(340, 96, 1.1) + typeBolt(334, 372, 1.5) + typeBolt(70, 380, 1.1);
const spoon = `<g transform="translate(322 360) rotate(28)"><ellipse cx="0" cy="-30" rx="16" ry="24" fill="${LIGHT}" ${line(5)}/><path d="M0 -6V48" ${line(9)}/><path d="M0 -6V48" ${line(4, LIGHT)}/></g>`;
const swirl = (x: number, y: number, k: number) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0Q8 -8 14 0Q20 14 2 18Q-18 20 -20 0Q-20 -24 4 -26Q30 -26 32 2" fill="none" ${line(5, "#B04FC7")}/>`;
const psychic = swirl(64, 118, 1.3) + swirl(338, 92, 1) + `<g fill="none" ${line(4, "#B04FC7")}><path d="M120 60Q200 30 280 60"/><path d="M140 42Q200 20 260 42"/></g>` + spoon;
const moon = `<path d="M330 64A44 44 0 1 0 374 124A36 36 0 1 1 330 64Z" fill="#fff" ${line(5)}/>`;

// ---- Props for the K-pop role quiz (generic stage gear only: no real idols, groups, logos or light sticks)

const headsetMic = `<path d="M94 230Q86 300 150 296" fill="none" ${line(6)}/><circle cx="156" cy="296" r="9" fill="${BLACK}"/>`;
const stageLights = mirror(`<g transform="translate(58 70) rotate(-25)"><rect x="-22" y="-14" width="44" height="28" rx="5" fill="${BLACK}" ${line(4)}/><circle cx="0" cy="18" r="12" fill="#FFF3B0" ${line(4)}/></g>`);
const leaderStar = `<g transform="translate(316 374)"><path d="M0 -30L9 -10L31 -8L14 7L19 29L0 18L-19 29L-14 7L-31 -8L-9 -10Z" fill="${RED}" ${line(5)}/></g>`;
const handMic = `<g transform="translate(316 360) rotate(-24)"><path d="M-9 0H9L5 58H-5Z" fill="${BLACK}" ${line(4)}/><circle cx="0" cy="-14" r="20" fill="${LIGHT}" ${line(5)}/><path d="M-12 -22L12 -6M-12 -6L12 -22" ${line(2, GREY)}/><rect x="-11" y="2" width="22" height="7" fill="${RED}"/></g>`;
const note = (x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M8 -28V10" ${line(5)}/><path d="M8 -28Q22 -22 24 -10" fill="none" ${line(5)}/><ellipse cx="0" cy="12" rx="11" ry="8" fill="${RED}" ${line(4)}/></g>`;
const notes = note(62, 110, 1.3) + note(340, 92, 1) + note(70, 220, 0.8);
const danceLines = mirror(`<path d="M60 150Q34 210 60 270" fill="none" ${line(6)}/><path d="M34 170Q16 210 34 250" fill="none" ${line(5)}/>`) + `<g transform="translate(318 378) rotate(-12)"><path d="M-34 10Q-34 -12 -14 -14L10 -6Q30 -2 34 10Z" fill="#fff" ${line(5)}/><path d="M-36 10H36V20H-36Z" fill="${RED}" ${line(4)}/></g>`;
const eqBars = `<g transform="translate(40 300) scale(1.3)">${[18, 40, 28, 52, 34].map((h, i) => `<rect x="${i * 14}" y="${60 - h}" width="10" height="${h}" fill="${i % 2 ? RED : BLACK}" ${line(3)}/>`).join("")}</g>`;
const chain = `<path d="M150 352Q200 392 250 352" fill="none" ${line(5, "#D9A400")}/><circle cx="200" cy="384" r="13" fill="#F5C400" ${line(4)}/>`;
const cameraFlash = `<g transform="translate(80 370) rotate(-10)"><rect x="-34" y="-22" width="68" height="46" rx="8" fill="${BLACK}" ${line(5)}/><circle r="13" fill="${LIGHT}" ${line(4)}/><rect x="-26" y="-32" width="18" height="12" fill="${BLACK}"/></g>` + `<path d="M60 300L74 316L94 306L84 324L100 336L80 338L76 358L66 340L46 346L58 330Z" fill="#FFF3B0" ${line(3)}/>`;
const ribbon = `<g transform="translate(200 74)"><path d="M0 0L-36 -20L-38 20ZM0 0L36 -20L38 20Z" fill="${RED}" ${line(5)}/><circle r="9" fill="${RED}" ${line(5)}/></g>`;
const maknaeHearts = heart(64, 116, 1.3) + heart(340, 96, 1) + heart(332, 366, 1.6);

// ---- Props for the color personality test (paint splashes and a brush; no trademarked color systems)

const splash = (x: number, y: number, k: number, c: string) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -30Q14 -32 16 -18Q30 -22 28 -6Q40 4 26 12Q30 28 12 24Q4 38 -8 26Q-24 32 -24 14Q-40 6 -26 -6Q-32 -24 -14 -22Q-12 -34 0 -30Z" fill="${c}" ${line(5)}/><circle cx="${x + 40 * k}" cy="${y - 30 * k}" r="${7 * k}" fill="${c}" ${line(3)}/>`;
const colorBrush = (c: string) => `<g transform="translate(320 366) rotate(32)"><rect x="-7" y="-10" width="14" height="66" rx="5" fill="${BROWN}" ${line(4)}/><rect x="-10" y="-22" width="20" height="14" fill="${LIGHT}" ${line(4)}/><path d="M-10 -22Q-12 -46 0 -56Q12 -46 10 -22Z" fill="${c}" ${line(4)}/></g>`;
const colorPaint = (c: string) => splash(64, 118, 1.2, c) + splash(340, 98, 0.9, c) + splash(78, 372, 1.1, c) + colorBrush(c);
const C_RED = "#E5092F", C_ORANGE = "#F28C28", C_YELLOW = "#F5C400", C_GREEN = "#3FA34D", C_BLUE = "#3B8FD9", C_PURPLE = "#8E4FC7";

// ---- Props for the Dune fan quiz (original desert symbols only: no actors, film designs, logos or emblems)

const SAND = "#E3B16A", SPICE = "#3B7DD8", GOLD = "#D9A400";
const dunes = `<path d="M0 360Q80 320 160 352T320 344T400 340V420H0Z" fill="${SAND}" ${line(5)}/><path d="M0 392Q100 368 200 390T400 384V420H0Z" fill="#C98F45" ${line(4)}/>`;
const duneSun = `<circle cx="336" cy="88" r="36" fill="#F5C400" ${line(5)}/>`;
const spiceGlow = [[60, 120], [344, 170], [70, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${SPICE}" ${line(3)}/><circle cx="${x + 16}" cy="${y - 18}" r="5" fill="${SPICE}" ${line(2)}/>`).join("");
const hawk = `<g transform="translate(72 112) scale(1.5)"><path d="M-40 0Q-20 -22 0 -6Q20 -22 40 0Q20 -8 0 10Q-20 -8 -40 0Z" fill="${BLACK}" ${line(4)}/></g>`;
const sea = `<path d="M0 388Q25 372 50 388T100 388T150 388T200 388T250 388T300 388T350 388T400 388V420H0Z" fill="#3B8FD9" ${line(5)}/>`;
const veil = `<path d="M54 420Q40 150 110 90Q200 10 290 90Q360 150 346 420H306Q314 200 270 150Q200 86 130 150Q86 200 94 420Z" fill="${BLACK}" ${line(6)}/>`;
const blackSun = `<g transform="translate(332 92)">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path transform="rotate(${a})" d="M0 -40V-54" ${line(6, RED)}/>`).join("")}<circle r="30" fill="${BLACK}" stroke="${RED}" stroke-width="6"/></g>`;
const duneCrown = `<path d="M150 64L166 30L184 56L200 22L216 56L234 30L250 64Z" fill="${GOLD}" ${line(5)}/>`;
const banner = `<g transform="translate(330 330)"><path d="M-4 -70V70" ${line(6)}/><path d="M0 -66H50L40 -44L50 -22H0Z" fill="${RED}" ${line(4)}/><circle cx="22" cy="-44" r="7" fill="${GOLD}"/></g>`;
const guildRing = `<g transform="translate(330 120)"><circle r="30" fill="#F28C28" ${line(5)}/><ellipse rx="54" ry="14" fill="none" ${line(5)} transform="rotate(-18)"/></g>`;
const spiceCloud = `<path transform="translate(0 228) scale(.46)" d="M30 400Q20 350 70 350Q80 320 120 336Q150 316 180 340Q220 330 226 370Q260 372 256 400Z" fill="#F28C28" opacity=".9" ${line(4)}/>`;

// ---- Props for the Avengers fan quiz (generic symbols only: no costumes, shields, hammers, emblems or logos)

const wrenchGear = `<g transform="translate(322 360) rotate(-30)"><path d="M-6 -50H6V30H-6Z" fill="${LIGHT}" ${line(4)}/><path d="M-18 -64Q-18 -40 0 -40Q18 -40 18 -64L8 -64L8 -54H-8V-64Z" fill="${LIGHT}" ${line(4)}/></g><g transform="translate(70 110)"><circle r="22" fill="${GREY}" ${line(5)}/><circle r="8" fill="#fff" ${line(4)}/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect transform="rotate(${a})" x="-5" y="-32" width="10" height="12" fill="${GREY}" ${line(3)}/>`).join("")}</g>`;
const glowCore = `<circle cx="200" cy="384" r="14" fill="#9FE3FF" ${line(4)}/>`;
const braveHeart = `<g transform="translate(320 368) scale(1.6)"><path d="M0 -6C-12 -26 -38 -12 -24 10L0 30L24 10C38 -12 12 -26 0 -6Z" fill="${RED}" ${line(3)}/></g><g transform="translate(70 104)"><path d="M0 -30L8 -10L30 -8L13 6L18 28L0 16L-18 28L-13 6L-30 -8L-8 -10Z" fill="#fff" ${line(4)}/></g>`;
const stormCloud = (x: number, y: number, k: number) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-34 18Q-50 18 -48 2Q-46 -12 -30 -10Q-24 -28 -4 -26Q14 -24 18 -8Q34 -10 36 4Q36 18 22 18Z" fill="${GREY}" ${line(5)}/><path transform="translate(${x} ${y}) scale(${k})" d="M2 18L-8 36H2L-4 52L12 30H2L8 18Z" fill="#F5C400" ${line(3)}/>`;
const storm = stormCloud(70, 100, 1.4) + stormCloud(336, 84, 1.1);
const spyLines = `<g transform="translate(320 364)"><rect x="-34" y="-12" width="68" height="24" rx="12" fill="${BLACK}" ${line(4)}/><circle cx="-14" r="7" fill="${RED}"/><circle cx="14" r="7" fill="${RED}"/></g>` + mirror(`<path d="M40 150L80 170M30 200L76 204M40 250L80 236" ${line(4, GREY)}/>`);
const rockBurst = `<g transform="translate(316 364)"><path d="M-40 20L-30 -16L-6 -30L22 -22L40 4L30 28L-10 34Z" fill="${GREY}" ${line(5)}/><path d="M-20 -10L0 6L18 -12M0 6L4 28" fill="none" ${line(4)}/></g>` + `<path d="M50 110L62 128L84 122L70 140L82 160L60 152L48 172L44 150L22 146L42 136Z" fill="#7BC74D" ${line(3)}/>`;
const web = `<g transform="translate(70 100)" fill="none" ${line(3, GREY)}>${[0, 45, 90, 135].map((a) => `<path transform="rotate(${a})" d="M-46 0H46"/>`).join("")}<circle r="14"/><circle r="28"/><circle r="42"/></g><g transform="translate(330 80)" fill="none" ${line(3, GREY)}><path d="M0 -10V60"/></g><g transform="translate(330 150)"><circle r="12" fill="${BLACK}"/>${[-1, 1].map((d) => `<path d="M${d * 8} -4L${d * 22} -14M${d * 8} 2L${d * 24} 2M${d * 8} 6L${d * 22} 16" ${line(3)}/>`).join("")}</g>`;

// ---- Props for the Lord of the Rings fan quiz (original fantasy symbols only: no film designs, actors or logos)

const goldRing = `<g transform="translate(320 364)"><circle r="22" fill="none" stroke="#D9A400" stroke-width="10"/><circle r="22" fill="none" ${line(3)}/><circle r="32" fill="none" ${line(2)}/><circle r="12" fill="none" ${line(2)}/></g>`;
const greenLeaf = (x: number, y: number, r: number) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -30Q24 -10 0 30Q-24 -10 0 -30Z" fill="#3FA34D" ${line(4)}/><path d="M0 -22V24" ${line(2)}/></g>`;
const shireLeaves = greenLeaf(64, 110, -30) + greenLeaf(342, 96, 25) + greenLeaf(80, 370, -60);
const cookPot = `<g transform="translate(318 368)"><path d="M-38 -10H38L32 26Q0 38 -32 26Z" fill="${GREY}" ${line(5)}/><path d="M-38 -10H-52M38 -10H52" ${line(6)}/><path d="M-12 -26Q-8 -36 -12 -46M8 -26Q12 -36 8 -46" fill="none" ${line(3, GREY)}/></g>` + greenLeaf(70, 110, -20) + greenLeaf(342, 100, 30);
const wizardHat = `<path d="M118 120Q200 108 282 120L230 110L206 8Q190 40 178 70L168 110Z" fill="${GREY}" ${line(6)}/><path d="M96 124Q200 100 304 124" fill="none" ${line(8)}/>`;
const wizardStaff = `<g transform="translate(330 300)"><path d="M0 -150V120" ${line(9, BROWN)}/><path d="M0 -150V120" ${line(4, "#9C6B3E")}/><circle cy="-160" r="14" fill="#fff" ${line(4)}/></g>` + sparkle(70, 110);
const smallCrown = `<path d="M60 96L70 74L82 90L92 68L102 90L114 74L124 96Z" fill="#D9A400" ${line(4)}/>`;
const swordRanger = `<g transform="translate(320 360) rotate(18)"><path d="M-6 -80H6V30H-6Z" fill="${LIGHT}" ${line(4)}/><path d="M-24 30H24V40H-24Z" fill="${BROWN}" ${line(4)}/><path d="M-5 40H5V64H-5Z" fill="${BLACK}"/></g>`;
const bowArrow = `<g transform="translate(320 330)"><path d="M-10 -80Q40 0 -10 80" fill="none" ${line(6, BROWN)}/><path d="M-10 -80V80" ${line(2)}/><path d="M-40 0H40M30 -8L42 0L30 8" ${line(4)}/></g>` + greenLeaf(70, 110, -30) + greenLeaf(90, 200, 20);
const mountainGem = `<path d="M20 200L80 90L140 200Z" fill="${GREY}" ${line(5)}/><path d="M64 120L80 90L96 120L86 114L80 124L72 114Z" fill="#fff" ${line(3)}/><g transform="translate(322 370)"><path d="M-22 -10L-10 -26H10L22 -10L0 22Z" fill="#E5092F" ${line(4)}/><path d="M-22 -10H22M-10 -26L0 22L10 -26" fill="none" ${line(2)}/></g>`;

// ---- The results

type Spec = {
  hair: Record<Version, string>;
  hairColor: string;
  eyes: Eyes;
  mouth: Mouth;
  brows: Brows;
  blush: 0 | 1 | 2;
  open?: number;
  tie?: string;
  extras?: Partial<Record<Version, string[]>>;
  behind?: string;
  face?: string;
  front?: string;
  /** A different front layer for some versions, such as hair ribbons only for girls and women. */
  frontFor?: Partial<Record<Version, string>>;
  over?: string;
  /** A different top layer for some versions. */
  overFor?: Partial<Record<Version, string>>;
};

const S: Record<string, Spec> = {
  "avg-iron-man": { hair: { girl: "bob", woman: "side", boy: "side", man: "short" }, hairColor: BLACK, eyes: "sharp", mouth: "smirk", brows: "raised", blush: 0, over: wrenchGear + glowCore },
  "avg-captain": { hair: { girl: "long", woman: "wavy", boy: "short", man: "side" }, hairColor: "#E0A43A", eyes: "big", mouth: "smile", brows: "normal", blush: 0, over: braveHeart },
  "avg-thor": { hair: { girl: "long", woman: "long", boy: "wavy", man: "long" }, hairColor: "#E0A43A", eyes: "happy", mouth: "big", brows: "raised", blush: 1, over: storm },
  "avg-widow": { hair: { girl: "bob", woman: "wavy", boy: "side", man: "short" }, hairColor: RED, eyes: "sharp", mouth: "smirk", brows: "flat", blush: 0, over: spyLines },
  "avg-hulk": { hair: { girl: "curly", woman: "curly", boy: "spiky", man: "curly" }, hairColor: "#3FA34D", eyes: "sharp", mouth: "big", brows: "angry", blush: 0, over: rockBurst },
  "avg-spider": { hair: { girl: "ponytail", woman: "bob", boy: "curly", man: "side" }, hairColor: BROWN, eyes: "big", mouth: "smile", brows: "raised", blush: 1, over: web },
  "lotr-frodo": { hair: { girl: "curly", woman: "curly", boy: "curly", man: "curly" }, hairColor: BROWN, eyes: "big", mouth: "flat", brows: "sad", blush: 1, over: shireLeaves + goldRing },
  "lotr-sam": { hair: { girl: "braids", woman: "wavy", boy: "curly", man: "curly" }, hairColor: "#E0A43A", eyes: "happy", mouth: "smile", brows: "raised", blush: 2, over: cookPot },
  "lotr-gandalf": { hair: { girl: "long", woman: "long", boy: "long", man: "long" }, hairColor: LIGHT, eyes: "sleepy", mouth: "smirk", brows: "flat", blush: 0, front: wizardHat, over: wizardStaff },
  "lotr-aragorn": { hair: { girl: "wavy", woman: "long", boy: "wavy", man: "long" }, hairColor: "#3A3A44", eyes: "sharp", mouth: "flat", brows: "normal", blush: 0, over: smallCrown + swordRanger },
  "lotr-legolas": { hair: { girl: "long", woman: "long", boy: "long", man: "long" }, hairColor: "#F2E2A0", eyes: "sharp", mouth: "smile", brows: "flat", blush: 0, over: bowArrow },
  "lotr-gimli": { hair: { girl: "braids", woman: "braids", boy: "spiky", man: "spiky" }, hairColor: "#B5512B", eyes: "sharp", mouth: "big", brows: "angry", blush: 1, over: mountainGem },
  "dune-atreides": { hair: { girl: "long", woman: "side", boy: "side", man: "short" }, hairColor: BLACK, eyes: "sharp", mouth: "smile", brows: "normal", blush: 0, over: hawk + sea },
  "dune-fremen": { hair: { girl: "braids", woman: "long", boy: "curly", man: "short" }, hairColor: BROWN, eyes: "sharp", mouth: "flat", brows: "normal", blush: 0, over: dunes + duneSun + spiceGlow },
  "dune-bene-gesserit": { hair: { girl: "bob", woman: "bun", boy: "side", man: "side" }, hairColor: LIGHT, eyes: "sleepy", mouth: "smirk", brows: "flat", blush: 0, behind: veil, over: sparkles },
  "dune-harkonnen": { hair: { girl: "bob", woman: "side", boy: "buzz", man: "buzz" }, hairColor: GREY, eyes: "sharp", mouth: "smirk", brows: "angry", blush: 0, over: blackSun },
  "dune-corrino": { hair: { girl: "wavy", woman: "bun", boy: "side", man: "short" }, hairColor: GOLD, eyes: "big", mouth: "smirk", brows: "raised", blush: 1, over: duneCrown + banner },
  "dune-guild": { hair: { girl: "long", woman: "bob", boy: "side", man: "buzz" }, hairColor: "#8E4FC7", eyes: "closed", mouth: "flat", brows: "flat", blush: 0, over: guildRing + spiceCloud },
  "color-red": { hair: { girl: "ponytail", woman: "side", boy: "spiky", man: "short" }, hairColor: C_RED, eyes: "sharp", mouth: "smile", brows: "angry", blush: 0, over: colorPaint(C_RED) },
  "color-orange": { hair: { girl: "twintails", woman: "wavy", boy: "curly", man: "buzz" }, hairColor: C_ORANGE, eyes: "happy", mouth: "big", brows: "raised", blush: 1, over: colorPaint(C_ORANGE) },
  "color-yellow": { hair: { girl: "bob", woman: "bun", boy: "spiky", man: "side" }, hairColor: C_YELLOW, eyes: "big", mouth: "big", brows: "raised", blush: 1, over: colorPaint(C_YELLOW) + sparkles },
  "color-green": { hair: { girl: "braids", woman: "long", boy: "side", man: "short" }, hairColor: C_GREEN, eyes: "happy", mouth: "smile", brows: "normal", blush: 1, over: colorPaint(C_GREEN) },
  "color-blue": { hair: { girl: "long", woman: "bob", boy: "short", man: "side" }, hairColor: C_BLUE, eyes: "sleepy", mouth: "smile", brows: "flat", blush: 0, over: colorPaint(C_BLUE) },
  "color-purple": { hair: { girl: "wavy", woman: "long", boy: "curly", man: "side" }, hairColor: C_PURPLE, eyes: "closed", mouth: "smirk", brows: "raised", blush: 0, over: colorPaint(C_PURPLE) + sparkles },
  "idol-leader": { hair: { girl: "long", woman: "side", boy: "short", man: "side" }, hairColor: BLACK, eyes: "sharp", mouth: "smile", brows: "normal", blush: 0, front: headsetMic, over: stageLights + leaderStar },
  "idol-vocalist": { hair: { girl: "wavy", woman: "long", boy: "side", man: "short" }, hairColor: BROWN, eyes: "closed", mouth: "o", brows: "raised", blush: 1, over: notes + handMic },
  "idol-dancer": { hair: { girl: "ponytail", woman: "bun", boy: "spiky", man: "buzz" }, hairColor: RED, eyes: "happy", mouth: "big", brows: "raised", blush: 1, front: headsetMic, over: danceLines },
  "idol-rapper": { hair: { girl: "twintails", woman: "bob", boy: "spiky", man: "short" }, hairColor: "#3A3A44", eyes: "sharp", mouth: "smirk", brows: "angry", blush: 0, over: chain + eqBars },
  "idol-visual": { hair: { girl: "long", woman: "wavy", boy: "side", man: "side" }, hairColor: LIGHT, eyes: "big", mouth: "smirk", brows: "normal", blush: 1, over: sparkles + cameraFlash },
  "idol-maknae": { hair: { girl: "twintails", woman: "bob", boy: "curly", man: "short" }, hairColor: "#F29BB6", eyes: "cute", mouth: "big", brows: "raised", blush: 2, over: ribbon + maknaeHearts },
  "fire-type": { hair: { girl: "twintails", woman: "wavy", boy: "spiky", man: "short" }, hairColor: RED, eyes: "sharp", mouth: "big", brows: "angry", blush: 0, over: typeFlames },
  "water-type": { hair: { girl: "long", woman: "bob", boy: "wavy", man: "side" }, hairColor: "#3B8FD9", eyes: "big", mouth: "smile", brows: "normal", blush: 1, over: waterDrops },
  "grass-type": { hair: { girl: "braids", woman: "long", boy: "curly", man: "short" }, hairColor: "#3FA34D", eyes: "happy", mouth: "smile", brows: "raised", blush: 2, over: leaves },
  "electric-type": { hair: { girl: "ponytail", woman: "side", boy: "spiky", man: "buzz" }, hairColor: YELLOW, eyes: "big", mouth: "big", brows: "raised", blush: 1, over: bolts },
  "psychic-type": { hair: { girl: "bob", woman: "bun", boy: "side", man: "side" }, hairColor: "#B04FC7", eyes: "sleepy", mouth: "smirk", brows: "flat", blush: 0, over: psychic },
  "dark-type": { hair: { girl: "long", woman: "side", boy: "side", man: "short" }, hairColor: GREY, eyes: "sharp", mouth: "smirk", brows: "angry", blush: 0, over: moon },
  "super-strength": { hair: { girl: "ponytail", woman: "bun", boy: "spiky", man: "short" }, hairColor: BLACK, eyes: "sharp", mouth: "big", brows: "angry", blush: 0, over: powerSuit + dumbbell },
  flight: { hair: { girl: "wavy", woman: "long", boy: "curly", man: "side" }, hairColor: RED, eyes: "happy", mouth: "smile", brows: "raised", blush: 1, front: goggles, over: scarf + skyClouds },
  "mind-reading": { hair: { girl: "long", woman: "bob", boy: "side", man: "side" }, hairColor: "#5B4A9E", eyes: "big", mouth: "smirk", brows: "raised", blush: 0, over: psychicWaves + thirdEye },
  "time-control": { hair: { girl: "bob", woman: "bun", boy: "short", man: "side" }, hairColor: BROWN, eyes: "sharp", mouth: "smile", brows: "flat", blush: 0, over: clockFace + hourglass },
  invisibility: { hair: { girl: "long", woman: "long", boy: "side", man: "short" }, hairColor: LIGHT, eyes: "sleepy", mouth: "smirk", brows: "flat", blush: 0, over: vanishFade + vanishDots },
  healing: { hair: { girl: "braids", woman: "wavy", boy: "curly", man: "short" }, hairColor: "#E0A43A", eyes: "happy", mouth: "smile", brows: "raised", blush: 2, over: healPlus + healHeart },
  tsundere: { hair: { girl: "twintails", woman: "twintails", boy: "spiky", man: "side" }, hairColor: RED, eyes: "sharp", mouth: "pout", brows: "angry", blush: 2, frontFor: { girl: ribbons, woman: ribbons } },
  yandere: { hair: { girl: "long", woman: "long", boy: "short", man: "side" }, hairColor: BLACK, eyes: "empty", mouth: "smile", brows: "sad", blush: 2, over: heart(326, 120, 0.8).replace(`fill="${RED}"`, `fill="#fff"`) },
  kuudere: { hair: { girl: "bob", woman: "long", boy: "short", man: "side" }, hairColor: LIGHT, eyes: "sleepy", mouth: "flat", brows: "flat", blush: 0, tie: "#fff" },
  dandere: { hair: { girl: "covered", woman: "covered", boy: "coveredShort", man: "coveredShort" }, hairColor: BLACK, eyes: "cute", mouth: "o", brows: "sad", blush: 2 },
  deredere: { hair: { girl: "bun", woman: "ponytail", boy: "spiky", man: "short" }, hairColor: RED, eyes: "happy", mouth: "big", brows: "raised", blush: 2, front: flower(282, 96) },
  himedere: { hair: { girl: "drills", woman: "drills", boy: "short", man: "side" }, hairColor: "#fff", eyes: "big", mouth: "smirk", brows: "raised", blush: 1, front: crown, over: sparkle(90, 90) + sparkle(322, 130) },
  wolf: { hair: { girl: "long", woman: "long", boy: "spiky", man: "spiky" }, hairColor: GREY, eyes: "sharp", mouth: "smirk", brows: "angry", blush: 0, front: ears.wolf, extras: { man: ["stubble"] } },
  cat: { hair: { girl: "bob", woman: "long", boy: "short", man: "short" }, hairColor: BLACK, eyes: "sharp", mouth: "cat", brows: "normal", blush: 1, face: whiskers, front: ears.cat },
  owl: { hair: { girl: "bob", woman: "bun", boy: "short", man: "side" }, hairColor: BLACK, eyes: "cute", mouth: "flat", brows: "raised", blush: 0, face: owlRings, front: ears.owl },
  fox: { hair: { girl: "ponytail", woman: "long", boy: "spiky", man: "side" }, hairColor: RED, eyes: "sharp", mouth: "smirk", brows: "raised", blush: 0, face: foxCheeks, front: ears.fox },
  dolphin: { hair: { girl: "ponytail", woman: "wavy", boy: "short", man: "short" }, hairColor: GREY, eyes: "happy", mouth: "big", brows: "raised", blush: 1, face: dolphinCheeks, front: fin },
  lion: { hair: { girl: "curly", woman: "curly", boy: "spiky", man: "spiky" }, hairColor: RED, eyes: "sharp", mouth: "smile", brows: "angry", blush: 0, face: lionNose, front: ears.lion, extras: { man: ["beard"] } },
  rabbit: { hair: { girl: "bob", woman: "long", boy: "short", man: "short" }, hairColor: "#fff", eyes: "cute", mouth: "bunny", brows: "sad", blush: 2, front: ears.rabbit },
  bear: { hair: { girl: "bob", woman: "bun", boy: "short", man: "short" }, hairColor: "#6B4630", eyes: "happy", mouth: "smile", brows: "normal", blush: 2, face: bearNose, front: ears.bear, extras: { man: ["beard"] } },
  pride: { hair: { girl: "long", woman: "long", boy: "side", man: "side" }, hairColor: BLACK, eyes: "sharp", mouth: "smirk", brows: "raised", blush: 0, behind: feathers },
  greed: { hair: { girl: "bob", woman: "bun", boy: "short", man: "side" }, hairColor: GREY, eyes: "sharp", mouth: "grin", brows: "raised", blush: 0, front: topHat, over: monocle, extras: { man: ["moustache"] } },
  lust: { hair: { girl: "wavy", woman: "wavy", boy: "curly", man: "side" }, hairColor: RED, eyes: "big", mouth: "smile", brows: "raised", blush: 2, front: horns("#fff") + flower(282, 110), over: hearts },
  envy: { hair: { girl: "long", woman: "long", boy: "short", man: "side" }, hairColor: BLACK, eyes: "sharp", mouth: "frown", brows: "sad", blush: 0, front: horns(RED), over: snake },
  gluttony: { hair: { girl: "doubleBun", woman: "doubleBun", boy: "short", man: "short" }, hairColor: RED, eyes: "happy", mouth: "big", brows: "raised", blush: 2, face: crumbs, front: horns(BLACK), over: donut },
  wrath: { hair: { girl: "spiky", woman: "long", boy: "spiky", man: "spiky" }, hairColor: RED, eyes: "sharp", mouth: "teeth", brows: "angry", blush: 0, behind: flames, front: horns("#fff"), over: angerMark, extras: { man: ["stubble"] } },
  warrior: { hair: { girl: "ponytail", woman: "braids", boy: "spiky", man: "short" }, hairColor: BLACK, eyes: "sharp", mouth: "frown", brows: "angry", blush: 0, face: B3.warrior.face, front: B3.warrior.front, over: B3.warrior.over },
  mage: { hair: { girl: "twintails", woman: "long", boy: "short", man: "side" }, hairColor: RED, eyes: "big", mouth: "smile", brows: "normal", blush: 0, front: B3.mage.front, over: B3.mage.over },
  rogue: { hair: { girl: "bob", woman: "long", boy: "short", man: "side" }, hairColor: GREY, eyes: "sharp", mouth: "flat", brows: "angry", blush: 0, behind: B3.rogue.behind, front: B3.rogue.front, over: B3.rogue.over },
  healer: { hair: { girl: "braids", woman: "long", boy: "short", man: "side" }, hairColor: GREY, eyes: "big", mouth: "smile", brows: "raised", blush: 2, front: B3.healer.front, over: B3.healer.over },
  bard: { hair: { girl: "bob", woman: "wavy", boy: "short", man: "side" }, hairColor: RED, eyes: "happy", mouth: "big", brows: "raised", blush: 2, front: B3.bard.front, over: B3.bard.over },
  ranger: { hair: { girl: "ponytail", woman: "long", boy: "spiky", man: "side" }, hairColor: "#fff", eyes: "big", mouth: "smile", brows: "flat", blush: 0, front: B3.ranger.front, over: B3.ranger.over },
  novelist: { hair: { girl: "bob", woman: "long", boy: "short", man: "side" }, hairColor: BLACK, eyes: "big", mouth: "smile", brows: "normal", blush: 0, front: B3.novelist.front, over: B3.novelist.over },
  ghoster: { hair: { girl: "long", woman: "bob", boy: "short", man: "short" }, hairColor: GREY, eyes: "sleepy", mouth: "flat", brows: "flat", blush: 1, behind: B3.ghoster.behind, over: B3.ghoster.over + miniGhost },
  "meme-machine": { hair: { girl: "twintails", woman: "bob", boy: "spiky", man: "spiky" }, hairColor: "#fff", eyes: "big", mouth: "big", brows: "raised", blush: 0, behind: B3["meme-machine"].behind, front: B3["meme-machine"].front, over: B3["meme-machine"].over },
  "instant-replier": { hair: { girl: "ponytail", woman: "long", boy: "spiky", man: "short" }, hairColor: RED, eyes: "big", mouth: "smile", brows: "raised", blush: 2, behind: B3["instant-replier"].behind, over: B3["instant-replier"].over },
  "golden-retriever": { hair: { girl: "ponytail", woman: "wavy", boy: "short", man: "side" }, hairColor: "#E0A43A", eyes: "happy", mouth: "big", brows: "raised", blush: 2, face: dogNose, front: floppyEars("#E0A43A"), over: tennisBall },
  "border-collie": { hair: { girl: "ponytail", woman: "long", boy: "spiky", man: "side" }, hairColor: BLACK, eyes: "big", mouth: "smile", brows: "raised", blush: 0, face: dogNose, front: pointyEars(BLACK, "#fff"), over: frisbee },
  husky: { hair: { girl: "long", woman: "long", boy: "spiky", man: "spiky" }, hairColor: GREY, eyes: "sharp", mouth: "o", brows: "raised", blush: 0, face: dogNose, front: pointyEars(GREY, "#fff"), over: snow },
  pug: { hair: { girl: "bob", woman: "bun", boy: "short", man: "buzz" }, hairColor: BLACK, eyes: "cute", mouth: "drool", brows: "sad", blush: 2, face: dogNose, front: foldEars(BLACK), over: donut },
  "german-shepherd": { hair: { girl: "ponytail", woman: "long", boy: "short", man: "short" }, hairColor: BROWN, eyes: "sharp", mouth: "smile", brows: "angry", blush: 0, face: dogNose, front: pointyEars(BROWN, BLACK), over: bandana },
  chihuahua: { hair: { girl: "bob", woman: "bob", boy: "short", man: "short" }, hairColor: "#E9D3B0", eyes: "big", mouth: "teeth", brows: "angry", blush: 1, face: dogNose, front: bigEars("#E9D3B0"), over: angerMark },
  siamese: { hair: { girl: "bob", woman: "long", boy: "short", man: "side" }, hairColor: "#F1E4D3", eyes: "big", mouth: "big", brows: "raised", blush: 1, face: whiskers, front: catEars(BLACK, GREY), over: bubble() },
  persian: { hair: { girl: "curly", woman: "curly", boy: "curly", man: "curly" }, hairColor: "#fff", eyes: "sleepy", mouth: "cat", brows: "raised", blush: 1, face: whiskers, front: catEars("#fff", RED), behind: ruff("#fff") },
  "maine-coon": { hair: { girl: "wavy", woman: "long", boy: "curly", man: "side" }, hairColor: BROWN, eyes: "happy", mouth: "smile", brows: "normal", blush: 1, face: whiskers, front: tuftEars(BROWN), behind: ruff(GREY), over: mug },
  bengal: { hair: { girl: "ponytail", woman: "bob", boy: "spiky", man: "spiky" }, hairColor: RED, eyes: "sharp", mouth: "big", brows: "raised", blush: 0, face: tigerStripes, front: catEars(RED, BLACK), over: yarn },
  ragdoll: { hair: { girl: "long", woman: "long", boy: "short", man: "short" }, hairColor: "#fff", eyes: "cute", mouth: "smile", brows: "sad", blush: 2, face: whiskers, front: catEars(GREY, "#fff"), over: hearts },
  sphynx: { hair: { girl: "buzz", woman: "buzz", boy: "buzz", man: "bald" }, hairColor: "#C9A98E", eyes: "sharp", mouth: "smirk", brows: "raised", blush: 0, extras: { girl: ["earrings"], woman: ["earrings"], man: ["earrings"] }, front: bigEars("#F3DCC8"), over: turtleneck },
  crow: { hair: { girl: "side", woman: "long", boy: "side", man: "side" }, hairColor: BLACK, eyes: "sharp", mouth: "smirk", brows: "flat", blush: 0, behind: wings(BLACK), front: crest(BLACK), over: coin + blackFeather },
  parrot: { hair: { girl: "ponytail", woman: "bob", boy: "spiky", man: "short" }, hairColor: RED, eyes: "big", mouth: "big", brows: "raised", blush: 2, face: beakNose, front: crest(RED, true), over: bubble() },
  eagle: { hair: { girl: "long", woman: "long", boy: "short", man: "side" }, hairColor: "#fff", eyes: "sharp", mouth: "flat", brows: "angry", blush: 0, face: beakNose, behind: wings(BROWN) },
  peacock: { hair: { girl: "long", woman: "wavy", boy: "side", man: "side" }, hairColor: BLACK, eyes: "cute", mouth: "smirk", brows: "raised", blush: 1, behind: feathers, front: crest("#fff") },
  penguin: { hair: { girl: "bob", woman: "bun", boy: "short", man: "short" }, hairColor: BLACK, eyes: "happy", mouth: "big", brows: "normal", blush: 2, face: beakNose, over: tux + fish },
  hummingbird: { hair: { girl: "ponytail", woman: "bun", boy: "spiky", man: "short" }, hairColor: RED, eyes: "big", mouth: "smile", brows: "raised", blush: 1, behind: smallWings, over: bigFlower + zoom },
  "dark-academia": { hair: { girl: "wavy", woman: "long", boy: "side", man: "side" }, hairColor: BROWN, eyes: "big", mouth: "smile", brows: "normal", blush: 0, extras: { girl: ["glasses"], woman: ["glasses"], boy: ["glasses"], man: ["glasses"] }, over: blazer + books },
  cottagecore: { hair: { girl: "braids", woman: "wavy", boy: "curly", man: "side" }, hairColor: "#E0A43A", eyes: "happy", mouth: "smile", brows: "raised", blush: 2, extras: { girl: ["freckles"], woman: ["freckles"], boy: ["freckles"], man: ["freckles"] }, front: flowerCrownRed, over: basket },
  y2k: { hair: { girl: "twintails", woman: "bob", boy: "spiky", man: "short" }, hairColor: RED, eyes: "big", mouth: "big", brows: "raised", blush: 1, frontFor: { girl: butterflyClips, woman: butterflyClips }, front: tintedShades, over: flipPhone + sparkles },
  minimalist: { hair: { girl: "bob", woman: "bun", boy: "short", man: "short" }, hairColor: BLACK, eyes: "sleepy", mouth: "smile", brows: "flat", blush: 0, over: whiteNeck + pot },
  grunge: { hair: { girl: "long", woman: "long", boy: "side", man: "side" }, hairColor: BLACK, eyes: "sleepy", mouth: "smirk", brows: "flat", blush: 0, front: beanie, over: flannel + pick },
  kawaii: { hair: { girl: "twintails", woman: "bun", boy: "short", man: "short" }, hairColor: "#F6B8C8", eyes: "cute", mouth: "cat", brows: "raised", blush: 2, frontFor: { girl: bigBow, woman: bigBow }, over: bunny + boba },
  "main-character": { hair: { girl: "ponytail", woman: "long", boy: "spiky", man: "spiky" }, hairColor: RED, eyes: "big", mouth: "big", brows: "angry", blush: 0, face: plaster, over: scarf + aura },
  rival: { hair: { girl: "long", woman: "long", boy: "side", man: "side" }, hairColor: "#fff", eyes: "sharp", mouth: "smirk", brows: "angry", blush: 0, behind: highCollar, over: bolt },
  sensei: { hair: { girl: "bun", woman: "bun", boy: "short", man: "side" }, hairColor: GREY, eyes: "sleepy", mouth: "smile", brows: "raised", blush: 0, extras: { man: ["stubble"] }, over: haori + teaCup },
  "best-friend": { hair: { girl: "bob", woman: "bob", boy: "short", man: "short" }, hairColor: BROWN, eyes: "happy", mouth: "big", brows: "raised", blush: 2, over: onigiri(310, 372, 10) + onigiri(352, 360, -12) },
  strategist: { hair: { girl: "side", woman: "long", boy: "side", man: "side" }, hairColor: BLACK, eyes: "sharp", mouth: "smirk", brows: "flat", blush: 0, extras: { girl: ["glasses"], woman: ["glasses"], boy: ["glasses"], man: ["glasses"] }, front: glint, over: knight },
  "comic-relief": { hair: { girl: "twintails", woman: "curly", boy: "spiky", man: "curly" }, hairColor: "#E0A43A", eyes: "happy", mouth: "big", brows: "sad", blush: 2, over: sweatDrop + ramen },
  genki: { hair: { girl: "twintails", woman: "ponytail", boy: "spiky", man: "spiky" }, hairColor: RED, eyes: "big", mouth: "big", brows: "raised", blush: 2, over: bangs + sparkles },
  chuunibyou: { hair: { girl: "side", woman: "long", boy: "side", man: "side" }, hairColor: BLACK, eyes: "sharp", mouth: "smirk", brows: "angry", blush: 0, front: eyepatch, behind: highCollar, over: darkFlame },
  ojou: { hair: { girl: "drills", woman: "drills", boy: "side", man: "side" }, hairColor: "#E0A43A", eyes: "sharp", mouth: "smirk", brows: "raised", blush: 1, over: tinyCrown + fan + rose },
  megane: { hair: { girl: "bob", woman: "long", boy: "short", man: "side" }, hairColor: BLACK, eyes: "big", mouth: "smile", brows: "normal", blush: 0, extras: { girl: ["glasses"], woman: ["glasses"], boy: ["glasses"], man: ["glasses"] }, front: glint, over: notebook },
  yankii: { hair: { girl: "long", woman: "long", boy: "spiky", man: "spiky" }, hairColor: "#E9D3B0", eyes: "sharp", mouth: "flat", brows: "angry", blush: 0, face: plaster, over: gakuran + kitten },
  tennen: { hair: { girl: "long", woman: "wavy", boy: "short", man: "side" }, hairColor: "#F1E4D3", eyes: "happy", mouth: "o", brows: "raised", blush: 2, front: ahoge, over: daze },
  gryffindor: { hair: { girl: "ponytail", woman: "wavy", boy: "spiky", man: "short" }, hairColor: RED, eyes: "big", mouth: "big", brows: "angry", blush: 0, over: robe(RED, "#E0A43A") + lionCub + wand },
  hufflepuff: { hair: { girl: "braids", woman: "bun", boy: "curly", man: "side" }, hairColor: BROWN, eyes: "happy", mouth: "smile", brows: "raised", blush: 2, over: robe("#E9C24A", BLACK) + badger + wand },
  ravenclaw: { hair: { girl: "long", woman: "long", boy: "side", man: "side" }, hairColor: BLACK, eyes: "big", mouth: "smile", brows: "normal", blush: 0, over: robe("#2E5AAC", "#C98A28") + eagleHead + wand },
  slytherin: { hair: { girl: "long", woman: "bob", boy: "side", man: "side" }, hairColor: "#E9D3B0", eyes: "sharp", mouth: "smirk", brows: "raised", blush: 0, over: robe("#2F7A4A", "#C9C9D1") + snake + wand },
  "district-1": { hair: { girl: "wavy", woman: "long", boy: "side", man: "side" }, hairColor: "#E0A43A", eyes: "sharp", mouth: "smirk", brows: "raised", blush: 1, over: tinyCrown + gem + sparkles },
  "district-2": { hair: { girl: "ponytail", woman: "bun", boy: "buzz", man: "short" }, hairColor: BLACK, eyes: "sharp", mouth: "flat", brows: "angry", blush: 0, over: hammer },
  "district-3": { hair: { girl: "bob", woman: "short", boy: "short", man: "side" }, hairColor: BROWN, eyes: "big", mouth: "smile", brows: "raised", blush: 0, extras: { girl: ["glasses"], woman: ["glasses"], boy: ["glasses"], man: ["glasses"] }, over: circuit },
  "district-4": { hair: { girl: "wavy", woman: "long", boy: "curly", man: "side" }, hairColor: "#E0A43A", eyes: "happy", mouth: "smile", brows: "raised", blush: 1, over: net + fish },
  "district-11": { hair: { girl: "braids", woman: "bun", boy: "curly", man: "short" }, hairColor: BLACK, eyes: "happy", mouth: "smile", brows: "normal", blush: 2, over: wheat + apple },
  "district-12": { hair: { girl: "braids", woman: "braids", boy: "short", man: "side" }, hairColor: BROWN, eyes: "sharp", mouth: "flat", brows: "flat", blush: 0, face: coalSmudge, over: lantern },
  "phantom-blood": { hair: { girl: "wavy", woman: "long", boy: "side", man: "side" }, hairColor: BROWN, eyes: "big", mouth: "smile", brows: "raised", blush: 0, front: topHat, over: cravat },
  "battle-tendency": { hair: { girl: "ponytail", woman: "bob", boy: "spiky", man: "spiky" }, hairColor: BLACK, eyes: "big", mouth: "big", brows: "raised", blush: 0, front: goggles, over: scarf + bubblesFloat },
  "stardust-crusaders": { hair: { girl: "long", woman: "long", boy: "short", man: "side" }, hairColor: BLACK, eyes: "sharp", mouth: "flat", brows: "angry", blush: 0, over: desertSun + travelMap },
  "diamond-is-unbreakable": { hair: { girl: "bob", woman: "wavy", boy: "curly", man: "curly" }, hairColor: BROWN, eyes: "happy", mouth: "big", brows: "raised", blush: 2, over: crystal },
  "golden-wind": { hair: { girl: "bob", woman: "long", boy: "short", man: "side" }, hairColor: BLACK, eyes: "sharp", mouth: "smile", brows: "raised", blush: 0, over: suit + goldStar },
  "stone-ocean": { hair: { girl: "ponytail", woman: "long", boy: "spiky", man: "short" }, hairColor: BLACK, eyes: "big", mouth: "flat", brows: "angry", blush: 0, over: stripes + brokenChain + waves },
  stan: { hair: { girl: "bob", woman: "long", boy: "short", man: "side" }, hairColor: BLACK, eyes: "sleepy", mouth: "flat", brows: "flat", blush: 0, over: guitar },
  kyle: { hair: { girl: "ponytail", woman: "bob", boy: "side", man: "side" }, hairColor: BROWN, eyes: "big", mouth: "big", brows: "angry", blush: 1, over: megaphone },
  cartman: { hair: { girl: "bob", woman: "bun", boy: "short", man: "short" }, hairColor: BROWN, eyes: "sharp", mouth: "smirk", brows: "raised", blush: 2, over: moneyBag },
  kenny: { hair: { girl: "long", woman: "long", boy: "spiky", man: "spiky" }, hairColor: GREY, eyes: "sleepy", mouth: "smile", brows: "flat", blush: 0, face: plaster, over: dice },
  butters: { hair: { girl: "bob", woman: "wavy", boy: "short", man: "short" }, hairColor: BLACK, eyes: "cute", mouth: "smile", brows: "sad", blush: 2, over: lollipop + smiley },
  wendy: { hair: { girl: "long", woman: "long", boy: "side", man: "side" }, hairColor: BROWN, eyes: "big", mouth: "smile", brows: "raised", blush: 0, over: sign },
  "action-hero": { hair: { girl: "ponytail", woman: "long", boy: "spiky", man: "short" }, hairColor: BLACK, eyes: "sharp", mouth: "big", brows: "angry", blush: 0, face: plaster, over: blast },
  "rom-com-lead": { hair: { girl: "wavy", woman: "wavy", boy: "curly", man: "side" }, hairColor: BROWN, eyes: "happy", mouth: "big", brows: "raised", blush: 2, over: bouquet + coffeeCup },
  mastermind: { hair: { girl: "bob", woman: "long", boy: "side", man: "side" }, hairColor: "#fff", eyes: "sharp", mouth: "smirk", brows: "raised", blush: 0, over: blueprint },
  "loyal-sidekick": { hair: { girl: "twintails", woman: "bob", boy: "curly", man: "short" }, hairColor: "#E0A43A", eyes: "happy", mouth: "big", brows: "raised", blush: 2, over: popcorn },
  "final-survivor": { hair: { girl: "ponytail", woman: "ponytail", boy: "short", man: "side" }, hairColor: BROWN, eyes: "sharp", mouth: "flat", brows: "angry", blush: 0, over: torch + firstAid },
  underdog: { hair: { girl: "ponytail", woman: "bun", boy: "spiky", man: "short" }, hairColor: RED, eyes: "big", mouth: "smile", brows: "angry", blush: 1, front: sweatband, over: sportsBall },
  goofball: { hair: { girl: "twintails", woman: "curly", boy: "spiky", man: "curly" }, hairColor: RED, eyes: "happy", mouth: "big", brows: "raised", blush: 2, front: partyHat, over: pizza },
  "sarcastic-one": { hair: { girl: "bob", woman: "long", boy: "side", man: "side" }, hairColor: BLACK, eyes: "sleepy", mouth: "smirk", brows: "flat", blush: 0, over: plainMug },
  workaholic: { hair: { girl: "bun", woman: "bun", boy: "short", man: "side" }, hairColor: BROWN, eyes: "big", mouth: "flat", brows: "angry", blush: 0, extras: {"girl": ["glasses"], "woman": ["glasses"], "boy": ["glasses"], "man": ["glasses"]}, over: laptop },
  "group-parent": { hair: { girl: "bob", woman: "bun", boy: "short", man: "short" }, hairColor: BROWN, eyes: "happy", mouth: "smile", brows: "raised", blush: 1, over: lunchbox + firstAid },
  schemer: { hair: { girl: "long", woman: "wavy", boy: "side", man: "side" }, hairColor: BLACK, eyes: "sharp", mouth: "smirk", brows: "raised", blush: 0, over: pearls + phone },
  romantic: { hair: { girl: "long", woman: "wavy", boy: "curly", man: "side" }, hairColor: "#E0A43A", eyes: "cute", mouth: "smile", brows: "raised", blush: 2, over: loveLetter + rose },
  maker: { hair: { girl: "ponytail", woman: "short", boy: "spiky", man: "spiky" }, hairColor: BLACK, eyes: "big", mouth: "smile", brows: "raised", blush: 0, front: goggles, over: wrench },
  explorer: { hair: { girl: "bob", woman: "long", boy: "short", man: "side" }, hairColor: RED, eyes: "big", mouth: "smile", brows: "raised", blush: 1, front: fedora, over: magnifier },
  creator: { hair: { girl: "bob", woman: "long", boy: "short", man: "side" }, hairColor: "#fff", eyes: "big", mouth: "smile", brows: "normal", blush: 1, face: paint, front: beret, over: brush },
  helper: { hair: { girl: "bun", woman: "bun", boy: "short", man: "short" }, hairColor: BLACK, eyes: "happy", mouth: "big", brows: "raised", blush: 2, tie: "#fff", over: heartPillow },
  leader: { hair: { girl: "ponytail", woman: "bob", boy: "side", man: "short" }, hairColor: RED, eyes: "big", mouth: "big", brows: "angry", blush: 0, over: megaphone },
  organiser: { hair: { girl: "braids", woman: "long", boy: "short", man: "side" }, hairColor: GREY, eyes: "big", mouth: "smile", brows: "normal", blush: 0, extras: { girl: ["glasses"], boy: ["glasses"], woman: ["glasses"], man: ["glasses"] }, over: clipboard },
  "type-a": { hair: { girl: "ponytail", woman: "bob", boy: "spiky", man: "short" }, hairColor: BLACK, eyes: "sharp", mouth: "flat", brows: "angry", blush: 0, front: headset, over: stopwatch + badge("A") },
  "type-b": { hair: { girl: "long", woman: "wavy", boy: "short", man: "buzz" }, hairColor: "#fff", eyes: "sleepy", mouth: "smile", brows: "raised", blush: 0, extras: { girl: ["headphones"], boy: ["headphones"], woman: ["headphones"], man: ["headphones"] }, front: sunglasses, over: badge("B") },
  "type-c": { hair: { girl: "bun", woman: "bun", boy: "short", man: "side" }, hairColor: RED, eyes: "big", mouth: "flat", brows: "flat", blush: 0, frontFor: { girl: pencilBun, woman: pencilBun }, over: ruler + badge("C") },
  "type-d": { hair: { girl: "long", woman: "long", boy: "short", man: "short" }, hairColor: BLACK, eyes: "big", mouth: "smile", brows: "sad", blush: 2, front: scarf, over: mug + badge("D") },
  hero: { hair: { girl: "ponytail", woman: "long", boy: "spiky", man: "spiky" }, hairColor: BLACK, eyes: "big", mouth: "big", brows: "angry", blush: 0, behind: cape, face: heroMask, over: chestStar },
  sidekick: { hair: { girl: "bob", woman: "bob", boy: "spiky", man: "spiky" }, hairColor: GREY, eyes: "cute", mouth: "big", brows: "raised", blush: 2, front: starBand, over: straps },
  villain: { hair: { girl: "long", woman: "long", boy: "side", man: "side" }, hairColor: "#fff", eyes: "sharp", mouth: "smirk", brows: "angry", blush: 0, behind: villainCollar, front: horns(RED) },
  mentor: { hair: { girl: "braids", woman: "bun", boy: "short", man: "long" }, hairColor: "#fff", eyes: "happy", mouth: "smile", brows: "raised", blush: 0, face: roundGlasses, over: staff, overFor: { man: longBeard + staff } },
  sloth: { hair: { girl: "bob", woman: "long", boy: "short", man: "short" }, hairColor: LIGHT, eyes: "closed", mouth: "drool", brows: "sad", blush: 1, front: nightcap, over: zzz },
};

/** Results that have four versions. */
export const hasVersions = (typeId: string) => typeId in S;

/** Draws one result as a girl, boy, woman or man, with the visitor's skin colour. */
export function drawResult(typeId: string, who: Version, skin = "#fff") {
  const s = S[typeId];
  const child = who === "girl" || who === "boy";
  const figure: Figure = {
    who: who as Who,
    skin,
    hair: HAIR[s.hair[who]],
    hairColor: s.hairColor,
    eyes: s.eyes,
    open: (s.open ?? 0.86) + (child ? 0.06 : 0) - (who === "man" ? 0.08 : 0),
    mouth: s.mouth,
    brows: s.brows,
    blush: s.blush,
    tie: s.tie,
    extras: s.extras?.[who],
    bg: (backgrounds.patterns as Record<string, string>)[(backgrounds.use as Record<string, string>)[typeId]],
    behind: s.behind,
    face: s.face,
    front: s.frontFor?.[who] ?? s.front,
    over: s.overFor?.[who] ?? s.over,
  };
  return drawFigure(figure);
}
