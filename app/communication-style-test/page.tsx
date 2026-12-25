import ScalePage, { scaleInfo } from "@/components/ScalePage";
import { pageMeta } from "@/lib/meta";

const slug = "communication-style-test";

export const metadata = pageMeta(scaleInfo(slug));

export default function Page() {
  return <ScalePage slug={slug} />;
}
