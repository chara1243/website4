import { prisma } from "@/lib/db";
import { CrudManager, type Field } from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  { name: "role", label: "Role", type: "text", required: true, placeholder: "Graduate Researcher" },
  { name: "project", label: "Project", type: "text", required: true, placeholder: "Smoke-Free Homes Nepal" },
  { name: "organization", label: "Organization", type: "text", required: true },
  { name: "period", label: "Period", type: "text", placeholder: "2023 — 2024" },
  { name: "location", label: "Location", type: "text", placeholder: "Kathmandu Valley" },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "highlight", label: "Featured (lead project)", type: "checkbox" },
  { name: "sortOrder", label: "Sort order", type: "number", placeholder: "0" },
];

export default async function ResearchAdmin() {
  const items = await prisma.researchItem.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Research Experience</h1>
      <p className="mt-1 font-serif text-sm text-stone">
        Add, edit, or remove research entries. Featured items appear in the &ldquo;Lead Projects&rdquo; column.
      </p>
      <div className="mt-6">
        <CrudManager
          title="Research items"
          items={items as unknown as Record<string, unknown> & { id: string }[]}
          fields={fields}
          apiBase="/api/admin/research"
          renderTitle={(i) => String(i.project ?? "")}
          renderSubtitle={(i) => `${i.role ?? ""} · ${i.period ?? ""}`}
        />
      </div>
    </div>
  );
}
