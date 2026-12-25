import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { typesTest } from "@/lib/scale";
import typeChecks from "@/data/type-checks.json";

const asset = (...parts: string[]) => readFile(path.join(/* turbopackIgnore: true */ process.cwd(), ...parts));
const svgUrl = (svg: string | Buffer) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/** Share card for a type guide's quick check: /card/check/intj/?score=78 (add &shape=wide for a link preview). */
export async function GET(request: Request, { params }: { params: Promise<{ code: string }> }) {
  const code = (await params).code.toUpperCase();
  const query = new URL(request.url).searchParams;
  const score = Number(query.get("score"));
  const type = typesTest.types.find((t) => t.code === code);
  if (!type || !(code in typeChecks.types) || !Number.isInteger(score) || score < 0 || score > 100) return new Response("Not found", { status: 404 });
  const wide = query.get("shape") === "wide";

  const art = (typeChecks.art as Record<string, string>)[code];
  const [bold, black, logo, drawing] = await Promise.all([
    asset("assets", "archivo-latin-700-normal.woff"),
    asset("assets", "archivo-latin-900-normal.woff"),
    asset("public", "art", "logo.svg"),
    asset("public", "art", "characters", `${art}.svg`),
  ]);
  // The still drawing, without its blink and breathe animation.
  const character = svgUrl(drawing.toString().replace(/<style>[\s\S]*?<\/style>/, ""));
  const size = wide ? { width: 1200, height: 630 } : { width: 1080, height: 1920 };
  const box = wide ? { width: 560, height: 602 } : { width: 940, height: 900 };

  const picture = (
    <div style={{ ...box, display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", background: "#fff" }}>
      <img src={character} width={box.width} height={Math.round((box.width * 420) / 400)} />
    </div>
  );
  const words = (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", background: "#E5092F", color: "#fff", padding: wide ? "24px 36px" : "26px 44px 36px" }}>
      <div style={{ display: "flex", fontSize: wide ? 30 : 46 }}>I match</div>
      <div style={{ display: "flex", fontSize: wide ? 64 : 104, fontWeight: 900, lineHeight: 1.02, letterSpacing: "-0.03em" }}>{code} {score}%</div>
      <div style={{ display: "flex", fontSize: wide ? 30 : 46, marginBottom: wide ? 16 : 24 }}>{type.name}</div>
      <div style={{ display: "flex", height: wide ? 24 : 36, border: "4px solid #fff" }}>
        <div style={{ width: `${score}%`, height: "100%", background: "#fff" }} />
      </div>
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
        <div style={{ display: "flex", fontSize: 50, fontWeight: 900, letterSpacing: "-0.03em" }}>Am I an {code}? Quick check</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Archivo", data: bold, weight: 700 }, { name: "Archivo", data: black, weight: 900 }] },
  );
  const png = await sharp(Buffer.from(await image.arrayBuffer())).png({ palette: true, quality: 95, effort: 4, compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" } });
}
