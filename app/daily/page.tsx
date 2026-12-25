import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta, pageSchema } from "@/lib/meta";
import DailyQuestion from "@/components/DailyQuestion";
import QuizList from "@/components/QuizList";
import { playable } from "@/lib/content";
import { questionFor, today } from "@/lib/daily";

export const dynamic = "force-dynamic";

const page = {
  title: "Daily Personality Question",
  description: "One quick question every day. Pick your answer, see what everyone else said, and keep your streak going.",
  path: "/daily/",
  image: "/cards/daily.png",
};

export const metadata = pageMeta(page);

export default function DailyPage() {
  const day = today();
  return (
    <>
      <JsonLd data={pageSchema("WebPage", page)} />
      <Breadcrumbs trail={[{ name: "Daily question", path: page.path }]} />
      <div className="wrap section">
        <p className="red"><strong>Daily question</strong></p>
        <DailyQuestion day={day} question={questionFor(day)} />
        <section className="next-block">
          <h2>Want more questions?</h2>
          <QuizList quizzes={playable} />
        </section>
      </div>
    </>
  );
}
