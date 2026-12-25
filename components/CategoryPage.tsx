import Link from "next/link";
import { categories, quizPages, type Category } from "@/lib/content";
import { pageSchema } from "@/lib/meta";
import Art from "./Art";
import Breadcrumbs from "./Breadcrumbs";
import Faq from "./Faq";
import JsonLd from "./JsonLd";

export default function CategoryPage({ category }: { category: Category }) {
  return (
    <>
      <JsonLd data={pageSchema("CollectionPage", { title: category.title, description: category.description, path: `/${category.slug}/`, image: `/cards/${category.quizzes[0].quiz}.png` })} />
      <Breadcrumbs trail={[{ name: category.heading, path: `/${category.slug}/` }]} />
      <div className="wrap category-page">
        <header className="category-top">
          <div className={`tile tile-${category.tone}`} aria-hidden="true"><Art src={category.image} /></div>
          <div className="stack">
            <h1 className="page-title">{category.heading}</h1>
            <p className="lead">{category.text[0]}</p>
          </div>
        </header>
        <ul className="quiz-cards">
          {category.quizzes.map(({ title, quiz }) => (
            <li key={quiz}>
              <Link href={`/${quiz}`} className="frame quiz-card">
                <img src={`/cards/small/${quiz}.webp`} alt={`${title} cover with manga characters`} width={600} height={315} loading="lazy" />
                <div>
                  <h2>{title}</h2>
                  <p>{quizPages[quiz].description}</p>
                  <span className="button">Start</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <section className="band-top">
        <div className="wrap section with-side">
          <div>
            <h2>About our {category.heading.toLowerCase().replace("movie and tv", "movie and TV").replace("free ", "")}</h2>
            {category.text.slice(1).map((text) => <p key={text} className="lead">{text}</p>)}
            <p className="lead">Want a longer adventure? Play <Link href="/quest">Personality Quest</Link>, our game with seven worlds and 11 endings.</p>
            <h2 className="spaced">Questions people ask</h2>
            <Faq items={category.faq} />
          </div>
          <nav className="side black" aria-label="More categories">
            <h2>More quizzes</h2>
            {categories.filter((c) => c.id !== category.id).map((c) => <Link key={c.id} href={`/${c.slug}`}>{c.heading}</Link>)}
            <Link href="/daily">Daily question</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
