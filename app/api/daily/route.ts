import { today } from "@/lib/daily";
import { addVote } from "@/lib/db";
import { slowDown, tooMany } from "@/lib/limit";

export async function POST(request: Request) {
  if (tooMany(request, "daily", 10)) return slowDown();
  const body = await request.json().catch(() => null);
  if (body?.day !== today() || (body.choice !== 0 && body.choice !== 1)) {
    return Response.json({ error: "Reload the page for today’s question." }, { status: 400 });
  }
  try {
    return Response.json({ votes: await addVote(body.day, body.choice) });
  } catch (error) {
    console.error("Could not save the vote", error);
    return Response.json({ error: "Could not save your answer." }, { status: 500 });
  }
}
