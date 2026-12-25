import Link from "next/link";
import { categoryOf, getQuiz, guides, playable, quizPages } from "@/lib/content";
import { hasVersions } from "@/lib/result-art";
import Art from "./Art";
import { VersionedFace, VersionProvider } from "./Versions";
import Faq from "./Faq";
import Article from "./Article";
import QuizList from "./QuizList";

/** Everything below the Start button of a quiz: what it is, all results, how it works, questions and related quizzes. */
export default function QuizGuide({ slug, children }: { slug: string; children?: React.ReactNode }) {
  const page = quizPages[slug];
  const quiz = getQuiz(slug);
  const category = categoryOf(slug);
  const guide = guides.find((g) => g.slug === page.guide);
  const name = playable.find((q) => q.quiz === slug)?.title ?? "quiz";
  const sameCategory = category.quizzes.filter((q) => q.quiz !== slug);
  const related = [...sameCategory, ...playable.filter((q) => q.quiz !== slug && !sameCategory.some((s) => s.quiz === q.quiz))].slice(0, 6);

  return (
    <>
      <section className="band-top">
        <div className="wrap section article">
          <h2>{quiz ? quiz.explain.title : page.aboutTitle}</h2>
          {quiz && <p>{quiz.explain.text}</p>}
          {page.about.map((text) => <p key={text}>{text}</p>)}
        </div>
      </section>
      {quiz && (
        <section className="dots band">
          <div className="wrap section">
            <h2 className="frame boxed">{page.results}</h2>
            <VersionProvider picker={quiz.types.some((t) => hasVersions(t.id))}>
            <div className="results-grid">
              {quiz.types.map((type) => (
                <article key={type.id} className="frame result-info">
                  <VersionedFace typeId={type.id} name={type.name} cover><Art src={type.image} alt={`${type.name}, ${name} result`} /></VersionedFace>
                  <div>
                    <h3>{type.name}</h3>
                    <p><strong>{/[.?!]$/.test(type.tagline) ? type.tagline : `${type.tagline}.`}</strong> {type.text}</p>
                    <p><strong>Every day:</strong> {type.daily}</p>
                    <p><strong>Strength:</strong> {type.power}</p>
                    <p><strong>Watch out:</strong> {type.watch}</p>
                    {type.jobs && <p><strong>Jobs to explore:</strong> {type.jobs.join(", ")}.</p>}
                  </div>
                </article>
              ))}
            </div>
            </VersionProvider>
          </div>
        </section>
      )}
      {children}
      <Article slug={slug} description={page.description} />
      <section className="band-top">
        <div className="wrap section with-side">
          <div>
            <h2>How it works</h2>
            <p className="lead">{page.how} <Link href="/how-our-quizzes-work">More about how we make our quizzes</Link>.</p>
            <h2 className="spaced">Questions people ask</h2>
            <Faq items={page.faq} />
            <p className="note spaced">
              This quiz is for entertainment and self-reflection. It is not a medical or psychological diagnosis. Read our <Link href="/disclaimer">disclaimer</Link>.
            </p>
          </div>
          <nav className="side black" aria-label="Related quizzes">
            <h2>Related quizzes</h2>
            {related.map((q) => <Link key={q.quiz} href={`/${q.quiz}`}>{q.title}</Link>)}
            <Link href={`/${category.slug}`}>All {category.heading.toLowerCase().replace("movie and tv", "movie and TV")}</Link>
            {guide && <Link href={`/guides/${guide.slug}`}>Guide: {guide.title}</Link>}
          </nav>
        </div>
      </section>
    </>
  );
}
