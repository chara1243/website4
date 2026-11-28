import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-parchment px-4 text-center text-ink">
      <div className="paper-texture" aria-hidden />
      <div className="font-display text-6xl font-light text-bronze">404</div>
      <div className="mt-2 font-sans text-[0.65rem] uppercase tracking-[0.2em] text-stone">
        Page not found
      </div>
      <p className="mt-4 max-w-md font-serif text-lg italic text-ink-light">
        The page you were looking for has drifted off the spread.
      </p>
      <Link
        href="/"
        className="mt-6 border-2 border-oxblood bg-oxblood/[0.04] px-6 py-3 font-display text-sm uppercase tracking-[0.2em] text-oxblood hover:bg-oxblood hover:text-ivory"
      >
        Return to the magazine
      </Link>
    </main>
  );
}
