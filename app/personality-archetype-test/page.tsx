import ScalePage, { scaleInfo } from "@/components/ScalePage";
import { pageMeta } from "@/lib/meta";

const slug = "personality-archetype-test";

export const metadata = pageMeta(scaleInfo(slug));

export default function Page() {
  return <ScalePage slug={slug} />;
}
