import { getQuiz } from "@/lib/content";
import { saveResult, type Outcome } from "@/lib/db";
import { decodeLook, encodeLook } from "@/lib/look";
import { slowDown, tooMany } from "@/lib/limit";
import { findEnding, findSecond, isValidQuest, levelsFor, quest, scoreQuest } from "@/lib/quest";
import { getScaleTest, isValidScale, scoreScale } from "@/lib/scale";
import { isValidAnswers, scoreQuiz } from "@/lib/score";
import { fullQuiz, fullScaleTest } from "@/lib/full";

export async function POST(request: Request) {
  if (tooMany(request, "results", 20)) return slowDown();
  let body: { quiz?: unknown; answers?: unknown; look?: unknown; advanced?: unknown } | null;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send JSON." }, { status: 400 });
  }

  if (body?.quiz === quest.slug) {
    const advanced = body.advanced === true;
    if (!isValidQuest(body.answers, advanced) || body.answers.length < levelsFor(advanced).length) return unfinished();
    const scores = scoreQuest(body.answers, advanced);
    const ending = findEnding(scores);
    if (!advanced) return save({ quiz: quest.slug, scores, ending }, body.look);
    return save({ quiz: quest.slug, scores, ending, second: findSecond(scores), advanced: true }, body.look);
  }

  const scaleTest = typeof body?.quiz === "string" ? getScaleTest(body.quiz) : undefined;
  if (scaleTest) {
    const fullTest = fullScaleTest(scaleTest);
    if (fullTest && isValidScale(fullTest, body?.answers)) return save({ quiz: scaleTest.slug, scores: scoreScale(fullTest, body.answers), full: true }, body?.look);
    if (!isValidScale(scaleTest, body?.answers)) return unfinished();
    return save({ quiz: scaleTest.slug, scores: scoreScale(scaleTest, body.answers) }, body?.look);
  }

  const quiz = typeof body?.quiz === "string" ? getQuiz(body.quiz) : undefined;
  if (!quiz) return Response.json({ error: "Quiz not found." }, { status: 404 });
  // Quick answers match the quick questions; full answers match the quick plus the extra ones.
  const full = fullQuiz(quiz);
  if (full && isValidAnswers(full, body?.answers)) return save({ quiz: quiz.slug, ...scoreQuiz(full, body.answers), full: true }, body?.look);
  if (!isValidAnswers(quiz, body?.answers)) return unfinished();

  // The server works out the result, so it can't be faked from the browser.
  return save({ quiz: quiz.slug, ...scoreQuiz(quiz, body.answers) }, body?.look);
}

function unfinished() {
  return Response.json({ error: "Answer every question first." }, { status: 400 });
}

async function save(outcome: Outcome, look?: unknown) {
  try {
    const code = decodeLook(look);
    const result = await saveResult(code ? { ...outcome, look: encodeLook(code) } : outcome);
    return Response.json({ id: result.id }, { status: 201 });
  } catch (error) {
    console.error("Could not save the result", error);
    return Response.json({ error: "Could not save your result." }, { status: 500 });
  }
}
