/** A picture that moves. People who ask their device for less motion get the still version. */
export default function Art({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={`${src}#still`} />
      <img src={src} alt={alt} className={className} />
    </picture>
  );
}
