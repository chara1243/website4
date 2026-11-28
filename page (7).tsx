import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [research, publications, education, gallery, unread] = await Promise.all([
    prisma.researchItem.count(),
    prisma.publication.count(),
    prisma.educationEntry.count(),
    prisma.galleryItem.count(),
    prisma.message.count({ where: { read: false } }),
  ]);

  const cards = [
    { href: "/admin/profile", label: "Profile", value: "Singleton", note: "Name, summary, socials" },
    { href: "/admin/education", label: "Education", value: String(education), note: "Degrees & timeline" },
    { href: "/admin/research", label: "Research", value: String(research), note: "Projects & roles" },
    { href: "/admin/publications", label: "Publications", value: String(publications), note: "DOIs & journals" },
    { href: "/admin/gallery", label: "Gallery", value: String(gallery), note: "Field images" },
    { href: "/admin/messages", label: "Messages", value: String(unread), note: "Unread submissions" },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Dashboard</h1>
      <p className="mt-1 font-serif text-sm text-stone">
        Manage the content of your portfolio. Changes appear on the public site immediately.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="border border-bronze/30 bg-parchment p-4 transition-colors hover:border-oxblood hover:bg-oxblood/[0.04]"
          >
            <div className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">{c.label}</div>
            <div className="font-display text-3xl font-semibold text-ink">{c.value}</div>
            <div className="font-serif text-sm italic text-stone">{c.note}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
