import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Compare from "@/components/Compare";

export const metadata: Metadata = {
  title: "Compare with a friend",
  description: "See how well your personality matches a friend’s, quiz by quiz.",
  robots: { index: false },
};

export default function ComparePage() {
  return (
    <>
      <Breadcrumbs trail={[{ name: "My profile", path: "/my-profile/" }, { name: "Compare", path: "/compare/" }]} />
      <section className="wrap section profile">
        <Compare />
      </section>
    </>
  );
}
