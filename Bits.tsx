import Image from "next/image";
import Link from "next/link";

// Reusable archival UI primitives ported from the original magazine.
// Each is a small, presentational, server-compatible component.

export function SectionLabel({
  children,
  color = "oxblood",
}: {
  children: React.ReactNode;
  color?: "oxblood" | "bronze";
}) {
  return (
    <span
      className="section-label font-sans text-[0.7rem] uppercase tracking-[0.2em]"
      style={{ borderColor: color === "bronze" ? "#8c6a4f" : "#722f37" }}
    >
      {children}
    </span>
  );
}

export function Ornament() {
  return <div className="ornament" aria-hidden />;
}

export function PullQuote({ children }: { children: React.ReactNode }) {
  return <blockquote className="pull-quote text-lg sm:text-xl">{children}</blockquote>;
}

export function CompetencyTag({ name }: { name: string }) {
  return (
    <span className="inline-block border border-bronze-light/60 px-3 py-1 font-sans text-[0.65rem] uppercase tracking-[0.15em] text-bronze">
      {name}
    </span>
  );
}

export function SocialLink({
  label,
  url,
  variant = "default",
}: {
  label: string;
  url: string;
  variant?: "default" | "primary" | "highlight";
}) {
  const variants: Record<string, string> = {
    default: "border-bronze-light text-bronze hover:bg-bronze hover:text-ivory",
    primary: "border-oxblood text-oxblood font-semibold hover:bg-oxblood hover:text-ivory",
    highlight: "border-oxblood text-oxblood bg-oxblood/[0.06] hover:bg-oxblood hover:text-ivory",
  };
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 border px-4 py-2 font-sans text-[0.7rem] uppercase tracking-[0.15em] transition-colors ${variants[variant]}`}
    >
      {label}
    </a>
  );
}

// Image with archival frame + graceful fallback when the file is missing.
export function ImageFrame({
  src,
  alt,
  caption,
  priority,
}: {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
}) {
  const isLocal = src.startsWith("/");
  return (
    <figure className="flex flex-col gap-2">
      <div className="img-frame">
        {isLocal ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} loading="lazy" />
        )}
      </div>
      {caption && (
        <figcaption className="text-center font-sans text-[0.65rem] uppercase tracking-[0.15em] text-stone">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// Oxblood "stamp" button — used for the primary CTA (e.g. mailto / contact).
export function StampButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isInternal = href.startsWith("/") || href.startsWith("#");
  return isInternal ? (
    <Link
      href={href}
      className="inline-block border-2 border-oxblood bg-oxblood/[0.04] px-6 py-3 font-display text-sm uppercase tracking-[0.2em] text-oxblood transition-colors hover:bg-oxblood hover:text-ivory"
    >
      {children}
    </Link>
  ) : (
    <a
      href={href}
      className="inline-block border-2 border-oxblood bg-oxblood/[0.04] px-6 py-3 font-display text-sm uppercase tracking-[0.2em] text-oxblood transition-colors hover:bg-oxblood hover:text-ivory"
    >
      {children}
    </a>
  );
}

// Annotation callout over a hero image (cover annotation pins).
export function Annotation({
  label,
  note,
}: {
  label: string;
  note: string;
}) {
  return (
    <div className="absolute z-10 max-w-[12rem] border-l-2 border-bronze bg-parchment/90 px-3 py-2 text-ink shadow-md">
      <div className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">{label}</div>
      <div className="font-serif text-sm italic">{note}</div>
    </div>
  );
}
