"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { colorOf, decodeLook, encodeLook, LOOK_OPTIONS, randomLook, type Look } from "@/lib/look";
import { readLook, storeLook } from "@/lib/use-look";
import Character from "./Character";

const MOODS = [
  { name: "Happy", scores: [60, 55, 85, 80, 70] },
  { name: "Calm", scores: [50, 60, 50, 50, 90] },
  { name: "Shy", scores: [45, 55, 20, 70, 50] },
  { name: "Nervous", scores: [55, 50, 30, 40, 20] },
];
const START: Look = { who: "neutral", skin: "s1", hair: "bob", hairColor: "black", eyes: "big", extras: [] };
type Single = "who" | "skin" | "hair" | "hairColor" | "eyes";

export default function LookBuilder() {
  const [look, setLook] = useState<Look>(START);
  const [saved, setSaved] = useState<Look | null>(null);
  const [shared, setShared] = useState<Look | null>(null);
  const [mood, setMood] = useState(0);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const mine = readLook();
    setSaved(mine);
    if (mine) setLook(mine);
    const fromLink = decodeLook(new URLSearchParams(location.search).get("c"));
    if (fromLink && (!mine || encodeLook(fromLink) !== encodeLook(mine))) setShared(fromLink);
  }, []);

  const changed = !saved || encodeLook(saved) !== encodeLook(look);
  const set = <K extends Single>(key: K, value: Look[K]) => {
    setLook({ ...look, [key]: value });
    setStatus("");
  };
  const toggle = (id: Look["extras"][number]) => {
    setLook({ ...look, extras: look.extras.includes(id) ? look.extras.filter((e) => e !== id) : [...look.extras, id] });
    setStatus("");
  };

  function save(next = look) {
    storeLook(next);
    setSaved(next);
    setLook(next);
    setShared(null);
    setStatus("Saved on this device. Your next results will use this character.");
  }

  async function copyLink() {
    const link = `${location.origin}/my-character/?c=${encodeLook(look)}`;
    try {
      await navigator.clipboard.writeText(link);
      setStatus("Link copied. Open it on another phone or computer to get this character there.");
    } catch {
      setStatus(`Copy this link: ${link}`);
    }
  }

  function remove() {
    storeLook(null);
    setSaved(null);
    setLook(START);
    setStatus("Removed. Your results will draw a character from your answers again.");
  }

  const group = <K extends Single>(key: K, title: string, swatch = false) => (
    <fieldset className="look-group">
      <legend>{title}</legend>
      <div className={swatch ? "look-swatches" : "look-options"}>
        {LOOK_OPTIONS[key].map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={look[key] === o.id}
            className={swatch ? "look-swatch" : "look-option"}
            style={swatch ? { background: colorOf(key as "skin" | "hairColor", o.id) } : undefined}
            aria-label={swatch ? o.name : undefined}
            title={o.name}
            onClick={() => set(key, o.id as Look[K])}
          >
            {swatch ? "" : o.name}
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <>
      {shared && (
        <div className="frame shared-look">
          <div className="shared-face"><Character scores={MOODS[0].scores} look={shared} label={false} /></div>
          <div>
            <p><strong>This link has a saved character.</strong> Use it on this device?</p>
            <button type="button" className="button" onClick={() => save(shared)}>Use this character</button>
            <button type="button" className="text-button" onClick={() => setShared(null)}>No, thanks</button>
          </div>
        </div>
      )}
      <div className="split look-builder">
        <div className="look-preview">
          <div className="frame portrait">
            <Character scores={MOODS[mood].scores} look={look} label={false} />
            <p>{saved && !changed ? "Your character" : "Preview"}</p>
          </div>
          <div className="look-moods" role="group" aria-label="Try a mood">
            {MOODS.map((m, i) => (
              <button key={m.name} type="button" className="look-option" aria-pressed={mood === i} onClick={() => setMood(i)}>{m.name}</button>
            ))}
          </div>
          <p className="note">The mood changes with your answers in each test.</p>
        </div>
        <div className="stack">
          {group("who", "Who")}
          {group("skin", "Skin", true)}
          {group("hair", "Hair style")}
          {group("hairColor", "Hair colour", true)}
          {group("eyes", "Eyes")}
          <fieldset className="look-group">
            <legend>Extras</legend>
            <div className="look-options">
              {LOOK_OPTIONS.extras.map((o) => (
                <button key={o.id} type="button" className="look-option" aria-pressed={look.extras.includes(o.id)} onClick={() => toggle(o.id)}>{o.name}</button>
              ))}
            </div>
          </fieldset>
          <div className="look-actions">
            <button type="button" className="button button-big" disabled={!changed} onClick={() => save()}>{changed ? "Save my character" : "Saved"}</button>
            <button type="button" className="button button-outline" onClick={() => { setLook(randomLook()); setStatus(""); }}>Surprise me</button>
          </div>
          <p role="status" className="look-status">{status}</p>
          {saved && (
            <div className="look-actions">
              <button type="button" className="text-button" onClick={copyLink}>Copy my save link</button>
              <button type="button" className="text-button" onClick={remove}>Remove my character</button>
            </div>
          )}
          {saved && !changed && (
            <p>Now see it in action: take the <Link href="/personality-test">free personality test</Link> or play <Link href="/quest">Personality Quest</Link>.</p>
          )}
        </div>
      </div>
    </>
  );
}
