import { prisma } from "@/lib/db";
import { educationSchema } from "@/lib/validators";
import { updateOne, deleteOne, ok, bad } from "@/lib/crud";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid JSON");
  }
  try {
    const item = await updateOne(prisma.educationEntry, id, educationSchema, body);
    return ok(item);
  } catch {
    return bad("Update failed", 400);
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await deleteOne(prisma.educationEntry, id);
    return ok({ deleted: id });
  } catch {
    return bad("Delete failed", 400);
  }
}
