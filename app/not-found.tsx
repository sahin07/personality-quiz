import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="wrap waiting">
      <h1>This page is missing a panel</h1>
      <p>The link may be old or mistyped.</p>
      <Link className="button" href="/">Go to the home page</Link>
    </div>
  );
}
