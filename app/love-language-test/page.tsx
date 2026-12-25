import ScalePage, { scaleInfo } from "@/components/ScalePage";
import { pageMeta } from "@/lib/meta";

const slug = "love-language-test";

export const metadata = pageMeta(scaleInfo(slug));

export default function Page() {
  return <ScalePage slug={slug} />;
}
