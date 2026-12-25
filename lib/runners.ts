/** The little characters that run along the progress bar, as the inside of an SVG (100 x 100). */
const RED = "#E5092F";
const BLACK = "#0B0B0D";
const GREY = "#B9B9C1";

const line = (d: string, width = 5, color = BLACK, fill = "none") =>
  `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shape = (d: string, fill: string, width = 4) => line(d, width, BLACK, fill);
const part = (name: string, inside: string) => `<g class="${name}">${inside}</g>`;

const legs = (x: number, y: number) =>
  part("leg-a", line(`M${x} ${y}V95H${x + 6}`, 6)) + part("leg-b", line(`M${x + 10} ${y}V95H${x + 16}`, 6));
const face = (x: number, y: number) =>
  part("eyes", `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="5.4" fill="${BLACK}"/><ellipse cx="${x + 14}" cy="${y}" rx="3.4" ry="5.4" fill="${BLACK}"/>`) +
  line(`M${x + 4} ${y + 9}Q${x + 8} ${y + 14} ${x + 12} ${y + 9}`, 3);

type Person = { hair: string; hairColor?: string; body?: string; behind?: string; held?: string; front?: string };

const SHORT = "M25 40Q22 10 50 10Q80 10 77 38Q70 26 58 28Q40 32 25 40Z";

function person({ hair, hairColor = BLACK, body = RED, behind = "", held = "", front = "" }: Person) {
  return [
    behind,
    part("arm-b", line("M58 66L70 76", 6)),
    legs(43, 80),
    shape("M38 62H64L67 84H35Z", body),
    `<circle cx="51" cy="38" r="25" fill="#fff" stroke="${BLACK}" stroke-width="4"/>`,
    face(51, 40),
    shape(hair, hairColor, 3),
    front,
    part("arm-a", line("M42 66L30 77", 6) + held),
  ].join("");
}

const HEART = "M84 22L74 12A5.5 5.5 0 0 1 84 6A5.5 5.5 0 0 1 94 12Z";

const RUNNERS: Record<string, string> = {
  "dere-personality-test": person({
    hair: "M26 44Q20 8 52 9Q82 10 77 40L68 24L60 34L50 22L40 36Z",
    behind: part("tail", shape("M32 20Q4 22 6 62Q18 58 24 48Q30 36 34 30Z", BLACK, 3)),
    front: part("float", `<path d="${HEART}" fill="${RED}"/>`),
  }),
  "what-animal-am-i": [
    part("tail", shape("M26 62Q2 60 4 34Q22 36 32 54Z", RED) + `<path d="M5 37Q12 38 17 43L8 50Q5 44 5 37Z" fill="#fff"/>`),
    part("leg-b", line("M36 74V94M70 74V94", 6)),
    part("leg-a", line("M30 74V94M64 74V94", 6)),
    shape("M24 66Q24 52 42 52H66Q76 56 76 68Q76 80 64 80H34Q24 78 24 66Z", RED),
    shape("M52 30L48 6L64 18H74L90 6L88 32L96 46L72 60L48 46Z", RED),
    `<path d="M52 47Q64 42 72 50Q80 42 93 47L72 58Z" fill="#fff"/>`,
    part("eyes", `<ellipse cx="64" cy="35" rx="3.4" ry="5" fill="${BLACK}"/><ellipse cx="80" cy="35" rx="3.4" ry="5" fill="${BLACK}"/>`),
    `<circle cx="72" cy="50" r="4" fill="${BLACK}"/>`,
  ].join(""),
  "7-deadly-sins-test": person({
    hair: "M25 38Q24 11 51 11Q78 11 77 38Q66 34 58 20Q46 34 25 38Z",
    body: BLACK,
    behind: part("tail", line("M36 76Q14 82 12 60", 4, RED) + `<path d="M12 48L4 62H20Z" fill="${RED}"/>`),
    front: shape("M30 18L24 0L42 10ZM72 18L78 0L60 10Z", RED, 3),
  }),
  "career-personality-test": person({
    hair: SHORT,
    body: "#fff",
    front: `<path d="M48 62H56L58 78L52 83L46 78Z" fill="${RED}"/>`,
    held: shape("M14 76H36V92H14Z", RED) + line("M21 76V71H29V76", 3),
  }),
  "type-a-b-c-d-personality-test": [
    legs(40, 78),
    part("arm-b", line("M70 54L84 46", 6)),
    part("arm-a", line("M28 56L14 64", 6)),
    shape("M38 8H62L84 82H64L60 68H40L36 82H16Z", RED),
    `<circle cx="43" cy="42" r="8" fill="#fff"/><circle cx="60" cy="42" r="8" fill="#fff"/>`,
    part("eyes", `<circle cx="45" cy="42" r="4" fill="${BLACK}"/><circle cx="62" cy="42" r="4" fill="${BLACK}"/>`),
    line("M46 56Q52 62 58 56", 3, "#fff"),
  ].join(""),
  "hero-or-villain-quiz": person({
    hair: "M25 38L22 20L34 22L36 8L48 16L60 5L64 17L78 14L77 38L66 26L56 30L46 24L36 34Z",
    body: BLACK,
    behind: part("tail", shape("M40 62L4 58Q12 70 2 84Q24 88 40 80Z", RED)),
    front: `<path d="M27 35H76V44Q70 49 62 44Q54 49 46 45Q34 48 27 42Z" fill="${RED}"/>${part("eyes", '<ellipse cx="51" cy="40" rx="4.5" ry="4" fill="#fff"/><ellipse cx="66" cy="40" rx="4.5" ry="4" fill="#fff"/>')}`,
  }),
  "rpg-class-quiz": person({
    hair: "M24 46V34Q26 10 51 10Q76 10 78 34V46L70 34H34Z",
    hairColor: GREY,
    body: GREY,
    front: shape("M48 12Q40 -2 16 4Q24 10 22 20Q34 12 48 12Z", RED, 3),
    held: part("sword", line("M26 78L8 46", 6, BLACK) + line("M25 76L9 48", 2, "#fff") + line("M18 74L30 68", 4, RED)),
  }),
  "texting-style-quiz": [
    legs(40, 80),
    part("arm-b", line("M68 52L84 42", 6)),
    part("arm-a", line("M30 56L16 66", 6)),
    `<rect x="26" y="6" width="46" height="78" rx="9" fill="${BLACK}"/><rect x="31" y="15" width="36" height="56" fill="#fff"/><circle cx="49" cy="77" r="3" fill="#fff"/>`,
    face(45, 38),
    part("float", shape("M66 0H98V20H84L76 28V20H66Z", RED, 3) + `<path d="M75 10H77M82 10H84M89 10H91" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`),
  ].join(""),
  "big-five-personality-test": [
    legs(42, 74),
    part("arm-b", line("M76 52L90 42", 6)),
    part("arm-a", line("M24 54L10 64", 6)),
    shape("M26 70Q10 66 14 50Q6 36 20 28Q22 12 38 14Q50 4 62 13Q78 10 82 26Q96 34 88 48Q94 64 78 70Q66 80 52 73Q38 80 26 70Z", RED),
    line("M50 10V22Q42 24 42 32M24 34Q32 32 34 38M78 30Q70 30 68 36M20 56Q28 54 30 60M82 56Q74 54 72 60", 3, "#fff"),
    `<circle cx="44" cy="46" r="8" fill="#fff"/><circle cx="62" cy="46" r="8" fill="#fff"/>`,
    part("eyes", `<circle cx="46" cy="46" r="4" fill="${BLACK}"/><circle cx="64" cy="46" r="4" fill="${BLACK}"/>`),
    line("M48 60Q54 66 60 60", 3, "#fff"),
  ].join(""),
  quest: person({
    hair: "M14 32Q26 30 30 18Q34 6 52 6Q70 6 74 18Q78 28 90 30Q72 38 52 36Q32 38 14 32Z",
    hairColor: RED,
    body: "#fff",
    behind: shape("M18 56H40V84H18Z", BLACK),
    held: part("tail", line("M28 80V30", 4) + `<path d="M27 30L6 37L27 46Z" fill="${RED}"/>`),
  }),
};

export const drawRunner = (quiz: string) => RUNNERS[quiz] ?? RUNNERS["big-five-personality-test"];
