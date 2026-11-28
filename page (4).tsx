import { prisma } from "@/lib/db";
import { CrudManager, type Field } from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

const fields: Field[] = [
  { name: "caption", label: "Caption", type: "text", required: true, placeholder: "Fieldwork · Rasuwa" },
  {
    name: "imageUrl",
    label: "Image path (/images/... in /public, or https://...)",
    type: "url",
    required: true,
    placeholder: "/images/hero photo.jpeg",
  },
  { name: "sortOrder", label: "Sort order", type: "number", placeholder: "0" },
];

export default async function GalleryAdmin() {
  const items = await prisma.galleryItem.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Gallery</h1>
      <p className="mt-1 font-serif text-sm text-stone">
        Field images. Upload files into <code className="font-sans text-xs">/public/images/</code> and
        reference them as <code className="font-sans text-xs">/images/your-file.jpg</code>, or paste an
        absolute URL.
      </p>
      <div className="mt-6">
        <CrudManager
          title="Gallery items"
          items={items as unknown as Record<string, unknown> & { id: string }[]}
          fields={fields}
          apiBase="/api/admin/gallery"
          renderTitle={(i) => String(i.caption ?? "")}
          renderSubtitle={(i) => String(i.imageUrl ?? "")}
        />
      </div>
    </div>
  );
}
