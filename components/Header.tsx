"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Category } from "@/lib/content";
import Logo from "./Logo";
import QuizList from "./QuizList";
import { typeMenu } from "@/lib/type-menu";

const IN_ROW = 3;

export default function Header({ categories }: { categories: Category[] }) {
  // "" = closed, "more", "search", or a category id
  const [open, setOpen] = useState("");
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();

  const close = () => {
    setOpen("");
    setMenu(false);
    setQuery("");
  };
  const toggle = (panel: string) => {
    setOpen(open === panel ? "" : panel);
    setMenu(false);
  };

  useEffect(close, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const main = categories.slice(0, IN_ROW);
  const rest = categories.slice(IN_ROW);
  const category = categories.find((c) => c.id === open);
  const term = query.trim().toLowerCase();
  const hits = term
    ? categories.flatMap((c) =>
        c.quizzes.filter((q) => `${q.title} ${c.heading}`.toLowerCase().includes(term)),
      )
    : [];

  const typesHome = "/16-personality-types-test/";

  const tab = (id: string, name: string, active = open === id) => (
    <button key={id} type="button" aria-expanded={active} onClick={() => toggle(id)}>
      {name}
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 14 14"><path d="M1 4H13L7 11Z" fill="currentColor" /></svg>
    </button>
  );

  return (
    <header className="header">
      <div className="wrap header-row">
        <Logo />
        <nav aria-label="Main" className={menu ? "nav nav-open" : "nav"}>
          {tab("types", "16 personality test")}
          {main.map((c) => tab(c.id, c.name))}
          {tab("more", "More", open === "more" || rest.some((c) => c.id === open))}
          <Link href="/quest" className="red" onClick={close}>Quest game</Link>
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-button" aria-label="Search quizzes" aria-expanded={open === "search"} onClick={() => toggle("search")}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"><circle cx="10" cy="10" r="7" /><path d="M15.5 15.5L22 22" /></svg>
          </button>
          <Link href="/7-deadly-sins-test" className="button slant header-cta" onClick={close}>Take a quiz</Link>
          <button type="button" className="menu-button" aria-expanded={menu} onClick={() => { setMenu(!menu); setOpen(""); }}>Menu</button>
        </div>
      </div>

      {open && (
        <div className="panel">
          <div className="wrap">
            {category && (
              <>
                <p className="panel-title">{category.heading}</p>
                <p>{category.line}</p>
                <QuizList quizzes={category.quizzes} onPick={close} />
                <Link className="text-button see-all" href={`/${category.slug}`} onClick={close}>See all {category.name === "Movies & TV" ? "movie and TV quizzes" : category.heading.toLowerCase()}</Link>
              </>
            )}
            {open === "types" && (
              <div className="type-menu">
                <div className="type-menu-head">
                  <p className="panel-title">The 16 personality types</p>
                  <Link className="button slant" href={typesHome} onClick={close}>Find your type</Link>
                </div>
                {typeMenu.map((g) => (
                  <section key={g.id} className={`type-group type-${g.id}`} aria-labelledby={`menu-${g.id}`}>
                    <h2 id={`menu-${g.id}`}>{g.name} <span>({g.letters})</span></h2>
                    <p>{g.line}</p>
                    <ul>
                      {g.types.map((t) => (
                        <li key={t.code}>
                          <Link href={t.href} onClick={close}>
                            <strong>{t.name}</strong>
                            <span className="type-code">{t.code}</span>
                            <span className="type-line">{t.tagline}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            )}
            {open === "more" && (
              <ul className="quiz-list">
                {rest.map((c) => (
                  <li key={c.id}><button type="button" onClick={() => setOpen(c.id)}>{c.name}</button></li>
                ))}
                <li><Link href="/my-profile" onClick={close}>My profile</Link></li>
                <li><Link href="/my-character" onClick={close}>My character</Link></li>
                <li><Link href="/daily" onClick={close}>Daily question</Link></li>
                <li><Link href="/guides" onClick={close}>Guides</Link></li>
              </ul>
            )}
            {open === "search" && (
              <>
                <label className="search">
                  Search quizzes
                  <input type="search" autoFocus placeholder="Try sins or career" value={query} onChange={(e) => setQuery(e.target.value)} />
                </label>
                <p aria-live="polite">
                  {term && (hits.length ? `${hits.length} ${hits.length === 1 ? "quiz" : "quizzes"} found` : "No quiz found. Try “sins” or “career”.")}
                </p>
                <QuizList quizzes={hits} onPick={close} />
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
