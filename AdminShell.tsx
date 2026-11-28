import Link from "next/link";
import { SignOutButton } from "@/components/admin/SignOutButton";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/profile", label: "Profile" },
  { href: "/admin/education", label: "Education" },
  { href: "/admin/research", label: "Research" },
  { href: "/admin/publications", label: "Publications" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/messages", label: "Messages" },
];

export function AdminShell({
  email,
  children,
}: {
  email?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-parchment text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:flex-row">
        <aside className="md:w-56 md:shrink-0">
          <div className="border border-bronze/30 bg-ivory/50 p-4">
            <div className="font-display text-lg font-semibold text-ink">Environmental Review</div>
            <div className="mb-4 font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">
              Admin CMS
            </div>
            <nav className="flex flex-col gap-1">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="border-l-2 border-transparent px-2 py-1.5 font-serif text-sm text-ink-light hover:border-bronze hover:bg-bronze/[0.06]"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2 border-t border-bronze/20 pt-3">
              <Link
                href="/"
                target="_blank"
                className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze hover:text-oxblood"
              >
                View Site ↗
              </Link>
              <SignOutButton />
              {email && (
                <div className="truncate font-sans text-[0.55rem] text-stone">{email}</div>
              )}
            </div>
          </div>
        </aside>
        <main className="min-w-0 flex-1">
          <div className="border border-bronze/30 bg-ivory/50 p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
