import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Art from "@/components/Art";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryPage from "@/components/CategoryPage";
import JsonLd from "@/components/JsonLd";
import QuizGuide from "@/components/QuizGuide";
import { fullQuiz } from "@/lib/full";
import QuizPlayer from "@/components/QuizPlayer";
import { VersionedFace, VersionProvider } from "@/components/Versions";
import { categories, categoryOf, getQuiz, quizPages } from "@/lib/content";
import { pageMeta, pageSchema } from "@/lib/meta";

/** Quizzes (/7-deadly-sins-test/) and categories (/fun-personality-quizzes/) share this page, so their addresses stay short. */
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ first?: string | string[] }>;
};

const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

const info = (slug: string, { title, description }: { title: string; description: string }, cover: string) => ({
  title,
  description,
  path: `/${slug}/`,
  image: `/cards/${cover}.png`,
  exactTitle: true,
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  const page = category ?? (getQuiz(slug) && quizPages[slug]);
  if (!page) return {};
  return pageMeta(info(slug, page, category ? category.quizzes[0].quiz : slug));
}

export default async function QuizOrCategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (category) return <CategoryPage category={category} />;

  const quiz = getQuiz(slug);
  if (!quiz) notFound();
  const page = quizPages[slug];
  const parent = categoryOf(slug);

  const full = fullQuiz(quiz);
  const { first } = await searchParams;
  const firstAnswer =
    typeof first === "string" && /^\d$/.test(first) && Number(first) < quiz.questions[0].answers.length
      ? Number(first)
      : null;

  return (
    <>
      <JsonLd data={pageSchema("WebPage", info(slug, page, slug))} />
      <QuizPlayer slug={quiz.slug} questions={quiz.questions} fullQuestions={full?.questions} firstAnswer={firstAnswer}>
        <Breadcrumbs trail={[{ name: parent.heading, path: `/${parent.slug}/` }, { name: quiz.title, path: `/${slug}/` }]} />
        <section className="wrap split intro">
          <div className={`faces faces-${quiz.types.length}`}>
            <VersionProvider picker={false}>
              {quiz.types.map((type) => (
                <VersionedFace key={type.id} typeId={type.id} name={type.name}><Art src={type.image} alt={`${type.name} character`} /></VersionedFace>
              ))}
            </VersionProvider>
            {quiz.types.length === 7 && <Art src="/art/logo-eye.svg" className="faces-fill" />}
          </div>
          <div className="stack">
            <h1 className={/\w{12,}/.test(page.h1) ? "long-title" : undefined}>{page.h1}</h1>
            <p className="lead">{quiz.intro}</p>
            {full ? (
              <div className="modes">
                <button type="button" className="button button-big" data-start>Quick quiz: {quiz.questions.length} questions</button>
                <button type="button" className="button button-big button-black" data-start="full">Full test: {full.questions.length} questions</button>
                <p className="note">Quick takes about two minutes. Full takes about {Math.round(full.questions.length / 5)} minutes and gives a more reliable mix.</p>
              </div>
            ) : (
              <button type="button" className="button button-big" data-start>Start the quiz</button>
            )}
            <p className="note">{quiz.note}</p>
          </div>
        </section>
        <QuizGuide slug={slug} />
      </QuizPlayer>
    </>
  );
}
