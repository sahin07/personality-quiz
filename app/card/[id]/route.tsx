import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { bigFive, describe, traitWord } from "@/lib/big-five";
import { characterScores, getScaleTest, scaleBars, scaleOutcome, typedScaleTests, typesTest } from "@/lib/scale";
import { drawCharacter } from "@/lib/character";
import { getResult } from "@/lib/db";
import { versionFor } from "@/components/ResultArt";
import { resultLead, getQuiz } from "@/lib/content";
import { colorOf, decodeLook } from "@/lib/look";
import { drawResult, hasVersions, VERSIONS, type Version } from "@/lib/result-art";
import { getEnding } from "@/lib/quest";

const asset = (...parts: string[]) => readFile(path.join(/* turbopackIgnore: true */ process.cwd(), ...parts));
const svgUrl = (svg: string | Buffer) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

type Bar = { name: string; short: string; value: number };

/** The words on the card for each kind of result. */
function cardText(quiz: string, scores: number[], ending?: string, advanced = false): { intro: string; title: string; footer: string; bars: Bar[] } {
  if (ending) {
    const bars = bigFive.traits.map((t, i) => ({ name: t.name, short: traitWord(i, scores[i]), value: scores[i] }));
    return { intro: advanced ? "Advanced mode: I finished as" : "I finished as", title: getEnding(ending).title, footer: "Play Personality Quest", bars };
  }
  if (typedScaleTests.includes(quiz)) {
    const test = getScaleTest(quiz)!;
    const { type, intro } = scaleOutcome(quiz, scores);
    const all = scaleBars(quiz, scores).map((b) => ({ name: quiz === typesTest.slug ? b.short : b.trait.name, short: b.short, value: b.cardValue }));
    // A card has room for about six bars, so tests with more traits show their top five.
    const bars = all.length > 6 ? [...all].sort((a, b) => b.value - a.value).slice(0, 5) : all;
    return { intro: intro.replace(/^You are/, "I am").replace(/^Your /, "My "), title: type.name, footer: `Free ${test.title.replace(/^Free /, "").replace(/^(?!Enneagram|Big Five)[A-Z](?=[a-z])/, (c) => c.toLowerCase())}`, bars };
  }
  const bars = bigFive.traits.map((t, i) => ({ name: t.name, short: traitWord(i, scores[i]), value: scores[i] }));
  return { intro: "I am", title: describe(scores), footer: bigFive.title, bars };
}

