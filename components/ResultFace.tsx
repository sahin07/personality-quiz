import { decodeLook } from "@/lib/look";
import type { Summary } from "@/lib/summary";
import Character from "./Character";
import ResultArt from "./ResultArt";

/** The picture for a result on the profile and compare pages, drawn with the character it was saved with. */
export default function ResultFace({ result }: { result: Summary }) {
  const look = decodeLook(result.look);
  return "typeId" in result.art
    ? <ResultArt typeId={result.art.typeId} image={result.art.image} name={result.name} look={look} />
    : <Character scores={result.art.face} look={look} label={false} />;
}
