import { getResults } from "@/lib/db";
import { slowDown, tooMany } from "@/lib/limit";
import { summarize, type Summary } from "@/lib/summary";

const ID = /^[a-z0-9]{10}$/;

/** Short versions of up to 60 saved results, for the profile and friend compare pages. Unknown ids are left out. */
export async function GET(request: Request) {
  if (tooMany(request, "profile", 60)) return slowDown();
  const ids = [...new Set((new URL(request.url).searchParams.get("ids") ?? "").split(/[-+ ,]/).filter((id) => ID.test(id)))].slice(0, 60);
  const results = (await getResults(ids)).map(summarize).filter((s): s is Summary => !!s);
  return Response.json({ results }, { headers: { "Cache-Control": "no-store" } });
}
