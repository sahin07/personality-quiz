import { saveMessage } from "@/lib/db";
import { slowDown, tooMany } from "@/lib/limit";

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  if (tooMany(request, "contact", 3)) return slowDown();
  const body = await request.json().catch(() => null);
  // Only spam robots fill in the hidden "website" field. Pretend it worked.
  if (clean(body?.website, 10)) return Response.json({ ok: true });

  const name = clean(body?.name, 80);
  const email = clean(body?.email, 200);
  const message = clean(body?.message, 3000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
    return Response.json({ error: "Fill in every field." }, { status: 400 });
  }
  try {
    await saveMessage({ name, email, message });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Could not save the message", error);
    return Response.json({ error: "Could not save your message." }, { status: 500 });
  }
}
