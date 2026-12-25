import "@fontsource-variable/archivo/wght.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Analytics from "@/components/Analytics";
import site from "@/data/site.json";
import { categories, siteUrl } from "@/lib/content";

/** Live site only. Development builds omit the tag so localhost scanners cannot find it. */
const GTM_ID = process.env.NODE_ENV === "production" ? "GTM-P4DG2TJ3" : "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `Free Personality Quizzes | ${site.name}`, template: `%s | ${site.name}` },
  description:
    "Free personality quizzes and personality tests with a main character: you. Full results, no account needed.",
  openGraph: { siteName: site.name, type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {GTM_ID ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`,
              }}
            />
          </>
        ) : null}
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header categories={categories} />
        <main id="main">{children}</main>
        <Footer />
        <Analytics id={process.env.NEXT_PUBLIC_GA_ID || undefined} />
      </body>
    </html>
  );
}
