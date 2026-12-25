"use client";

import Link from "next/link";
import { useState } from "react";
import type { Category } from "@/lib/content";
import Art from "./Art";
import QuizList from "./QuizList";

export default function CategoryPicker({ categories }: { categories: Category[] }) {
  const [id, setId] = useState("fun");
  const category = categories.find((c) => c.id === id) ?? categories[0];

  return (
    <>
      <div className="tiles">
        {categories.map((c) => (
          <button key={c.id} type="button" className={`tile tile-${c.tone}`} aria-pressed={c.id === category.id} onClick={() => setId(c.id)}>
            <Art src={c.image} />
            {c.name}
          </button>
        ))}
      </div>
      <div className="frame picked" aria-live="polite">
        <h3>{category.heading}</h3>
        <p>{category.line}</p>
        <QuizList quizzes={category.quizzes} />
        <Link className="text-button" href={`/${category.slug}`}>More about {category.name === "Movies & TV" ? "movie and TV quizzes" : category.heading.toLowerCase()}</Link>
      </div>
    </>
  );
}
