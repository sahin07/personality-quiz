import Link from "next/link";
import { playable, quizPages } from "@/lib/content";

/** A row of quiz cards with covers, for the home page. */
export default function Shelf({ title, text, quizzes, more }: { title: string; text: string; quizzes: string[]; more?: { label: string; href: string } }) {
  const list = quizzes.map((slug) => playable.find((q) => q.quiz === slug)).filter((q) => q !== undefined);
  return (
    <section className="wrap section shelf">
      <div className="shelf-top">
        <div>
          <h2>{title}</h2>
          <p className="lead">{text}</p>
        </div>
        {more && <Link className="text-button" href={more.href}>{more.label}</Link>}
      </div>
      <ul className="quiz-cards">
        {list.map(({ title: name, quiz }) => (
          <li key={quiz}>
            <Link href={`/${quiz}`} className="frame quiz-card">
              <img src={`/cards/small/${quiz}.webp`} alt={`${name} cover with manga characters`} width={600} height={315} loading="lazy" />
              <div>
                <h3>{name.replace(/^./, (c) => c.toUpperCase())}</h3>
                <p>{quizPages[quiz].description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
