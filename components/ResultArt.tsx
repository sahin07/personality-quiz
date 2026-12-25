import { colorOf, type Look } from "@/lib/look";
import { drawResult, hasVersions, type Version } from "@/lib/result-art";
import Art from "./Art";

/** The girl, boy, woman or man version that matches a visitor's character, or null for the original drawing. */
export function versionFor(typeId: string, look?: Look | null): Version | null {
  return look && look.who !== "neutral" && hasVersions(typeId) ? look.who : null;
}

/** A quiz result's picture, in the visitor's version when there is one. The drawing comes from our own code. */
export default function ResultArt({ typeId, image, name, look, version: chosen }: { typeId: string; image: string; name: string; look?: Look | null; version?: Version | "original" | null }) {
  const version = chosen === "original" ? null : chosen ?? versionFor(typeId, look);
  if (!version) return <Art src={image} alt={`${name} character`} />;
  return (
    <svg
      viewBox="0 0 400 420"
      className="version-face"
      role="img"
      aria-label={`${name} character`}
      dangerouslySetInnerHTML={{ __html: drawResult(typeId, version, look ? colorOf("skin", look.skin) : "#fff") }}
    />
  );
}
