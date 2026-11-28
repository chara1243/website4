import { prisma } from "@/lib/db";
import { CrudManager, type Field } from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "authors", label: "Authors", type: "text", required: true, placeholder: "C. Bhattarai et al." },
  { name: "journal", label: "Journal", type: "text", required: true },
  { name: "year", label: "Year", type: "number", required: true, placeholder: "2025" },
  { name: "doi", label: "DOI", type: "text", placeholder: "10.3126/jist.v30i1.74294" },
  { name: "url", label: "URL (optional, overrides doi.org link)", type: "url", placeholder: "https://doi.org/..." },
  { name: "sortOrder", label: "Sort order", type: "number", placeholder: "0" },
];

export default async function PublicationsAdmin() {
  const items = await prisma.publication.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Publications</h1>
      <p className="mt-1 font-serif text-sm text-stone">
        Peer-reviewed publications. A DOI renders as a resolvable doi.org link on the public site.
      </p>
      <div className="mt-6">
        <CrudManager
          title="Publications"
          items={items as unknown as Record<string, unknown> & { id: string }[]}
          fields={fields}
          apiBase="/api/admin/publications"
          renderTitle={(i) => String(i.title ?? "")}
          renderSubtitle={(i) => `${i.authors ?? ""} · ${i.journal ?? ""} · ${i.year ?? ""}`}
        />
      </div>
    </div>
  );
}
