import Link from "next/link";
import { categories } from "@/lib/content";
import popular from "@/data/popular.json";
import site from "@/data/site.json";
import Logo from "./Logo";
import CookieSettingsButton from "./CookieSettingsButton";

type FooterLink = { title: string; href: string };

/** Shorter names for the footer, so links fit on one line. */
const SHORT: Record<string, string> = {
  "Free Big Five personality test": "Big Five test",
  "16 personality types test": "16 types test",
  "Free personality tests": "Personality tests",
  "Relationship and friendship quizzes": "Relationship quizzes",
};
const short = (title: string) => SHORT[title] ?? title.replace(" personality quizzes", " quizzes");

/** Each column is kept short, so no column is much longer than the others. */
const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Popular tests",
    links: [
      ...popular.slice(0, 7).map(({ title, quiz }) => ({ title: short(title), href: `/${quiz}` })),
      { title: "Browse all quizzes", href: "/#categories" },
    ],
  },
  { title: "Categories", links: categories.map((c) => ({ title: short(c.heading), href: `/${c.slug}` })) },
  {
    title: "Play",
    links: [
      { title: "Personality Quest", href: "/quest" },
      { title: "Daily question", href: "/daily" },
      { title: "Compare with a friend", href: "/compare" },
      { title: "My character", href: "/my-character" },
      { title: "My profile", href: "/my-profile" },
      { title: "Guides", href: "/guides" },
    ],
  },
  {
    title: "About",
    links: [
      { title: "About us", href: "/about" },
      { title: "How our quizzes work", href: "/how-our-quizzes-work" },
      { title: "Quiz methodology", href: "/quiz-methodology" },
      { title: "Editorial guidelines", href: "/editorial-guidelines" },
      { title: "Contact", href: "/contact" },
    ],
  },
];

const LEGAL: FooterLink[] = [
  { title: "Privacy policy", href: "/privacy-policy" },
  { title: "Terms", href: "/terms" },
  { title: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Logo light />
          <p className="footer-tagline">{site.tagline}</p>
          <p className="small">
            Free personality quizzes and tests with manga characters drawn from your answers. For entertainment and self-reflection, not a medical or psychological diagnosis.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.title} className="footer-col" aria-label={column.title}>
            <h2>{column.title}</h2>
            <ul>
              {column.links.map((link) => <li key={link.href}><Link href={link.href}>{link.title}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="footer-bottom">
        <div className="wrap footer-bottom-row">
          <p>© {new Date().getFullYear()} {site.name}. A <a href={site.runByUrl} rel="noopener">{site.runBy}</a> project. All rights reserved.</p>
          <nav aria-label="Legal">
            <ul>
              {LEGAL.map((link) => <li key={link.href}><Link href={link.href}>{link.title}</Link></li>)}
              {process.env.NEXT_PUBLIC_GA_ID && <li><CookieSettingsButton /></li>}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
