import { prisma } from "@/lib/db";
import { CrudManager, type Field } from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  { name: "institution", label: "Institution", type: "text", required: true },
  { name: "degree", label: "Degree", type: "text", required: true, placeholder: "MSc" },
  { name: "field", label: "Field", type: "text", required: true, placeholder: "Environmental Science" },
  { name: "startYear", label: "Start year", type: "number", required: true, placeholder: "2022" },
  { name: "endYear", label: "End year (blank = ongoing)", type: "number", placeholder: "2025" },
  { name: "detail", label: "Detail", type: "textarea" },
  { name: "sortOrder", label: "Sort order", type: "number", placeholder: "0" },
];

export default async function EducationAdmin() {
  const items = await prisma.educationEntry.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Education</h1>
      <p className="mt-1 font-serif text-sm text-stone">
        Degrees and the education timeline. Lower sort order appears first.
      </p>
      <div className="mt-6">
        <CrudManager
          title="Education entries"
          items={items as unknown as Record<string, unknown> & { id: string }[]}
          fields={fields}
          apiBase="/api/admin/education"
          renderTitle={(i) => `${i.degree ?? ""}, ${i.field ?? ""}`}
          renderSubtitle={(i) =>
            `${i.institution ?? ""} · ${i.startYear ?? ""}${i.endYear ? `–${i.endYear}` : "–Present"}`
          }
        />
      </div>
    </div>
  );
}
