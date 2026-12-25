import Breadcrumbs from "./Breadcrumbs";

export type LegalSection = { id: string; heading: string; body: React.ReactNode };

/** Shared layout for Privacy, Terms, Disclaimer and similar pages: title, date, contents and sections. */
export default function LegalPage({ title, crumb, path, updated, intro, sections }: { title: string; crumb: string; path: string; updated: string; intro: React.ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <Breadcrumbs trail={[{ name: crumb, path }]} />
      <article className="wrap section article long-read legal">
        <h1 className="page-title">{title}</h1>
        <p className="note">Last updated: {updated}</p>
        <div className="lead">{intro}</div>
        <nav className="frame toc" aria-label="On this page">
          <h2 className="toc-title">On this page</h2>
          <ol>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.heading}</a></li>)}</ol>
        </nav>
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`}>{i + 1}. {s.heading}</h2>
            {s.body}
          </section>
        ))}
      </article>
    </>
  );
}
