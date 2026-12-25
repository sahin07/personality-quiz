import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMeta, pageSchema } from "@/lib/meta";
import Quest from "@/components/Quest";
import { getResult } from "@/lib/db";
import { getEnding, quest } from "@/lib/quest";

const page = {
  title: "Personality Quest: Free Personality Game",
  description: quest.description,
  path: "/quest/",
  image: "/cards/quest.png",
};

export const metadata = pageMeta(page);

export default async function QuestPage({ searchParams }: { searchParams: Promise<{ friend?: string | string[]; mode?: string | string[] }> }) {
  const { friend: id, mode } = await searchParams;
  const friend = typeof id === "string" ? await getResult(id) : undefined;
  const invite = friend && "scores" in friend && friend.quiz === quest.slug ? { id: friend.id, title: getEnding(friend.ending).title } : null;
  return (
    <>
      <JsonLd data={pageSchema("WebPage", page)} />
      <Quest friend={invite} startAdvanced={mode === "advanced"} />
      <section className="band-top">
        <div className="wrap section article">
          <h2>More ways to explore your personality</h2>
          <p>
            Personality Quest shows your character through choices in seven worlds. For a closer look at the traits behind your ending, take the{" "}
            <Link href="/big-five-personality-test">Big Five personality test</Link> or the quick <Link href="/personality-test">free personality test</Link>. To find a four-letter type, try the{" "}
            <Link href="/16-personality-types-test">16 personality types test</Link>, and to see what drives you, the <Link href="/enneagram-test">Enneagram test</Link>.
          </p>
          <p>
            Enjoyed the game side? The <Link href="/rpg-class-quiz">RPG class quiz</Link> finds your fantasy class, and the <Link href="/hero-or-villain-quiz">hero or villain quiz</Link> casts you in a film. You can browse
            everything in <Link href="/personality-tests">free personality tests</Link>, <Link href="/fun-personality-quizzes">fun personality quizzes</Link> and our <Link href="/guides">personality guides</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
