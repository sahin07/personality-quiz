import Link from "next/link";
import { siteUrl } from "@/lib/content";
import JsonLd from "./JsonLd";

type Crumb = { name: string; path: string };

/** The path to this page, such as Home / Fun personality quizzes / 7 deadly sins test. The last one is the page itself. */
export default function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return (
    <>
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <ol>
          {all.map(({ name, path }, i) => (
            <li key={path}>{i < all.length - 1 ? <Link href={path}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: all.map(({ name, path }, i) => ({ "@type": "ListItem", position: i + 1, name, item: siteUrl + path })),
        }}
      />
    </>
  );
}
