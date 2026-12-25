import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import site from "@/data/site.json";
import { pageMeta } from "@/lib/meta";
import { guides, playable, siteUrl } from "@/lib/content";
import { guideArticles } from "@/lib/guide-articles";
import TypeCheck, { type CheckItem } from "@/components/TypeCheck";
import typeChecks from "@/data/type-checks.json";
import { typesTest } from "@/lib/scale";
import { typeCodeFromGuideSlug } from "@/lib/type-guides";
import { Part, Text } from "@/components/Article";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return guides.find((guide) => guide.slug === slug);
};

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await find(params);
  if (!guide) return {};
  return pageMeta({ ...guide, path: `/guides/${guide.slug}/`, image: `/cards/guide-${guide.slug}.png`, article: true, exactTitle: guide.slug in guideArticles });
}

export default async function GuidePage({ params }: Props) {
  const guide = await find(params);
  if (!guide) notFound();
  const quiz = playable.find((q) => q.quiz === guide.quiz);

  const path = `/guides/${guide.slug}/`;
  const long = guideArticles[guide.slug];
  // Type guides with a quick check: /guides/intj-personality-test/ -> INTJ
  const checkCode = typeCodeFromGuideSlug(guide.slug);
  const checkItems = checkCode ? (typeChecks.types as Record<string, CheckItem[]>)[checkCode] : undefined;
  const date = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
    <JsonLd
      data={{
        "@type": "Article",
        headline: long?.headline ?? guide.title,
        description: guide.description,
        url: siteUrl + path,
        image: `${siteUrl}/cards/guide-${guide.slug}.png`,
        ...(long && { keywords: long.keywords.join(", "), datePublished: long.published, dateModified: long.updated, inLanguage: "en", mainEntityOfPage: siteUrl + path }),
        author: { "@type": "Organization", name: long ? `${site.name} editorial team` : site.name, ...(long && { url: `${siteUrl}/editorial-guidelines/` }) },
        publisher: { "@type": "Organization", name: site.name },
      }}
    />
    <Breadcrumbs trail={[{ name: "Personality guides", path: "/guides/" }, { name: guide.title, path }]} />
    <div className="wrap section with-side">
      <article className="article">
        <h1 className="page-title">{guide.title}</h1>
        {long ? (
          <div className="long-read">
            <p className="note">By the {site.name} editorial team. Updated <time dateTime={long.updated}>{date(long.updated)}</time>.</p>
            <p className="lead"><Text text={long.lead} /></p>
            {quiz && !checkItems && <Link className="button" href={`/${quiz.quiz}`}>Take the free {quiz.title}</Link>}
            {checkItems && checkCode && <TypeCheck code={checkCode} name={typesTest.types.find((t) => t.code === checkCode)?.name ?? checkCode} art={(typeChecks.art as Record<string, string>)[checkCode]} items={checkItems} guides={guides.map((g) => g.slug)} url={siteUrl + path} />}
            {quiz && checkItems && <Link className="button" href={`/${quiz.quiz}`}>Take the free {quiz.title}</Link>}
            <nav className="frame toc" aria-label="In this guide">
              <h2>In this guide</h2>
              <ol>{checkItems && <li><a href="#quick-check">Am I an {checkCode}? Quick check</a></li>}{long.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.heading}</a></li>)}</ol>
            </nav>
            {long.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>{s.heading}</h2>
                {s.blocks.map((b, i) => <Part key={i} block={b} label={s.heading} />)}
              </section>
            ))}
            {long.sources.length > 0 && (
              <section id="sources" aria-labelledby="sources-h">
                <h2 id="sources-h">Sources and further reading</h2>
                <ul className="article-list sources">{long.sources.map((s) => <li key={s.text}>{s.url ? <a href={s.url} rel="noopener">{s.text}</a> : s.text}</li>)}</ul>
              </section>
            )}
          </div>
        ) : (
          guide.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.text}</p>
            </section>
          ))
        )}
        {quiz && <Link className="button button-big" href={`/${quiz.quiz}`}>Play: {quiz.title}</Link>}
      </article>
      <nav className="side black" aria-label="More guides">
        <h2>More guides</h2>
        {guides.filter((g) => g.slug !== guide.slug).map((g) => <Link key={g.slug} href={`/guides/${g.slug}`}>{g.title}</Link>)}
      </nav>
    </div>
    </>
  );
}