/** Draws the picture card for a Big Five or Personality Quest result. Add ?shape=wide for the link preview. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const saved = await getResult((await params).id);
  if (!saved) return new Response("Not found", { status: 404 });
  // Quiz results have ready-made cards, except for the girl, boy, woman and man versions, drawn here.
  const look = decodeLook(saved.look);
  const typeResult = "type" in saved ? saved : null;
  const quiz = typeResult ? getQuiz(typeResult.quiz) : undefined;
  const type = quiz?.types.find((t) => t.id === typeResult?.type);
  const query = new URL(request.url).searchParams;
  const wide = query.get("shape") === "wide";
  // ?as= picks the look for the card. "original" uses the ready-made card.
  const as = query.get("as");
  if (type && as === "original") return Response.redirect(new URL(`/cards/${type.id}${wide ? "-wide" : ""}.png`, request.url), 307);
  const chosen = VERSIONS.find((v) => v.id === as)?.id as Version | undefined;
  const version = type ? (chosen && hasVersions(type.id) ? chosen : versionFor(type.id, look)) : null;
  if (!("scores" in saved) && !(quiz && type && version)) return new Response("Not found", { status: 404 });

  const scores = "scores" in saved ? saved.scores : [];
  const [bold, black, lines, logo] = await Promise.all([
    asset("assets", "archivo-latin-700-normal.woff"),
    asset("assets", "archivo-latin-900-normal.woff"),
    asset("public", "art", "speed-lines.svg"),
    asset("public", "art", "logo.svg"),
  ]);
  const text =
    quiz && type && !("scores" in saved)
      ? {
          intro: resultLead(quiz, type.name, "me"),
          title: type.name,
          footer: quiz.title.replace(/^./, (c) => c.toUpperCase()),
          bars: saved.mix.slice(0, 4).map((m) => {
            const name = quiz.types.find((t) => t.id === m.type)?.name ?? m.type;
            return { name, short: name, value: m.percent };
          }),
        }
      : cardText(saved.quiz, scores, "ending" in saved ? saved.ending : undefined, "advanced" in saved && !!saved.advanced);
  const character = svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="840" viewBox="0 0 400 420">${version && type ? drawResult(type.id, version, look ? colorOf("skin", look.skin) : "#fff") : drawCharacter(characterScores(saved.quiz, scores), look)}</svg>`,
  );
  const size = wide ? { width: 1200, height: 630 } : { width: 1080, height: 1920 };
  const art = wide ? { width: 560, height: 602 } : { width: 940, height: 900 };
  const face = wide ? { width: 520, height: 546 } : { width: 800, height: 840 };

  const picture = (
    <div style={{ ...art, display: "flex", alignItems: "flex-end", justifyContent: "center", position: "relative", overflow: "hidden", background: "#fff" }}>
      <img src={svgUrl(lines)} width={art.width} height={art.width} style={{ position: "absolute", left: 0, top: 0 }} />
      <img src={character} {...(version ? { width: art.width, height: Math.round((art.width * 420) / 400) } : face)} />
    </div>
  );
  const many = text.bars.length > 5;
  const bars = text.bars.map((bar) => (
    <div key={bar.name} style={{ display: "flex", alignItems: "center", marginTop: many ? (wide ? 5 : 10) : wide ? 10 : 16, fontSize: many ? (wide ? 19 : 30) : wide ? 24 : 36 }}>
      <div style={{ width: wide ? 196 : 366, display: "flex" }}>{wide ? bar.short : bar.name}</div>
      <div style={{ flex: 1, height: many ? (wide ? 14 : 24) : wide ? 20 : 30, display: "flex", border: "4px solid #fff" }}>
        <div style={{ width: `${bar.value}%`, height: "100%", background: "#fff" }} />
      </div>
      <div style={{ width: wide ? 56 : 84, display: "flex", justifyContent: "flex-end" }}>{bar.value}</div>
    </div>
  ));
  const words = (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", background: "#E5092F", color: "#fff", padding: wide ? "24px 36px" : "26px 44px 36px" }}>
      <div style={{ display: "flex", fontSize: wide ? 30 : 46 }}>{text.intro}</div>
      <div style={{ display: "flex", fontSize: wide ? 58 : 92, fontWeight: 900, lineHeight: 1.02, letterSpacing: "-0.03em", marginBottom: wide ? 14 : 20 }}>{text.title}</div>
      {bars}
    </div>
  );

  const image = new ImageResponse(
    wide ? (
      <div style={{ ...size, display: "flex", border: "14px solid #0B0B0D", fontFamily: "Archivo", fontWeight: 700 }}>
        <div style={{ display: "flex", borderRight: "14px solid #0B0B0D" }}>{picture}</div>
        {words}
      </div>
    ) : (
      <div style={{ ...size, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", background: "#fff", color: "#0B0B0D", padding: "56px 56px 60px", fontFamily: "Archivo", fontWeight: 700 }}>
        <img src={svgUrl(logo)} width={800} height={112} />
        <div style={{ width: 968, height: 1600, display: "flex", flexDirection: "column", border: "14px solid #0B0B0D" }}>
          <div style={{ display: "flex", borderBottom: "14px solid #0B0B0D" }}>{picture}</div>
          {words}
        </div>
        <div style={{ display: "flex", fontSize: 50, fontWeight: 900, letterSpacing: "-0.03em" }}>{text.footer}</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: bold, weight: 700 },
        { name: "Archivo", data: black, weight: 900 },
      ],
    },
  );
  // Fewer colours make the card about a third of the size, with no visible change (the cards are flat drawings).
  const png = await sharp(Buffer.from(await image.arrayBuffer())).png({ palette: true, quality: 95, effort: 4, compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" } });
}
