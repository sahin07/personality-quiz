"use client";

import { useState } from "react";

type Props = { label?: string; text: string; url: string; card: string; fileName: string };

export default function ShareButtons({ label = "Share my result", text, url, card, fileName }: Props) {
  const [note, setNote] = useState("");

  async function share() {
    try {
      if (navigator.share) {
        // Phones can send the picture card itself. Others get the link.
        const blob = await (await fetch(card)).blob();
        const files = [new File([blob], fileName, { type: "image/png" })];
        await navigator.share(navigator.canShare?.({ files }) ? { text: `${text} ${url}`, files } : { text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setNote("Link copied. Paste it to a friend.");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") setNote(`Copy this link: ${url}`);
    }
  }

  return (
    <div className="stack">
      <button type="button" className="button" onClick={share}>{label}</button>
      <a className="button button-outline" href={card} download={fileName}>Download my card</a>
      <p aria-live="polite" className="note">{note}</p>
    </div>
  );
}
