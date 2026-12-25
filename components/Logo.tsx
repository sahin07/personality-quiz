import Link from "next/link";
import site from "@/data/site.json";

/** One row on computers, stacked on phones, and a version with a white edge for the black footer. */
export default function Logo({ light = false }: { light?: boolean }) {
  const wide = light ? "/art/logo-light.svg" : "/art/logo.svg";
  return (
    <Link href="/" className={light ? "logo logo-light" : "logo"} aria-label={`${site.name} home`}>
      <picture>
        {!light && <source media="(max-width: 760px) and (prefers-reduced-motion: reduce)" srcSet="/art/logo-stacked.svg#still" />}
        {!light && <source media="(max-width: 760px)" srcSet="/art/logo-stacked.svg" />}
        <source media="(prefers-reduced-motion: reduce)" srcSet={`${wide}#still`} />
        <img src={wide} alt="" />
      </picture>
    </Link>
  );
}
