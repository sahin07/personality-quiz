import Link from "next/link";
import type { QuizLink } from "@/lib/content";
import Arrow from "./Arrow";

export default function QuizList({ quizzes, onPick }: { quizzes: QuizLink[]; onPick?: () => void }) {
  return (
    <ul className="quiz-list">
      {quizzes.map(({ title, quiz }) => (
        <li key={quiz}><Link href={`/${quiz}`} onClick={onPick}>{title}<Arrow /></Link></li>
      ))}
    </ul>
  );
}
