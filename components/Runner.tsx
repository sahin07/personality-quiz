import { drawRunner } from "@/lib/runners";

/** The drawing comes from our own code, so it is safe to insert as HTML. */
export default function Runner({ quiz }: { quiz: string }) {
  return <svg className="runner" viewBox="-2 -6 104 106" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawRunner(quiz) }} />;
}
