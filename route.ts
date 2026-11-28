import { prisma } from "@/lib/db";
import { ok, bad } from "@/lib/crud";

// PATCH /api/admin/messages/:id → toggle read state
// Body: { read: boolean }
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let body: { read?: boolean };
  try {
    body = await req.json();
  } catch {
    return bad("Invalid JSON");
  }
  const message = await prisma.message.update({
    where: { id },
    data: { read: !!body.read },
  });
  return ok(message);
}

// DELETE /api/admin/messages/:id → remove a message
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await prisma.message.delete({ where: { id } });
    return ok({ deleted: id });
  } catch {
    return bad("Delete failed", 400);
  }
}
