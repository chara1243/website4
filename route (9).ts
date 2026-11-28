import { prisma } from "@/lib/db";
import { researchSchema } from "@/lib/validators";
import { updateOne, deleteOne, ok, bad } from "@/lib/crud";

// PUT /api/admin/research/:id → update a research item
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid JSON");
  }
  try {
    const item = await updateOne(prisma.researchItem, id, researchSchema, body);
    return ok(item);
  } catch {
    return bad("Update failed", 400);
  }
}

// DELETE /api/admin/research/:id → remove a research item
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await deleteOne(prisma.researchItem, id);
    return ok({ deleted: id });
  } catch {
    return bad("Delete failed", 400);
  }
}
