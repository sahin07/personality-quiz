"use client";

import { createContext, useContext, useState } from "react";
import { colorOf } from "@/lib/look";
import { drawResult, hasVersions, VERSIONS, type Version } from "@/lib/result-art";
import { useLook } from "@/lib/use-look";

type Choice = Version | "original";
const Chosen = createContext<{ version: Choice; skin: string }>({ version: "original", skin: "#fff" });

/**
 * Shows quiz results as the original drawings or as girl, boy, woman or man versions.
 * It starts with the visitor's own character, if they made one.
 */
export function VersionProvider({ children, picker = true }: { children: React.ReactNode; picker?: boolean }) {
  const look = useLook();
  const [chosen, setChosen] = useState<Choice | null>(null);
  const version: Choice = chosen ?? (look && look.who !== "neutral" ? look.who : "original");
  const skin = look ? colorOf("skin", look.skin) : "#fff";

  return (
    <Chosen.Provider value={{ version, skin }}>
      {picker && (
        <div className="frame version-picker" role="group" aria-label="See every result as">
          <strong>See every result as</strong>
          {[{ id: "original" as const, name: "Original" }, ...VERSIONS].map((v) => (
            <button key={v.id} type="button" className="look-option" aria-pressed={version === v.id} onClick={() => setChosen(v.id)}>{v.name}</button>
          ))}
        </div>
      )}
      {children}
    </Chosen.Provider>
  );
}

/** One result picture. `children` is the original drawing. */
/** `cover` fills a tall box, keeping the bottom of the drawing, like object-fit: cover. */
export function VersionedFace({ typeId, name, cover = false, children }: { typeId: string; name: string; cover?: boolean; children: React.ReactNode }) {
  const { version, skin } = useContext(Chosen);
  if (version === "original" || !hasVersions(typeId)) return children;
  return <svg viewBox="0 0 400 420" preserveAspectRatio={cover ? "xMidYMax slice" : undefined} className="version-face" role="img" aria-label={`${name} character`} dangerouslySetInnerHTML={{ __html: drawResult(typeId, version, skin) }} />;
}
