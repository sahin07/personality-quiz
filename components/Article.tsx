import Link from "next/link";
import JsonLd from "./JsonLd";
import { articles, type Block } from "@/lib/articles";
import site from "@/data/site.json";
import { siteUrl } from "@/lib/content";

/** Turns [text](/path/) inside article text into links; everything else stays plain text. */
export function Text({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return part;
        return m[2].startsWith("/") ? <Link key={i} href={m[2]}>{m[1]}</Link> : <a key={i} href={m[2]} rel="noopener">{m[1]}</a>;
      })}
    </>
  );
}

export function Part({ block, label }: { block: Block; label: string }) {
  if (typeof block === "string") return <p><Text text={block} /></p>;
  if ("h3" in block) return <h3>{block.h3}</h3>;
  if ("ul" in block) return <ul className="article-list">{block.ul.map((li) => <li key={li}><Text text={li} /></li>)}</ul>;
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={`Table: ${label}`}>
      <table className="table">
        <thead><tr>{block.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{block.table.rows.map((row) => <tr key={row.join("|")}>{row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** The long article on a quiz page: table of contents, sections, sources and Article schema. */
export default function Article({ slug, description }: { slug: string; description: string }) {
  const path = `/${slug}/`;
  const image = `/cards/${slug}.png`;
  const a = articles[slug];
  if (!a) return null;
  return (
    <section className="band-top" aria-labelledby="article-title">
      <JsonLd
        data={{
          "@type": "Article",
          headline: a.headline,
          description,
          keywords: a.keywords.join(", "),
          image: siteUrl + image,
          datePublished: a.published,
          dateModified: a.updated,
          inLanguage: "en",
          author: { "@type": "Organization", name: `${site.name} editorial team`, url: `${siteUrl}/editorial-guidelines/` },
          publisher: { "@type": "Organization", name: site.name, url: `${siteUrl}/` },
          mainEntityOfPage: siteUrl + path,
        }}
      />
      <div className="wrap section article long-read">
        <h2 id="article-title" className="article-title">{a.headline}</h2>
        <p className="note">By the {site.name} editorial team. Updated <time dateTime={a.updated}>{new Date(a.updated + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>.</p>
        <nav className="frame toc" aria-label="In this article">
          <h3>In this article</h3>
          <ol>{a.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.heading}</a></li>)}</ol>
        </nav>
        {a.sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`}>{s.heading}</h2>
            {s.blocks.map((b, i) => <Part key={i} block={b} label={s.heading} />)}
          </section>
        ))}
        {a.sources.length > 0 && (
          <section id="sources" aria-labelledby="sources-h">
            <h2 id="sources-h">Sources and further reading</h2>
            <ul className="article-list sources">{a.sources.map((s) => <li key={s.text}>{s.url ? <a href={s.url} rel="noopener">{s.text}</a> : s.text}</li>)}</ul>
          </section>
        )}
      </div>
    </section>
  );
}
