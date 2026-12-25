import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import Art from "@/components/Art";
import QuestResult from "@/components/QuestResult";
import PlayNext from "@/components/PlayNext";
import BigFiveResult from "@/components/BigFiveResult";
import ResultArt, { versionFor } from "@/components/ResultArt";
import ScaleResult from "@/components/ScaleResult";
import ShareButtons from "@/components/ShareButtons";
import { bigFive, describe } from "@/lib/big-five";
import { resultLead, getQuiz, siteUrl } from "@/lib/content";
import { getResult, getTypeShare } from "@/lib/db";
import { decodeLook } from "@/lib/look";
import { getEnding, quest } from "@/lib/quest";
import { hasVersions, VERSIONS, type Version } from "@/lib/result-art";
import { getScaleTest, scaleOutcome, typedScaleTests } from "@/lib/scale";
import { suggestFor } from "@/lib/suggest";

function scaleTitle(quiz: string, scores: number[]) {
  return `${scaleOutcome(quiz, scores).short}. ${getScaleTest(quiz)!.title}`;
}

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ with?: string | string[]; as?: string | string[] }> };

type Choice = Version | "original";
/** The look picked with ?as=, if it is one this result has. */
function chosenLook(typeId: string, as: unknown): Choice | null {
  if (as === "original") return "original";
  return VERSIONS.some((v) => v.id === as) && hasVersions(typeId) ? (as as Version) : null;
}

const load = cache(async (id: string) => {
  const saved = await getResult(id);
  if (!saved) return null;
  if ("scores" in saved) {
    const { scores, ending } = saved;
    const look = decodeLook(saved.look);
    if (saved.quiz === quest.slug) return { kind: "quest" as const, scores, ending, look, second: "second" in saved ? saved.second : undefined, advanced: "advanced" in saved && !!saved.advanced };
    if (typedScaleTests.includes(saved.quiz)) return { kind: "scale" as const, quiz: saved.quiz, scores, look, full: "full" in saved && !!saved.full };
    return { kind: "big-five" as const, scores, look, full: "full" in saved && !!saved.full };
  }
  const quiz = getQuiz(saved.quiz);
  const type = quiz?.types.find((t) => t.id === saved.type);
  return quiz && type ? { kind: "type" as const, mix: saved.mix, quiz, type, look: decodeLook(saved.look), full: "full" in saved && !!saved.full } : null;
});

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { id } = await params;
  const as = (await searchParams).as;
  const found = await load(id);
  if (!found) return {};
  if (found.kind !== "type") {
    const title = found.kind === "scale" ? scaleTitle(found.quiz, found.scores) : found.kind === "quest" ? `${getEnding(found.ending).title}${found.advanced ? " (advanced)" : ""}. ${quest.title}` : `${describe(found.scores)}. ${bigFive.title}`;
    return {
      title,
      robots: { index: false },
      openGraph: { title, images: [`/card/${id}/?shape=wide`] },
      twitter: { card: "summary_large_image" },
    };
  }
  const { quiz, type } = found;
  const picked = chosenLook(type.id, as);
  const personal = picked ? picked !== "original" : versionFor(type.id, found.look);
  const title = `${resultLead(quiz, type.name, "me")} ${type.name}. ${quiz.title}`;
  return {
    title,
    description: type.text,
    // Personal result pages stay out of Google. The quiz page is the one to rank.
    robots: { index: false },
    openGraph: { title, description: type.tagline, images: [personal ? `/card/${id}/?shape=wide${picked ? `&as=${picked}` : ""}` : `/cards/${type.id}-wide.png`] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ResultPage({ params, searchParams }: Props) {
  const { id } = await params;
  const found = await load(id);
  if (!found) notFound();
  if (found.kind === "quest") {
    const friendId = (await searchParams).with;
    const friend = typeof friendId === "string" && friendId !== id ? await load(friendId) : null;
    return <QuestResult id={id} scores={found.scores} ending={found.ending} second={found.second} advanced={found.advanced} look={found.look} friend={friend?.kind === "quest" ? friend : undefined} />;
  }
  if (found.kind === "scale") return <ScaleResult id={id} quiz={found.quiz} scores={found.scores} look={found.look} full={found.full} />;
  if (found.kind === "big-five") return <BigFiveResult id={id} scores={found.scores} look={found.look} full={found.full} />;
  const { mix, quiz, type, look, full } = found;
  const picked = chosenLook(type.id, (await searchParams).as);
  const personal = picked ? picked !== "original" : !!versionFor(type.id, look);
  const current: Choice = picked ?? versionFor(type.id, look) ?? "original";
  const asQuery = picked ? `?as=${picked}` : "";
  const share = await getTypeShare(quiz.slug, type.id);
  const nameOf = (typeId: string) => quiz.types.find((t) => t.id === typeId)?.name ?? typeId;

  return (
    <>
      <section className="wrap split result">
        <div className="frame result-card">
          <ResultArt typeId={type.id} image={type.image} name={type.name} look={look} version={picked} />
          <div>
            <strong>{resultLead(quiz, type.name, "you")}</strong>
            <h1>{type.name}</h1>
          </div>
        </div>
        <div className="stack">
          <h2>{type.tagline}</h2>
          <p className="lead">{type.text}</p>
          <dl className="facts">
            <div><dt>Your power</dt><dd>{type.power}</dd></div>
            <div><dt>Every day</dt><dd>{type.daily}</dd></div>
            <div><dt>Watch out</dt><dd>{type.watch}</dd></div>
            <div><dt>Your side quest</dt><dd>{type.sideQuest}</dd></div>
            {type.jobs && <div><dt>Jobs to explore</dt><dd>{type.jobs.join(", ")}.</dd></div>}
            {share !== null && <div><dt>How rare is it?</dt><dd>{share}% of players got this type.</dd></div>}
            <div>
              <dt>Your mix{full && <> <span className="full-badge">Full test</span></>}</dt>
              <dd>
                {mix.map((m) => (
                  <span key={m.type} className="mix">
                    <span>{nameOf(m.type)}</span>
                    <span className="mix-bar"><span style={{ width: `${m.percent}%` }} /></span>
                    <strong>{m.percent}%</strong>
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          {hasVersions(type.id) && (
            <nav className="version-picker card-look" aria-label="Choose the look for your card">
              <strong>Your card as</strong>
              {[{ id: "original" as const, name: "Original" }, ...VERSIONS].map((v) => (
                <Link key={v.id} className="look-option" href={`/result/${id}/?as=${v.id}`} replace scroll={false} aria-current={current === v.id ? "true" : undefined}>{v.name}</Link>
              ))}
            </nav>
          )}
          <ShareButtons
            text={`${resultLead(quiz, type.name, "me")} ${type.name}: ${type.tagline.toLowerCase()}. ${quiz.title}`}
            url={`${siteUrl}/result/${id}/${asQuery}`}
            card={personal ? `/card/${id}/${asQuery}` : `/cards/${type.id}.png`}
            fileName={`${type.id}-card.png`}
          />
          <Link className="text-button" href={`/${quiz.slug}`}>{full ? "Take the quiz again" : "Take the quiz"}</Link>
        </div>
      </section>
      <section className="wrap next">
          <h2>Play next</h2>
        <PlayNext list={suggestFor(quiz.slug)} />
      </section>
      <section className="black">
        <div className="wrap section">
          <h2>Meet all {quiz.types.length} types</h2>
          <ul className="all-types">
            {quiz.types.map((t) => (
              <li key={t.id}><ResultArt typeId={t.id} image={t.image} name={t.name} look={look} /><strong>{t.name}</strong>{t.tagline}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
