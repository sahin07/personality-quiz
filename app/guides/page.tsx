import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta, pageSchema } from "@/lib/meta";
import Link from "next/link";
import { guides } from "@/lib/content";

const page = {
  title: "Personality Guides: Types, Traits & Meanings",
  description: "Short, plain guides to personality types, the Big Five traits, INFJ, Type A to D, anime dere types and more.",
  path: "/guides/",
  exactTitle: true,
};

export const metadata = pageMeta(page);

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={pageSchema("CollectionPage", page)} />
      <Breadcrumbs trail={[{ name: "Personality guides", path: page.path }]} />
      <div className="wrap section">
        <h1 className="page-title">Personality guides</h1>
        <ul className="guide-list">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link href={`/guides/${guide.slug}`}><strong>{guide.title}</strong>{guide.description}</Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
