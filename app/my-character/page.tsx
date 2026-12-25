import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import LookBuilder from "@/components/LookBuilder";
import { pageMeta, pageSchema } from "@/lib/meta";

const page = {
  title: "Create Your Own Manga Character: Free Character Maker",
  description: "Create your own manga character for free. Choose boy, girl, man or woman, skin, hair, eyes and extras, then see it in your personality test results.",
  path: "/my-character/",
  image: "/cards/my-character.png",
  exactTitle: true,
};

export const metadata = pageMeta(page);

const FAQ = [
  { question: "Is the character maker free?", answer: "Yes. Make as many characters as you like. You don’t need an account." },
  { question: "Where is my character saved?", answer: "On this device, in your browser. When you finish a test, the look is also saved with that result, so your share card shows your character." },
  { question: "How do I get my character on another phone?", answer: "Tap “Copy my save link” and open the link on the other device. Then tap “Use this character”." },
  { question: "Which quizzes use my character?", answer: "Every quiz. Scale tests such as the personality test, the Big Five, the 16 personality types test, the Enneagram test, the emotional intelligence test, the thinking style test, the social personality test, the introvert or extrovert test and Personality Quest draw your character with a mood from your answers. Picture quizzes show their result drawings in your version." },
  { question: "Why does my character’s face change?", answer: "Your look stays the same, but the mood comes from your answers. Outgoing results smile more, calm results look relaxed, and nervous results get a little drop of sweat." },
  { question: "Can I change or remove my character?", answer: "Yes, at any time on this page. Results you already finished keep the look they had." },
];

export default function MyCharacterPage() {
  return (
    <>
      <JsonLd data={pageSchema("WebPage", page)} />
      <Breadcrumbs trail={[{ name: "My character", path: page.path }]} />
      <section className="wrap section look-page">
        <h1 className="page-title">Create your own manga character</h1>
        <p className="lead">Choose who you are and how you look. Your character then appears in your test results, your share cards and Personality Quest.</p>
        <LookBuilder />
      </section>
      <section className="band-top">
        <div className="wrap section article">
          <h2>A character that looks like you</h2>
          <p>Pick boy, girl, man, woman or neutral, then choose from 6 skin tones, 12 hair styles including braids, buzz cut and hijab, 5 hair colours, 4 eye styles and extras like glasses, a cap or headphones.</p>
          <p>Your character’s look stays the same, but its mood comes from your answers. Take the <Link href="/personality-test">free personality test</Link>, and your character smiles, blushes or looks calm depending on your result.</p>
          <h2>Questions people ask</h2>
          <Faq items={FAQ} />
        </div>
      </section>
    </>
  );
}
