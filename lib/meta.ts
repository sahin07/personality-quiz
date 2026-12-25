import type { Metadata } from "next";
import site from "@/data/site.json";
import { siteUrl } from "./content";

export type PageInfo = {
  title: string;
  description: string;
  /** With a slash at both ends, such as /about/. */
  path: string;
  /** The share picture, 1200 x 630. */
  image?: string;
  /** Use the title exactly as it is, without the site name behind it. */
  exactTitle?: boolean;
  article?: boolean;
};

const DEFAULT_IMAGE = "/cards/default.png";

/** Title, description, address, Open Graph and Twitter tags for one page. */
export function pageMeta({ title, description, path, image = DEFAULT_IMAGE, exactTitle, article }: PageInfo): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    title: exactTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_US", type: article ? "article" : "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** The schema.org description of one page. */
export function pageSchema(type: string, { title, description, path, image = DEFAULT_IMAGE }: PageInfo) {
  return {
    "@type": type,
    name: title,
    description,
    url: siteUrl + path,
    primaryImageOfPage: { "@type": "ImageObject", url: siteUrl + image },
    isPartOf: { "@type": "WebSite", name: site.name, url: `${siteUrl}/` },
  };
}
