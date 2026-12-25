import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Profile from "@/components/Profile";
import { catalog } from "@/lib/suggest";

export const metadata: Metadata = {
  title: "My profile",
  description: "All your personality quiz results in one place, saved on your device. No account needed.",
  // Each visitor's profile is different, so search engines skip it.
  robots: { index: false },
};

export default function MyProfilePage() {
  return (
    <>
      <Breadcrumbs trail={[{ name: "My profile", path: "/my-profile/" }]} />
      <section className="wrap section profile">
        <Profile catalog={catalog} />
      </section>
    </>
  );
}
